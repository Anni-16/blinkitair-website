import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DESTINATIONS } from '../data/mockData';
import { MapPin, Phone, Calendar, Compass, ArrowLeft, Star, CheckCircle, Send, Sparkles } from 'lucide-react';

export default function DestinationDetail() {
  const { id } = useParams();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', travelDate: '', guests: '2' });

  const dest = DESTINATIONS.find(d => d.id === id) || DESTINATIONS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#FAF5FF] min-h-screen pb-16">
      {/* Hero Banner */}
      <div className="relative h-[450px] sm:h-[550px] w-full overflow-hidden">
        <img 
          src={dest.heroImage || dest.image} 
          alt={dest.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4C1D95]/90 via-[#4C1D95]/40 to-transparent"></div>
        
        {/* Navigation Breadcrumb & Back Link */}
        <div className="absolute top-8 left-4 sm:left-8 right-4 max-w-7xl mx-auto flex justify-between items-center z-10">
          <Link 
            to="/destinations" 
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-md text-[#4C1D95] px-4 py-2 rounded-full font-extrabold text-xs hover:bg-[#7E22CE] hover:text-white transition-all border border-white/30 shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-[#2563EB]" /> All Destinations
          </Link>
          <span className="bg-[#7E22CE] text-white text-xs font-black px-3.5 py-1 rounded-full uppercase shadow-sm">
            {dest.category}
          </span>
        </div>

        {/* Hero Details */}
        <div className="absolute bottom-8 left-4 sm:left-8 right-4 max-w-7xl mx-auto text-white space-y-3">
          <div className="flex items-center gap-2 text-[#E9D5FF] font-bold text-sm">
            <MapPin className="w-4 h-4 text-[#2563EB]" /> Destination spotlight
          </div>
          <h1 className="!text-white text-3xl sm:text-6xl font-black tracking-tight">{dest.name}</h1>
          <p className="text-[#E9D5FF] font-semibold text-base sm:text-xl max-w-2xl">{dest.tagline}</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Comprehensive Information */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Overview */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-[#C084FC]/30 space-y-4">
            <h2 className="text-2xl font-black text-[#4C1D95] border-b border-gray-100 pb-3">Discover {dest.name}</h2>
            <p className="text-black leading-relaxed text-sm sm:text-base font-medium">
              {dest.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs font-semibold">
              <div className="bg-[#FAF5FF] p-4 rounded-2xl border border-[#C084FC]/30 space-y-1">
                <span className="text-[#7E22CE] font-extrabold block">When to Go</span>
                <span className="text-[#4C1D95] font-black text-sm">{dest.bestTime}</span>
              </div>
              <div className="bg-[#FAF5FF] p-4 rounded-2xl border border-[#C084FC]/30 space-y-1">
                <span className="text-[#7E22CE] font-extrabold block">Getting There</span>
                <span className="text-[#4C1D95] font-black text-sm">{dest.flightConnectivity}</span>
              </div>
            </div>
          </div>

          {/* Top Attractions */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-[#C084FC]/30 space-y-6">
            <h2 className="text-2xl font-black text-[#4C1D95] border-b border-gray-100 pb-3 flex items-center gap-2">
              <Compass className="w-6 h-6 text-[#2563EB]" /> Don’t-Miss Sights and Experiences
            </h2>

            <div className="space-y-4">
              {dest.topAttractions.map((att, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-[#FAF5FF] border border-[#C084FC]/20 hover:border-[#7E22CE] transition-colors">
                  <div className="w-8 h-8 rounded-full bg-[#7E22CE] text-white font-black flex items-center justify-center text-sm flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-[#4C1D95] text-base">{att.name}</h3>
                    <p className="text-xs text-black font-medium mt-1">{att.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar: Booking Inquiry & Helpline */}
        <div className="space-y-8">
          
          {/* 24/7 Hotline Callout */}
          <div className="bg-[#F3E8FF] text-[#4C1D95] rounded-3xl p-6 sm:p-8 shadow-xl border border-[#C084FC]/30 text-center space-y-4">
            <div className="w-12 h-12 bg-[#7E22CE] text-white rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Phone className="w-6 h-6 animate-pulse text-[#2563EB]" />
            </div>
            <h3 className="text-xl font-black text-[#4C1D95]">Book Your Flight by Phone</h3>
            <p className="text-xs text-black font-medium">
              Call our travel desk any time to ask about fares to {dest.name}, including discounts you won’t find online.
            </p>
            <a 
              href="tel:+x-xxx-xxx-xxxx" 
              className="block w-full bg-[#7E22CE] hover:bg-[#581C87] text-white font-black text-sm py-3.5 rounded-2xl shadow-md transition-all"
            >
              Call Now: +x-xxx-xxx-xxxx
            </a>
          </div>

          {/* Custom Island Inquiry Form */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-[#C084FC]/30 space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#2563EB]" />
              <h3 className="text-lg font-black text-[#4C1D95]">Get a Tailored Trip Plan</h3>
            </div>
            <p className="text-xs text-black font-medium">
              Share a few details about your trip and a Blinkit Air specialist will call you back within 15 minutes.
            </p>

            {formSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-4 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-[#2563EB] mx-auto" />
                <h4 className="font-extrabold text-sm">Thanks, we’ve got your request!</h4>
                <p className="text-xs text-black">One of our specialists will be in touch soon with options for {dest.name} that fit your plans.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs font-semibold">
                <div>
                  <label className="text-[#4C1D95] block mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#7E22CE]"
                  />
                </div>
                <div>
                  <label className="text-[#4C1D95] block mb-1">Best Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#7E22CE]"
                  />
                </div>
                <div>
                  <label className="text-[#4C1D95] block mb-1">Email</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#7E22CE]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[#4C1D95] block mb-1">Departure Date</label>
                    <input 
                      type="date" 
                      required 
                      value={formData.travelDate}
                      onChange={(e) => setFormData({...formData, travelDate: e.target.value})}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#7E22CE]"
                    />
                  </div>
                  <div>
                    <label className="text-[#4C1D95] block mb-1">Party Size</label>
                    <select 
                      value={formData.guests}
                      onChange={(e) => setFormData({...formData, guests: e.target.value})}
                      className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#7E22CE]"
                    >
                      <option value="1">1 traveler</option>
                      <option value="2">2 travelers</option>
                      <option value="3-4">3–4 travelers</option>
                      <option value="5+">5 or more</option>
                    </select>
                  </div>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#7E22CE] hover:bg-[#581C87] text-white font-black py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2 text-xs"
                >
                  <Send className="w-4 h-4 text-[#2563EB]" /> Request My Plan
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}