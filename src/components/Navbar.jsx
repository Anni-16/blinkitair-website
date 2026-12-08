import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Plane, Menu, X, ChevronDown, Sparkles, MapPin } from 'lucide-react';
import { DESTINATIONS, AIRLINES } from '../data/mockData';

const navLinkCls = ({ isActive }) =>
  `font-bold text-sm transition-colors py-1 whitespace-nowrap ${isActive ? 'text-[#2563EB] border-b-2 border-[#2563EB]' : 'text-[#4C1D95] hover:text-[#2563EB]'}`;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destOpen, setDestOpen] = useState(false);
  const [airlineOpen, setAirlineOpen] = useState(false);
  const destRef = useRef(null);
  const airlineRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (destRef.current && !destRef.current.contains(e.target)) setDestOpen(false);
      if (airlineRef.current && !airlineRef.current.contains(e.target)) setAirlineOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-[#C084FC]/30">

      {/* Top Banner */}
      <div className="bg-[#F3E8FF] text-[#4C1D95] text-xs py-2.5 px-4 border-b border-[#C084FC]/20 font-semibold">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-[#2563EB] text-white text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3 h-3 text-white" /> EXCLUSIVE DEALS
            </span>
            <p className="text-black hidden sm:inline font-bold">Save up to 35% on international flights!</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+x-xxx-xxx-xxxx" className="flex items-center gap-1.5 text-[#2563EB] font-black hover:text-[#4C1D95] transition-colors">
              <Phone className="w-3.5 h-3.5 animate-pulse text-[#2563EB]" />
              <span>24/7 Call Now : +x-xxx-xxx-xxxx</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Plane className="w-5 h-5 text-white -rotate-45" />
            </div>
            <div className="leading-tight">
              <span className="text-xl font-black tracking-tight text-[#4C1D95]">
                Blinkit<span className="text-[#2563EB]">Air</span>
              </span>
              <span className="block text-[9px] font-bold text-[#2563EB] uppercase tracking-widest -mt-0.5">
                Operated by BlinkitAir LLC
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center">

            <NavLink to="/" end className={navLinkCls}>Home</NavLink>
            <NavLink to="/about" className={navLinkCls}>About Us</NavLink>

            {/* Destinations Dropdown */}
            <div ref={destRef} className="relative">
              <button
                onClick={() => { setDestOpen((o) => !o); setAirlineOpen(false); }}
                className="flex items-center gap-1 font-bold text-sm text-[#4C1D95] hover:text-[#2563EB] transition-colors py-1 whitespace-nowrap"
              >
                Destinations <ChevronDown className={`w-3.5 h-3.5 text-[#2563EB] transition-transform ${destOpen ? 'rotate-180' : ''}`} />
              </button>
              {destOpen && (
                <div className="absolute top-full left-0 mt-2 w-68 bg-white rounded-2xl shadow-xl border border-[#C084FC]/30 p-2 z-50 min-w-[260px]">
                  <div className="flex items-center justify-between px-3 py-1.5 mb-1 border-b border-gray-100">
                    <span className="text-[10px] font-extrabold text-[#4C1D95] uppercase flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#2563EB]" /> Featured
                    </span>
                    <Link to="/destinations" onClick={() => setDestOpen(false)} className="text-[10px] text-[#2563EB] font-bold hover:underline">View All</Link>
                  </div>
                  {DESTINATIONS.slice(0, 5).map((dest) => (
                    <Link
                      key={dest.id}
                      to={`/destinations/${dest.id}`}
                      onClick={() => setDestOpen(false)}
                      className="block px-3 py-2 rounded-xl hover:bg-[#F3E8FF] transition-colors"
                    >
                      <div className="text-xs font-bold text-[#4C1D95]">{dest.name}</div>
                      <div className="text-[10px] text-gray-500 truncate">{dest.tagline}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Airlines Dropdown */}
            <div ref={airlineRef} className="relative">
              <button
                onClick={() => { setAirlineOpen((o) => !o); setDestOpen(false); }}
                className="flex items-center gap-1 font-bold text-sm text-[#4C1D95] hover:text-[#2563EB] transition-colors py-1 whitespace-nowrap"
              >
                Airlines <ChevronDown className={`w-3.5 h-3.5 text-[#2563EB] transition-transform ${airlineOpen ? 'rotate-180' : ''}`} />
              </button>
              {airlineOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#C084FC]/30 p-2 z-50">
                  <div className="flex items-center justify-between px-3 py-1.5 mb-1 border-b border-gray-100">
                    <span className="text-[10px] font-extrabold text-[#4C1D95] uppercase flex items-center gap-1">
                      <Plane className="w-3 h-3 text-[#2563EB]" /> Partners
                    </span>
                    <Link to="/airlines" onClick={() => setAirlineOpen(false)} className="text-[10px] text-[#2563EB] font-bold hover:underline">View All</Link>
                  </div>
                  {AIRLINES.slice(0, 5).map((airline) => (
                    <Link
                      key={airline.id}
                      to={`/airlines/${airline.id}`}
                      onClick={() => setAirlineOpen(false)}
                      className="block px-3 py-2 rounded-xl hover:bg-[#F3E8FF] transition-colors"
                    >
                      <div className="text-xs font-bold text-[#4C1D95]">{airline.name}</div>
                      <div className="text-[10px] text-gray-500">{airline.code} · {airline.hub}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/flights" className={navLinkCls}>Flights</NavLink>
            <NavLink to="/blogs" className={navLinkCls}>Blogs</NavLink>
            <NavLink to="/car-rentals" className={navLinkCls}>Car Rentals</NavLink>
            <NavLink to="/contact" className={navLinkCls}>Contact</NavLink>
          </nav>

          {/* CTA Button */}
          <a
            href="tel:+1-800-000-0000"
            className="hidden lg:flex items-center gap-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black text-xs px-4 py-2.5 rounded-full shadow-md transition-all flex-shrink-0 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            Call Expert
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden p-2 rounded-xl bg-[#F3E8FF] text-[#2563EB]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#C084FC]/20 px-4 pt-3 pb-6 space-y-1">
          {[
            ['/', 'Home'],
            ['/about', 'About Us'],
            ['/destinations', 'Destinations'],
            ['/airlines', 'Airlines'],
            ['/flights', 'Flights'],
            ['/blogs', 'Blogs'],
            ['/car-rentals', 'Car Rentals'],
            ['/contact', 'Contact Us'],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-bold text-[#4C1D95] hover:bg-[#F3E8FF] rounded-xl transition-colors"
            >
              {label}
            </Link>
          ))}
          <a
            href="tel:+1-800-000-0000"
            className="flex items-center justify-center gap-2 bg-[#2563EB] text-white font-black py-3 rounded-2xl mt-3"
          >
            <Phone className="w-4 h-4" />
            Call +1-800-000-0000
          </a>
        </div>
      )}
    </header>
  );
}
