import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faPlane, 
  faMapMarkerAlt, 
  faCalendarAlt, 
  faSearch, 
  faShieldHalved, 
  faStar 
} from '@fortawesome/free-solid-svg-icons';

const DEFAULT_ORIGIN = {
  id: 'JFK',
  name: 'John F Kennedy International Airport',
  city: 'New York',
  country: 'US',
};
const DEFAULT_DESTINATION = {
  id: 'LAX',
  name: 'Los Angeles International Airport',
  city: 'Los Angeles',
  country: 'US',
};
const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });

function AirportAutocomplete({
  field,
  label,
  icon,
  query,
  suggestions,
  active,
  loading,
  error,
  onFocus,
  onChange,
  onSelect,
}) {
  const listId = `${field}-airport-options`;

  return (
    <div className="relative bg-[#FAF5FF] p-3.5 rounded-2xl border border-[#C084FC]/30 hover:border-[#2563EB] transition-all">
      <label htmlFor={`${field}-airport`} className="block text-[10px] font-extrabold text-[#2563EB] uppercase tracking-wider mb-1">
        {label}
      </label>
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={icon} className="text-[#2563EB] text-sm" />
        <input
          id={`${field}-airport`}
          type="text"
          value={query}
          onFocus={onFocus}
          onChange={(event) => onChange(event.target.value)}
          onBlur={() => window.setTimeout(() => onSelect(null), 0)}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={active}
          aria-controls={listId}
          className="w-full bg-transparent font-bold text-xs text-[#4C1D95] focus:outline-none"
          placeholder="Search airport, city, or code"
        />
      </div>
      {active && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-[#C084FC]/40 bg-white p-1 shadow-xl">
          {loading ? (
            <p className="px-3 py-2 text-xs text-gray-500">Loading airports…</p>
          ) : error ? (
            <p role="alert" className="px-3 py-2 text-xs text-red-700">{error}</p>
          ) : suggestions.length > 0 ? (
            <ul id={listId} role="listbox" aria-label={`${label} suggestions`}>
              {suggestions.map((airport) => (
                <li key={`${airport.id}-${airport.name}`} role="option" aria-selected="false">
                  <button
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => onSelect(airport)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-[#F3E8FF] focus:bg-[#F3E8FF]"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold text-[#4C1D95]">
                        {airport.city || airport.name}
                      </span>
                      <span className="block truncate text-[10px] text-gray-500">{airport.name}</span>
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-xs font-black text-[#7E22CE]">{airport.id}</span>
                      <span className="block text-[10px] text-gray-500">
                        {countryNames.of(airport.country) || airport.country}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-2 text-xs text-gray-500">
              {query.trim() ? 'No matching airports found.' : 'Type a city, airport, or IATA code.'}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function HeroSearch() {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('roundtrip');
  const [origin, setOrigin] = useState(DEFAULT_ORIGIN);
  const [destination, setDestination] = useState(DEFAULT_DESTINATION);
  const [originQuery, setOriginQuery] = useState(`${DEFAULT_ORIGIN.id} - ${DEFAULT_ORIGIN.name}`);
  const [destinationQuery, setDestinationQuery] = useState(`${DEFAULT_DESTINATION.id} - ${DEFAULT_DESTINATION.name}`);
  const [airportCatalog, setAirportCatalog] = useState([]);
  const [airportLoading, setAirportLoading] = useState(false);
  const [airportError, setAirportError] = useState('');
  const [activeAirport, setActiveAirport] = useState(null);
  const [airportSelectionError, setAirportSelectionError] = useState('');
  const airportRequestRef = useRef(null);
  const defaultDepartDate = new Date();
  defaultDepartDate.setDate(defaultDepartDate.getDate() + 7);
  const defaultReturnDate = new Date(defaultDepartDate);
  defaultReturnDate.setDate(defaultReturnDate.getDate() + 7);
  const toDateInputValue = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const [departDate, setDepartDate] = useState(toDateInputValue(new Date()));
  const [returnDate, setReturnDate] = useState(toDateInputValue(new Date(defaultReturnDate)));
  const [travelers, setTravelers] = useState('1 Adults');
  const [cabinClass, setCabinClass] = useState('1');
  const departDateRef = useRef(null);
  const returnDateRef = useRef(null);
  const originSuggestions = useMemo(
    () => findAirportSuggestions(airportCatalog, originQuery),
    [airportCatalog, originQuery]
  );
  const destinationSuggestions = useMemo(
    () => findAirportSuggestions(airportCatalog, destinationQuery),
    [airportCatalog, destinationQuery]
  );

  async function loadAirportCatalog() {
    if (airportCatalog.length > 0) return airportCatalog;
    if (airportRequestRef.current) return airportRequestRef.current;

    setAirportLoading(true);
    const request = fetch('/data/airports.json').then(async (response) => {
      if (!response.ok) {
        throw new Error('Could not load airport suggestions.');
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Airport suggestions returned an invalid response.');
      }
      return data;
    });
    airportRequestRef.current = request;

    try {
      const data = await request;
      setAirportCatalog(data);
      setAirportError('');
      return data;
    } catch (error) {
      setAirportError(error.message || 'Could not load airport suggestions.');
      return [];
    } finally {
      airportRequestRef.current = null;
      setAirportLoading(false);
    }
  }

  const handleAirportFocus = (field) => {
    setActiveAirport(field);
    loadAirportCatalog();
  };

  const handleAirportQueryChange = (field, value) => {
    setAirportSelectionError('');
    if (field === 'origin') {
      setOrigin(null);
      setOriginQuery(value);
    } else {
      setDestination(null);
      setDestinationQuery(value);
    }
  };

  const handleAirportSelect = (field, airport) => {
    if (airport) {
      const label = `${airport.id} - ${airport.name}${airport.city ? `, ${airport.city}` : ''}`;
      if (field === 'origin') {
        setOrigin(airport);
        setOriginQuery(label);
      } else {
        setDestination(airport);
        setDestinationQuery(label);
      }
      setAirportSelectionError('');
      setActiveAirport(null);
      return;
    }
    setActiveAirport((current) => (current === field ? null : current));
  };

  const openDatePicker = (ref) => {
    if (!ref?.current) return;
    ref.current.focus();
    if (typeof ref.current.showPicker === 'function') {
      ref.current.showPicker();
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!origin || !destination) {
      setAirportSelectionError('Choose an airport from the suggestions for both fields.');
      setActiveAirport(origin ? 'destination' : 'origin');
      loadAirportCatalog();
      return;
    }
    const params = new URLSearchParams({
      departure_id: origin.id,
      arrival_id: destination.id,
      outbound_date: departDate,
      type: tripType === 'oneway' ? '2' : '1',
      adults: travelers.startsWith('4') ? '4' : travelers.charAt(0),
      travel_class: cabinClass,
    });
    if (tripType !== 'oneway') {
      params.set('return_date', returnDate);
    }
    navigate(`/flights?${params.toString()}`);
  };

  return (
      <section 
      id="search" 
      className="relative text-[#4C1D95] py-12 sm:py-24 overflow-hidden border-b border-[#C084FC]/30"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      {/* Subtle Gradient Overlay so Hero Background Image is Clearly Visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5FF]/90 via-[#FAF5FF]/60 to-[#FAF5FF]/30"></div>

      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C084FC]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 2-Column Hero Layout: Text Content on LEFT, Search Bar on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT SIDE: Text Content & Badges */}
          <div className="lg:col-span-5 order-1 text-left space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
              <FontAwesomeIcon icon={faStar} className="text-white" /> Blinkit Air Exclusive Rates
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-[#4C1D95]">
              Compare Flight Deals & <br />
              <span className="text-[#2563EB] drop-shadow-sm">Book Travel with Confidence</span>
            </h1>

            <p className="text-black text-base sm:text-lg font-medium leading-relaxed">
              Compare flight options and request expert booking support from Blinkit Air's travel team, available 24/7.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold text-[#2563EB] pt-2">
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-sm border border-[#C084FC]/30">
                <FontAwesomeIcon icon={faShieldHalved} className="text-[#2563EB]" /> 100% Fare Transparency
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full shadow-sm border border-[#C084FC]/30">
                <FontAwesomeIcon icon={faStar} className="text-[#2563EB]" /> Exclusive Agent Rates
              </span>
            </div>
          </div>

          {/* RIGHT SIDE: Interactive Search Box */}
          <div className="lg:col-span-7 order-2">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl shadow-[#2563EB]/10 border border-[#C084FC]/30 text-[#4C1D95]">
              
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between border-b border-gray-100 pb-4 mb-6 gap-3">
                <div className="flex items-center gap-2 bg-[#FAF5FF] p-1.5 rounded-2xl border border-[#C084FC]/20">
                  <div className="px-4 py-2 rounded-xl font-black text-xs flex items-center gap-2 bg-[#2563EB] text-white shadow-md">
                    <FontAwesomeIcon icon={faPlane} className="text-white" />
                    <span className="text-white">Flights</span>
                  </div>
                </div>

                {/* Trip type selector */}
                <div className="flex items-center gap-4 text-xs font-extrabold text-[#4C1D95]">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="triptype" 
                      checked={tripType === 'roundtrip'} 
                      onChange={() => setTripType('roundtrip')}
                      className="accent-[#2563EB]" 
                    />
                    <span>Round Trip</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input 
                      type="radio" 
                      name="triptype" 
                      checked={tripType === 'oneway'} 
                      onChange={() => setTripType('oneway')}
                      className="accent-[#2563EB]" 
                    />
                    <span>One Way</span>
                  </label>
                </div>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearchSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Origin */}
                  <AirportAutocomplete
                    field="origin"
                    label="Departure From"
                    icon={faMapMarkerAlt}
                    query={originQuery}
                    suggestions={originSuggestions}
                    active={activeAirport === 'origin'}
                    loading={airportLoading}
                    error={airportError}
                    onFocus={() => handleAirportFocus('origin')}
                    onChange={(value) => handleAirportQueryChange('origin', value)}
                    onSelect={(airport) => handleAirportSelect('origin', airport)}
                  />

                  {/* Destination */}
                  <AirportAutocomplete
                    field="destination"
                    label="Arrival Destination"
                    icon={faPlane}
                    query={destinationQuery}
                    suggestions={destinationSuggestions}
                    active={activeAirport === 'destination'}
                    loading={airportLoading}
                    error={airportError}
                    onFocus={() => handleAirportFocus('destination')}
                    onChange={(value) => handleAirportQueryChange('destination', value)}
                    onSelect={(airport) => handleAirportSelect('destination', airport)}
                  />

                  {/* Depart Date */}
                  <div
                    className="bg-[#FAF5FF] p-3.5 rounded-2xl border border-[#C084FC]/30 hover:border-[#2563EB] transition-all cursor-pointer"
                    onClick={() => openDatePicker(departDateRef)}
                  >
                    <label className="block text-[10px] font-extrabold text-[#2563EB] uppercase tracking-wider mb-1">Depart Date</label>
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faCalendarAlt} className="text-[#2563EB] text-lg w-5 flex-shrink-0" />
                      <input 
                        ref={departDateRef}
                        type="date" 
                        value={departDate}
                        min={toDateInputValue(new Date())}
                        onChange={(e) => setDepartDate(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="ios-date-input flex-1 min-w-0 bg-transparent font-bold text-xs text-[#4C1D95] text-left focus:outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Return Date */}
                  <div
                    className="bg-[#FAF5FF] p-3.5 rounded-2xl border border-[#C084FC]/30 hover:border-[#2563EB] transition-all cursor-pointer"
                    onClick={() => {
                      if (tripType !== 'oneway') openDatePicker(returnDateRef);
                    }}
                  >
                    <label className="block text-[10px] font-extrabold text-[#2563EB] uppercase tracking-wider mb-1">Return Date</label>
                    <div className="flex items-center gap-2">
                      <FontAwesomeIcon icon={faCalendarAlt} className="text-[#2563EB] text-lg w-5 flex-shrink-0" />
                      <input 
                        ref={returnDateRef}
                        type="date" 
                        disabled={tripType === 'oneway'}
                        value={returnDate}
                        min={departDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        onClick={(e) => e.stopPropagation()}
                        className="ios-date-input flex-1 min-w-0 bg-transparent font-bold text-xs text-[#4C1D95] text-left focus:outline-none disabled:opacity-40 cursor-pointer"
                      />
                    </div>
                  </div>

                </div>
                {airportSelectionError && (
                  <p role="alert" className="text-xs font-semibold text-red-700">{airportSelectionError}</p>
                )}

                {/* Travelers & Cabin + Submit button */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                  <div className="bg-[#FAF5FF] p-3.5 rounded-2xl border border-[#C084FC]/30">
                    <label className="block text-[10px] font-extrabold text-[#2563EB] uppercase tracking-wider mb-1">Travelers & Passengers</label>
                    <select 
                      value={travelers} 
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full bg-transparent font-bold text-xs text-[#4C1D95] focus:outline-none"
                    >
                      <option value="1 Adults">1 Adult</option>
                      <option value="2 Adults">2 Adults</option>
                      <option value="3 Adults">3 Adults</option>
                      <option value="4+ Family">4+ Family Group</option>
                    </select>
                  </div>

                  <div className="bg-[#FAF5FF] p-3.5 rounded-2xl border border-[#C084FC]/30">
                    <label className="block text-[10px] font-extrabold text-[#2563EB] uppercase tracking-wider mb-1">Class</label>
                    <select 
                      value={cabinClass} 
                      onChange={(e) => setCabinClass(e.target.value)}
                      className="w-full bg-transparent font-bold text-xs text-[#4C1D95] focus:outline-none"
                    >
                      <option value="1">Economy</option>
                      <option value="2">Premium Economy</option>
                      <option value="3">Business Class</option>
                      <option value="4">First Class</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 lg:col-span-1">
                    <button 
                      type="submit" 
                      className="w-full h-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black py-4 rounded-2xl shadow-xl shadow-[#2563EB]/20 transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      <FontAwesomeIcon icon={faSearch} className="text-white" /> Search Flights
                    </button>
                  </div>
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

function findAirportSuggestions(airports, query) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return [];

  const queryWords = normalizedQuery.split(/[\s,()-]+/).filter(Boolean);
  return airports
    .map((airport) => {
      const code = airport.id.toLowerCase();
      const city = airport.city.toLowerCase();
      const name = airport.name.toLowerCase();
      const searchableText = `${code} ${city} ${name} ${airport.country.toLowerCase()}`;
      const matches = searchableText.includes(normalizedQuery)
        || queryWords.every((word) => searchableText.includes(word));
      if (!matches) return null;

      const rank = code === normalizedQuery ? 0
        : city === normalizedQuery ? 1
          : city.startsWith(normalizedQuery) ? 2
            : name.startsWith(normalizedQuery) ? 3
              : code.startsWith(normalizedQuery) ? 4
                : 5;
      return { airport, rank };
    })
    .filter(Boolean)
    .sort((left, right) => left.rank - right.rank
      || left.airport.city.localeCompare(right.airport.city)
      || left.airport.name.localeCompare(right.airport.name))
    .slice(0, 8)
    .map((result) => result.airport);
}
