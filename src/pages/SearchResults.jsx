import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Plane,
  Filter,
  Phone,
  Clock,
  Luggage,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();
  const [searchResult, setSearchResult] = useState({
    query: '',
    flights: [],
    airports: { departure: [], arrival: [] },
    currency: 'USD',
    error: '',
  });
  const [selectedStops, setSelectedStops] = useState('all');
  const [selectedAirline, setSelectedAirline] = useState('all');
  const [maxPrice, setMaxPrice] = useState(null);
  const [expandedFlightId, setExpandedFlightId] = useState(null);
  const [returnSearch, setReturnSearch] = useState(null);
  const returnRequestRef = useRef(null);

  useEffect(() => {
    if (!query) {
      return undefined;
    }

    const controller = new AbortController();

    fetch(`/api/flights.php?${query}`, { signal: controller.signal })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || 'Flight search failed. Please try again.');
        }
        return data;
      })
      .then((data) => {
        setSearchResult({
          query,
          flights: Array.isArray(data.flights) ? data.flights : [],
          airports: data.airports || { departure: [], arrival: [] },
          currency: data.currency || 'USD',
          error: '',
        });
      })
      .catch((requestError) => {
        if (requestError.name !== 'AbortError') {
          setSearchResult({
            query,
            flights: [],
            airports: { departure: [], arrival: [] },
            currency: 'USD',
            error: requestError.message || 'Flight search failed. Please try again.',
          });
        }
      });

    return () => controller.abort();
  }, [query]);

  useEffect(() => () => returnRequestRef.current?.abort(), []);

  const hasSearchQuery = query.length > 0;
  const isLoading = hasSearchQuery && searchResult.query !== query;
  const flights = useMemo(
    () => (searchResult.query === query ? searchResult.flights : []),
    [searchResult, query]
  );
  const airports = searchResult.query === query
    ? searchResult.airports
    : { departure: [], arrival: [] };
  const currency = searchResult.query === query ? searchResult.currency : 'USD';
  const error = hasSearchQuery
    ? (searchResult.query === query ? searchResult.error : '')
    : 'Search for a route to see available flights.';

  const maxAvailablePrice = useMemo(
    () => Math.max(1000, ...flights.map((flight) => flight.price || 0)),
    [flights]
  );
  const airlineNames = useMemo(
    () => [...new Set(flights.map((flight) => flight.airline).filter(Boolean))],
    [flights]
  );
  const filteredFlights = flights.filter((flight) => {
    const matchesStops = selectedStops === 'all'
      || (selectedStops === 'direct' && flight.stops === 0)
      || (selectedStops === '1stop' && flight.stops === 1);
    const matchesAirline = selectedAirline === 'all' || flight.airline === selectedAirline;
    const matchesPrice = maxPrice === null || flight.price <= maxPrice;
    return matchesStops && matchesAirline && matchesPrice;
  });

  const resetFilters = () => {
    setSelectedStops('all');
    setSelectedAirline('all');
    setMaxPrice(null);
  };
  const searchReturnFlights = async (outboundFlight) => {
    if (returnSearch?.query === query && returnSearch.outboundId === outboundFlight.id) {
      returnRequestRef.current?.abort();
      setReturnSearch(null);
      return;
    }
    returnRequestRef.current?.abort();
    if (!outboundFlight.departureToken) {
      setReturnSearch({
        query,
        outboundId: outboundFlight.id,
        flights: [],
        loading: false,
        error: 'Return flight options are not available for this result.',
      });
      return;
    }

    const controller = new AbortController();
    returnRequestRef.current = controller;
    setReturnSearch({ query, outboundId: outboundFlight.id, flights: [], loading: true, error: '' });
    try {
      const response = await fetch(
        `/api/flights.php?departure_token=${encodeURIComponent(outboundFlight.departureToken)}`,
        { signal: controller.signal }
      );
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not load return flights. Please try again.');
      }
      if (controller.signal.aborted) {
        return;
      }
      setReturnSearch({
        query,
        outboundId: outboundFlight.id,
        flights: Array.isArray(data.flights) ? data.flights : [],
        loading: false,
        error: '',
      });
    } catch (requestError) {
      if (requestError.name === 'AbortError') {
        return;
      }
      setReturnSearch({
        query,
        outboundId: outboundFlight.id,
        flights: [],
        loading: false,
        error: requestError.message || 'Could not load return flights. Please try again.',
      });
    }
  };
  const formatPrice = (price) => new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);

  const originCode = searchParams.get('departure_id') || '';
  const destinationCode = searchParams.get('arrival_id') || '';
  const originAirport = airports.departure.find((airport) => airport.id === originCode)
    || airports.departure[0];
  const destinationAirport = airports.arrival.find((airport) => airport.id === destinationCode)
    || airports.arrival[0];
  const outboundDate = searchParams.get('outbound_date') || '';
  const returnDate = searchParams.get('return_date') || '';
  const isRoundTrip = searchParams.get('type') === '1';
  const activeReturnSearch = returnSearch?.query === query ? returnSearch : null;
  const googleFlightsQuery = `Flights from ${originCode} to ${destinationCode} on ${outboundDate}${returnDate ? ` returning ${returnDate}` : ''}`;

  return (
    <div className="bg-[#FAF5FF] min-h-screen pb-16">
      <section
        className="relative text-[#4C1D95] overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#C084FC]/30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/70" />
        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
            {/* <Plane className="w-4 h-4" /> Google Flights results */}
          </div>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#4C1D95] leading-none">
            Compare flights
            {originCode && destinationCode && (
              <>
                <br className="hidden sm:inline" />
                <span className="text-[#7E22CE]"> {originCode} to {destinationCode}</span>
              </>
            )}
          </h1>
          <p className="text-[#581C87] max-w-3xl mx-auto text-base sm:text-lg font-medium leading-relaxed">
            Compare current flight options and fare details from Google Flights.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="font-black text-[#4C1D95] text-base flex items-center gap-2">
                <Filter className="w-4 h-4 text-[#7E22CE]" /> Filter flights
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-[#7E22CE] font-extrabold hover:underline"
              >
                Reset
              </button>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-extrabold text-[#4C1D95] uppercase tracking-wider mb-2">Stops</legend>
              {[
                ['all', 'All flights'],
                ['direct', 'Non-stop'],
                ['1stop', '1 stop'],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2.5 cursor-pointer text-xs font-semibold text-[#581C87]">
                  <input
                    type="radio"
                    name="stops"
                    checked={selectedStops === value}
                    onChange={() => setSelectedStops(value)}
                    className="accent-[#7E22CE]"
                  />
                  {label}
                </label>
              ))}
            </fieldset>

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <div className="flex justify-between text-xs font-bold text-[#4C1D95]">
                <label htmlFor="max-price">Maximum price</label>
                <span className="text-[#7E22CE] font-extrabold">
                  {formatPrice(maxPrice ?? maxAvailablePrice)}
                </span>
              </div>
              <input
                id="max-price"
                type="range"
                min="0"
                max={maxAvailablePrice}
                step="50"
                value={maxPrice ?? maxAvailablePrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                className="w-full accent-[#7E22CE]"
              />
            </div>

            <div className="space-y-2 pt-2 border-t border-gray-100">
              <label htmlFor="airline" className="text-xs font-extrabold text-[#4C1D95] uppercase tracking-wider block">
                Airline
              </label>
              <select
                id="airline"
                value={selectedAirline}
                onChange={(event) => setSelectedAirline(event.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-[#4C1D95] focus:outline-none focus:border-[#7E22CE]"
              >
                <option value="all">All airlines</option>
                {airlineNames.map((airline) => <option key={airline} value={airline}>{airline}</option>)}
              </select>
            </div>
          </div>

          <div className="bg-[#F3E8FF] text-[#4C1D95] rounded-3xl p-6 shadow-lg border border-[#C084FC]/30 space-y-3 text-center">
            <ShieldCheck className="w-8 h-8 text-[#7E22CE] mx-auto" />
            <h2 className="font-extrabold text-sm">Need help with your trip?</h2>
            <p className="text-xs text-[#581C87]">Contact our travel team for assistance with your flight options.</p>
            <Link
              to="/contact"
              className="block w-full bg-[#7E22CE] text-white font-black text-xs py-3 rounded-xl hover:bg-[#581C87] transition-all shadow-md"
            >
              Contact support <Phone className="inline w-3 h-3 ml-1" />
            </Link>
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-6" aria-live="polite">
          {originAirport && destinationAirport && (
            <div className="bg-white px-6 py-4 rounded-2xl border border-[#C084FC]/30 text-sm text-[#4C1D95]">
              <div className="font-extrabold">{originAirport.city || originAirport.name} ({originAirport.id}) to {destinationAirport.city || destinationAirport.name} ({destinationAirport.id})</div>
              <div className="text-xs text-gray-500 mt-1">
                {originAirport.name}{originAirport.country ? `, ${originAirport.country}` : ''}
                {' → '}
                {destinationAirport.name}{destinationAirport.country ? `, ${destinationAirport.country}` : ''}
              </div>
            </div>
          )}

          {isLoading ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#C084FC]/30 text-sm font-semibold text-[#581C87]">
              Searching current flight prices…
            </div>
          ) : error ? (
            <div className="bg-white rounded-3xl p-10 text-center space-y-4 border border-[#C084FC]/30">
              <Plane className="w-10 h-10 text-[#7E22CE] mx-auto" />
              <h2 className="text-xl font-black text-[#4C1D95]">
                {query ? 'Could not load flights' : 'Start a flight search'}
              </h2>
              <p className="text-sm text-[#581C87]">{error}</p>
              <Link to="/#search" className="inline-block bg-[#7E22CE] text-white font-bold text-sm px-6 py-3 rounded-xl">
                Search flights
              </Link>
            </div>
          ) : flights.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-[#C084FC]/30">
              <Plane className="w-12 h-12 text-gray-300 mx-auto" />
              <h2 className="text-xl font-black text-[#4C1D95]">No flights found</h2>
              <p className="text-sm text-[#581C87]">Try different airports or dates.</p>
            </div>
          ) : filteredFlights.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center space-y-4 border border-[#C084FC]/30">
              <h2 className="text-xl font-black text-[#4C1D95]">No flights match these filters</h2>
              <button type="button" onClick={resetFilters} className="bg-[#7E22CE] text-white font-bold text-sm px-6 py-3 rounded-xl">
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between bg-white px-6 py-3.5 rounded-2xl border border-[#C084FC]/30 text-xs font-bold text-[#4C1D95]">
                <span>Showing <strong className="text-[#7E22CE]">{filteredFlights.length}</strong> of {flights.length} flights</span>
                <span className="text-gray-500 font-normal">Prices may change</span>
              </div>

              {filteredFlights.map((flight) => (
                <article key={flight.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-[#C084FC]/30">
                  <div className="bg-[#FAF5FF] border-b border-[#C084FC]/20 px-6 py-2.5 flex items-center justify-between text-xs">
                    <span className="bg-[#7E22CE] text-white text-[10px] font-black px-3 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> {flight.badge}
                    </span>
                    <span className="font-bold text-[#7E22CE]">{flight.cabin}</span>
                  </div>

                  <div className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#7E22CE] text-white font-black flex items-center justify-center text-sm flex-shrink-0">
                        {flight.airlineCode}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-[#4C1D95] text-base">{flight.airline}</h3>
                        <span className="text-xs text-gray-500 font-medium">{flight.flightNumber}</span>
                      </div>
                    </div>

                    <div className="md:col-span-2 flex items-center justify-between text-center space-x-2">
                      <div>
                        <div className="text-xl font-black text-[#4C1D95]">{flight.departTime}</div>
                        <div className="text-xs font-bold text-gray-500">{flight.originCity} ({flight.origin})</div>
                      </div>
                      <div className="flex-grow px-4 space-y-1">
                        <div className="text-[11px] font-extrabold text-[#7E22CE] flex items-center justify-center gap-1">
                          <Clock className="w-3 h-3" /> {flight.duration}
                        </div>
                        <div className="relative flex items-center justify-center">
                          <div className="w-full h-0.5 bg-gray-200" />
                          <Plane className="w-4 h-4 text-[#7E22CE] absolute bg-white px-0.5" />
                        </div>
                        <div className="text-[10px] font-bold text-gray-500">{flight.stopDetails}</div>
                      </div>
                      <div>
                        <div className="text-xl font-black text-[#4C1D95]">{flight.arrivalTime}</div>
                        <div className="text-xs font-bold text-gray-500">{flight.destCity} ({flight.destination})</div>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between border-t md:border-t-0 pt-4 md:pt-0 border-gray-100">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] text-gray-400 font-extrabold uppercase block">Fare shown</span>
                        <span className="text-3xl font-black text-[#4C1D95]">{formatPrice(flight.price)}</span>
                      </div>
                      <Link
                        to={`/book?${new URLSearchParams({
                          airline: flight.airline,
                          flightNumber: flight.flightNumber,
                          origin: flight.origin,
                          originCity: flight.originCity,
                          destination: flight.destination,
                          destCity: flight.destCity,
                          departTime: flight.departTime,
                          arrivalTime: flight.arrivalTime,
                          duration: flight.duration,
                          stops: flight.stops,
                          price: flight.price,
                          cabin: flight.cabin,
                          baggage: flight.baggage,
                          outbound_date: outboundDate,
                          return_date: returnDate,
                          adults: searchParams.get('adults') || '1',
                        }).toString()}`}
                        className="bg-[#7E22CE] hover:bg-[#581C87] text-white font-black text-xs px-5 py-3 rounded-2xl shadow-md transition-all mt-2 block text-center"
                      >
                        Book Now
                      </Link>
                      {isRoundTrip && (
                        <button
                          type="button"
                          onClick={() => searchReturnFlights(flight)}
                          className="bg-white hover:bg-[#F3E8FF] border border-[#7E22CE] text-[#7E22CE] font-black text-xs px-5 py-3 rounded-2xl transition-all mt-2 w-full"
                        >
                          {activeReturnSearch?.outboundId === flight.id ? 'Hide returns' : 'See returns'}
                        </button>
                      )}
                    </div>
                  </div>

                  {activeReturnSearch?.outboundId === flight.id && (
                    <div className="border-t border-[#C084FC]/30 p-6 space-y-4">
                      <h4 className="font-black text-[#4C1D95]">Return flights {returnDate && `for ${returnDate}`}</h4>
                      {activeReturnSearch.loading ? (
                        <p className="text-sm text-[#581C87]">Searching return flights…</p>
                      ) : activeReturnSearch.error ? (
                        <p role="alert" className="text-sm text-red-700">{activeReturnSearch.error}</p>
                      ) : activeReturnSearch.flights.length === 0 ? (
                        <p className="text-sm text-[#581C87]">No return flights were found for this outbound option.</p>
                      ) : (
                        activeReturnSearch.flights.map((returnFlight) => {
                          const completeTripQuery = `${googleFlightsQuery}; return option ${returnFlight.flightNumber} departing ${returnFlight.departTime}`;
                          return (
                            <div key={returnFlight.id} className="flex flex-wrap items-center justify-between gap-4 bg-[#FAF5FF] rounded-2xl p-4">
                              <div>
                                <div className="font-extrabold text-[#4C1D95]">{returnFlight.airline} · {returnFlight.flightNumber}</div>
                                <div className="text-xs text-[#581C87]">
                                  {returnFlight.origin} {returnFlight.departTime} → {returnFlight.destination} {returnFlight.arrivalTime}
                                  {' · '}{returnFlight.duration} · {returnFlight.stopDetails}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="font-black text-[#4C1D95]">{formatPrice(returnFlight.price)}</span>
                                <a
                                  href={`https://www.google.com/travel/flights?q=${encodeURIComponent(completeTripQuery)}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="bg-[#7E22CE] text-white font-black text-xs px-4 py-2.5 rounded-xl hover:bg-[#581C87]"
                                >
                                  View trip
                                </a>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}

                  <div className="bg-[#FAF5FF] px-6 py-2.5 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#4C1D95]">
                    <span className="flex items-center gap-1.5 text-[#581C87]">
                      <Luggage className="w-3.5 h-3.5 text-[#7E22CE]" /> {flight.baggage}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedFlightId(expandedFlightId === flight.id ? null : flight.id)}
                      className="flex items-center gap-1 text-[#7E22CE] hover:underline"
                      aria-expanded={expandedFlightId === flight.id}
                    >
                      {expandedFlightId === flight.id
                        ? <>Hide details <ChevronUp className="w-4 h-4" /></>
                        : <>Flight details <ChevronDown className="w-4 h-4" /></>}
                    </button>
                  </div>

                  {expandedFlightId === flight.id && (
                    <div className="bg-white p-6 border-t border-[#C084FC]/30 space-y-2 text-xs">
                      <h4 className="font-black text-[#4C1D95] text-sm">Flight details</h4>
                      <p className="font-medium text-[#4C1D95]">
                        {flight.originCity} ({flight.origin}) to {flight.destCity} ({flight.destination})
                      </p>
                      <p className="text-[#581C87]">
                        {flight.departTime} – {flight.arrivalTime} · {flight.duration} · {flight.stopDetails}
                      </p>
                      <p className="text-[#581C87]">Baggage: {flight.baggage}</p>
                    </div>
                  )}
                </article>
              ))}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
