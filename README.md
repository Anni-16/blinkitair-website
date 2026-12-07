# Blinkit Air

## Flight search setup

Live flight searches use the SerpApi Google Flights engine through the PHP endpoints in `api/`. The private key is read from the server's `SERPAPI_API_KEY` environment variable or from the ignored local file `api/config.local.php`. Keep the key out of frontend code and version control.

The PHP server needs the cURL extension enabled. When running Vite locally with XAMPP, the `/api` proxy defaults to `http://localhost/blinkitair.com/api`; set `PHP_API_TARGET` and `PHP_API_BASE_PATH` if Apache uses a different host or project path. For example, use `PHP_API_BASE_PATH=/my-project` when served from `/my-project`, or `PHP_API_BASE_PATH=/` when Apache serves the project at its document root.

The flight search fields provide airport-name, city, and IATA-code suggestions from `public/data/airports.json`; selecting an option submits its three-letter IATA code. The airport list comes from [OurAirports](https://ourairports.com/data/) via the public-domain `datasets/airport-codes` export. Search results also include airport details returned with the Google Flights response.
