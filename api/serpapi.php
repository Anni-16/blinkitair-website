<?php

function sendJson(int $status, array $data): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_SLASHES);
    exit;
}

function getSerpApiKey(): string
{
    $key = getenv('SERPAPI_API_KEY');
    if ($key !== false && trim($key) !== '') {
        return trim($key);
    }

    $configPath = __DIR__ . '/config.local.php';
    if (is_file($configPath)) {
        $config = require $configPath;
        if (is_array($config) && isset($config['api_key']) && is_string($config['api_key'])) {
            return trim($config['api_key']);
        }
    }

    sendJson(503, ['error' => 'The flight search API key is not configured on the server.']);
}

function searchSerpApi(array $parameters): array
{
    if (!function_exists('curl_init')) {
        sendJson(503, ['error' => 'The PHP cURL extension is required for flight search.']);
    }

    $parameters['engine'] = 'google_flights';
    $parameters['api_key'] = getSerpApiKey();
    $url = 'https://serpapi.com/search.json?' . http_build_query($parameters, '', '&', PHP_QUERY_RFC3986);

    $curl = curl_init($url);
    if ($curl === false) {
        sendJson(502, ['error' => 'Could not start the flight search request.']);
    }

    curl_setopt_array($curl, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 45,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_SSL_VERIFYPEER => true,
    ]);

    $body = curl_exec($curl);
    $curlError = curl_error($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    curl_close($curl);

    if ($body === false) {
        error_log('SerpApi request failed: ' . $curlError);
        sendJson(502, ['error' => 'Could not connect to the flight search provider. Please try again.']);
    }

    $result = json_decode($body, true);
    if (!is_array($result)) {
        sendJson(502, ['error' => 'The flight search provider returned an invalid response.']);
    }

    if ($status < 200 || $status >= 300 || isset($result['error'])) {
        error_log('SerpApi returned HTTP ' . $status);
        sendJson(502, [
            'error' => 'Flight search failed (provider HTTP ' . $status . '). Check the API key, account quota, and search details.',
        ]);
    }

    return $result;
}

function formatFlightTime(?string $value, ?string $relativeTo = null): string
{
    if (!is_string($value) || $value === '') {
        return '—';
    }

    try {
        $time = new DateTimeImmutable($value);
        $display = $time->format('g:i A');
        if ($relativeTo !== null) {
            $departure = new DateTimeImmutable($relativeTo);
            $daysLater = (int) $departure->diff($time)->format('%r%a');
            if ($daysLater > 0) {
                $display .= ' (+' . $daysLater . ' day' . ($daysLater > 1 ? 's' : '') . ')';
            }
        }
        return $display;
    } catch (Exception $exception) {
        return $value;
    }
}

function formatDuration($minutes): string
{
    if (!is_numeric($minutes) || (int) $minutes < 0) {
        return 'Duration unavailable';
    }

    $hours = intdiv((int) $minutes, 60);
    $remainingMinutes = (int) $minutes % 60;
    return $hours > 0 ? $hours . 'h ' . $remainingMinutes . 'm' : $remainingMinutes . 'm';
}

function formatFlight(array $flight, string $badge): ?array
{
    $segments = $flight['flights'] ?? [];
    if (!is_array($segments) || count($segments) === 0) {
        return null;
    }

    $first = reset($segments);
    $last = end($segments);
    if (!is_array($first) || !is_array($last)) {
        return null;
    }

    $departure = $first['departure_airport'] ?? [];
    $arrival = $last['arrival_airport'] ?? [];
    $flightNumber = (string) ($first['flight_number'] ?? '');
    $airline = (string) ($first['airline'] ?? 'Airline unavailable');
    $stops = isset($flight['layovers']) && is_array($flight['layovers'])
        ? count($flight['layovers'])
        : max(0, count($segments) - 1);
    $layovers = is_array($flight['layovers'] ?? null) ? $flight['layovers'] : [];

    if ($stops === 0) {
        $stopDetails = 'Direct flight';
    } else {
        $via = array_map(
            static function (array $layover): string {
                $name = (string) ($layover['name'] ?? 'Stop');
                $code = (string) ($layover['id'] ?? '');
                return $code !== '' ? $name . ' (' . $code . ')' : $name;
            },
            array_filter($layovers, 'is_array')
        );
        $stopDetails = $stops . ' stop' . ($stops > 1 ? 's' : '');
        if (count($via) > 0) {
            $stopDetails .= ' via ' . implode(', ', $via);
        }
    }

    $extensions = array_merge(
        is_array($flight['extensions'] ?? null) ? $flight['extensions'] : [],
        is_array($first['extensions'] ?? null) ? $first['extensions'] : []
    );
    $baggageDetails = array_values(array_filter(
        $extensions,
        static function ($extension): bool {
            return is_string($extension) && preg_match('/baggage|carry.?on/i', $extension) === 1;
        }
    ));
    $baggage = count($baggageDetails) > 0
        ? implode(' · ', array_unique($baggageDetails))
        : 'Check airline for baggage details';
    $code = '';
    if (preg_match('/^([A-Z0-9]{2})/', $flightNumber, $matches) === 1) {
        $code = $matches[1];
    }

    return [
        'id' => (string) ($flight['booking_token'] ?? $flightNumber . '-' . ($departure['time'] ?? '')),
        'airline' => $airline,
        'airlineCode' => $code !== '' ? $code : '✈',
        'flightNumber' => $flightNumber !== '' ? $flightNumber : 'Flight number unavailable',
        'origin' => (string) ($departure['id'] ?? ''),
        'originCity' => (string) ($departure['name'] ?? ''),
        'destination' => (string) ($arrival['id'] ?? ''),
        'destCity' => (string) ($arrival['name'] ?? ''),
        'departTime' => formatFlightTime($departure['time'] ?? null),
        'arrivalTime' => formatFlightTime($arrival['time'] ?? null, $departure['time'] ?? null),
        'duration' => formatDuration($flight['total_duration'] ?? null),
        'stops' => $stops,
        'stopDetails' => $stopDetails,
        'price' => is_numeric($flight['price'] ?? null) ? (float) $flight['price'] : null,
        'cabin' => (string) ($first['travel_class'] ?? ''),
        'baggage' => $baggage,
        'badge' => $badge,
        'departureToken' => is_string($flight['departure_token'] ?? null)
            ? $flight['departure_token']
            : '',
    ];
}

function formatSearchResponse(array $response): array
{
    $flights = [];

    foreach (['best_flights' => 'Recommended', 'other_flights' => 'Other option'] as $key => $badge) {
        foreach (($response[$key] ?? []) as $flight) {
            if (is_array($flight)) {
                $formatted = formatFlight($flight, $badge);
                if ($formatted !== null && $formatted['price'] !== null) {
                    $flights[] = $formatted;
                }
            }
        }
    }

    return [
        'flights' => $flights,
        'airports' => formatAirports(is_array($response['airports'] ?? null) ? $response['airports'] : []),
        'currency' => (string) ($response['search_parameters']['currency'] ?? 'USD'),
    ];
}

function formatAirports(array $airports): array
{
    $formatted = ['departure' => [], 'arrival' => []];
    $seen = ['departure' => [], 'arrival' => []];

    foreach ($airports as $airportPair) {
        if (!is_array($airportPair)) {
            continue;
        }
        foreach (['departure', 'arrival'] as $side) {
            foreach (($airportPair[$side] ?? []) as $entry) {
                if (!is_array($entry)) {
                    continue;
                }
                $airport = is_array($entry['airport'] ?? null) ? $entry['airport'] : [];
                $id = (string) ($airport['id'] ?? '');
                if ($id === '' || isset($seen[$side][$id])) {
                    continue;
                }
                $seen[$side][$id] = true;
                $formatted[$side][] = [
                    'id' => $id,
                    'name' => (string) ($airport['name'] ?? $id),
                    'city' => (string) ($entry['city'] ?? ''),
                    'country' => (string) ($entry['country'] ?? ''),
                ];
            }
        }
    }

    return $formatted;
}
