<?php

require_once __DIR__ . '/serpapi.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    sendJson(405, ['error' => 'Only GET requests are supported.']);
}

$departure = strtoupper(trim((string) ($_GET['departure_id'] ?? '')));
$arrival = strtoupper(trim((string) ($_GET['arrival_id'] ?? '')));
$departureToken = trim((string) ($_GET['departure_token'] ?? ''));
$outboundDate = trim((string) ($_GET['outbound_date'] ?? ''));
$returnDate = trim((string) ($_GET['return_date'] ?? ''));
$type = (string) ($_GET['type'] ?? '1');
$adults = (int) ($_GET['adults'] ?? 1);
$travelClass = (string) ($_GET['travel_class'] ?? '1');

if ($departureToken !== '') {
    if (strlen($departureToken) > 10000 || preg_match('/\s/', $departureToken) === 1) {
        sendJson(400, ['error' => 'The selected outbound flight token is invalid.']);
    }
    $response = searchSerpApi(['departure_token' => $departureToken, 'currency' => 'USD', 'hl' => 'en', 'gl' => 'us']);
    sendJson(200, formatSearchResponse($response));
}

if (preg_match('/^[A-Z]{3}$/', $departure) !== 1 || preg_match('/^[A-Z]{3}$/', $arrival) !== 1) {
    sendJson(400, ['error' => 'Enter valid three-letter IATA airport codes for both airports.']);
}

$outbound = DateTimeImmutable::createFromFormat('!Y-m-d', $outboundDate);
if ($outbound === false || $outbound->format('Y-m-d') !== $outboundDate) {
    sendJson(400, ['error' => 'Enter a valid departure date in YYYY-MM-DD format.']);
}

if ($type !== '1' && $type !== '2') {
    sendJson(400, ['error' => 'Trip type must be round trip or one way.']);
}

if ($type === '1') {
    $return = DateTimeImmutable::createFromFormat('!Y-m-d', $returnDate);
    if ($return === false || $return->format('Y-m-d') !== $returnDate || $return < $outbound) {
        sendJson(400, ['error' => 'Enter a valid return date on or after the departure date.']);
    }
}

if ($adults < 1 || $adults > 9) {
    sendJson(400, ['error' => 'Passenger count must be between 1 and 9 adults.']);
}

if (!in_array($travelClass, ['1', '2', '3', '4'], true)) {
    sendJson(400, ['error' => 'Select a valid cabin class.']);
}

$parameters = [
    'departure_id' => $departure,
    'arrival_id' => $arrival,
    'outbound_date' => $outboundDate,
    'type' => $type,
    'adults' => $adults,
    'travel_class' => $travelClass,
    'currency' => 'USD',
    'hl' => 'en',
    'gl' => 'us',
];

if ($type === '1') {
    $parameters['return_date'] = $returnDate;
}

$response = searchSerpApi($parameters);
sendJson(200, formatSearchResponse($response));
