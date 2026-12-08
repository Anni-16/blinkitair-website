import { Link } from 'react-router-dom';
import {
  Plane, ShieldCheck, Users, Globe, Award, Heart,
  Phone, Mail, MapPin, Star, CheckCircle, Sparkles,
} from 'lucide-react';

const STATS = [
  { value: '2M+', label: 'Happy Travelers' },
  { value: '150+', label: 'Destinations' },
  { value: '24/7', label: 'Expert Support' },
  { value: '35%', label: 'Avg. Savings' },
];

const VALUES = [
  { icon: <ShieldCheck className="w-6 h-6 text-[#2563EB]" />, title: 'Transparency', desc: 'No hidden fees. Every fare, tax, and charge is shown upfront before you book.' },
  { icon: <Heart className="w-6 h-6 text-[#2563EB]" />, title: 'Traveler First', desc: 'Every decision we make starts with one question — is this best for our traveler?' },
  { icon: <Globe className="w-6 h-6 text-[#2563EB]" />, title: 'Global Reach', desc: 'We connect you to 150+ destinations across 6 continents with trusted airline partners.' },
  { icon: <Award className="w-6 h-6 text-[#2563EB]" />, title: 'Expert Guidance', desc: 'Our travel specialists have first-hand knowledge of every route and destination we offer.' },
];

const TEAM = [
  { name: 'Sarah Mitchell', role: 'CEO & Co-Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80', bio: '15+ years in travel industry. Former VP at a leading global OTA.' },
  { name: 'James Okafor', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80', bio: 'Logistics expert who ensures every booking runs without a hitch.' },
  { name: 'Priya Sharma', role: 'Lead Travel Specialist', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80', bio: 'Visited 60+ countries. Your go-to for destination advice and complex itineraries.' },
  { name: 'Carlos Rivera', role: 'Head of Customer Support', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80', bio: 'Leads our 24/7 support team with a passion for resolving issues fast.' },
];

const MILESTONES = [
  { year: '2018', event: 'Blinkit Air founded with a mission to make flight booking transparent and stress-free.' },
  { year: '2019', event: 'Reached 100,000 bookings and launched 24/7 live support.' },
  { year: '2021', event: 'Expanded to 100+ destinations and partnered with 20+ major airlines.' },
  { year: '2023', event: 'Crossed 1 million happy travelers and launched real-time Google Flights integration.' },
  { year: '2025', event: 'Launched BlinkitAir.com v2 with live fare search, car rentals, and instant booking.' },
];

export default function AboutUs() {
  return (
    <div className="bg-[#FAF5FF] min-h-screen">

      {/* Hero */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden border-b border-[#C084FC]/30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/75" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
            <Sparkles className="w-3.5 h-3.5" /> Our Story
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#4C1D95] leading-tight">
            We Make Travel <br />
            <span className="text-[#2563EB]">Simple & Honest</span>
          </h1>
          <p className="text-[#581C87] text-base sm:text-lg font-medium leading-relaxed">
            Blinkit Air is an independent travel agency built on one belief — every traveler deserves clear pricing, expert advice, and support that's actually there when you need it.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link to="/flights" className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black px-6 py-3 rounded-2xl shadow-md transition-all text-sm">
              Search Flights
            </Link>
            <Link to="/contact" className="bg-white border border-[#C084FC]/50 text-[#4C1D95] font-black px-6 py-3 rounded-2xl shadow-sm hover:bg-[#F3E8FF] transition-all text-sm">
              Talk to Us
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#4C1D95] py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-white">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-black text-[#C084FC]">{s.value}</div>
              <div className="text-sm font-semibold text-purple-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#7E22CE] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Plane className="w-3.5 h-3.5" /> Our Mission
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#4C1D95] leading-tight">
            Booking a flight should feel exciting, not stressful
          </h2>
          <p className="text-[#581C87] text-sm leading-relaxed">
            We started Blinkit Air because we were frustrated with confusing fares, hidden fees, and support teams that disappeared after payment. We built the agency we always wished existed — one that treats every traveler like a valued guest, not a transaction.
          </p>
          <ul className="space-y-2">
            {['Real-time fares from Google Flights', 'No hidden booking fees', '24/7 live expert support', 'Transparent cancellation & refund policies'].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#4C1D95] font-semibold">
                <CheckCircle className="w-4 h-4 text-[#2563EB] flex-shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-xl border border-[#C084FC]/30">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
            alt="Travel"
            className="w-full h-80 object-cover"
          />
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F3E8FF] py-16 px-4 border-y border-[#C084FC]/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5" /> What We Stand For
            </div>
            <h2 className="text-3xl font-black text-[#4C1D95]">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.title} className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/20 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#EDE9FE] flex items-center justify-center">
                  {v.icon}
                </div>
                <h3 className="font-black text-[#4C1D95]">{v.title}</h3>
                <p className="text-xs text-[#581C87] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#7E22CE] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Our Journey
          </div>
          <h2 className="text-3xl font-black text-[#4C1D95]">How We Got Here</h2>
        </div>
        <div className="relative border-l-2 border-[#C084FC]/40 ml-4 space-y-8">
          {MILESTONES.map((m) => (
            <div key={m.year} className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#7E22CE] border-2 border-white shadow" />
              <span className="text-xs font-black text-[#2563EB] uppercase tracking-widest">{m.year}</span>
              <p className="text-sm text-[#4C1D95] font-semibold mt-0.5">{m.event}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#F3E8FF] py-16 px-4 border-y border-[#C084FC]/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" /> The People Behind It
            </div>
            <h2 className="text-3xl font-black text-[#4C1D95]">Meet Our Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#C084FC]/20 text-center">
                <img src={member.img} alt={member.name} className="w-full h-44 object-cover" />
                <div className="p-4 space-y-1">
                  <div className="flex justify-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />)}
                  </div>
                  <h3 className="font-black text-[#4C1D95] text-sm">{member.name}</h3>
                  <p className="text-xs font-bold text-[#2563EB]">{member.role}</p>
                  <p className="text-[10px] text-gray-500 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-black text-[#4C1D95]">Ready to Travel with Us?</h2>
        <p className="text-[#581C87] text-sm font-medium max-w-xl mx-auto">
          Whether you have a question or you're ready to book, our team is here for you around the clock.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/flights" className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black px-8 py-3.5 rounded-2xl shadow-lg transition-all text-sm">
            Search Flights
          </Link>
          <Link to="/contact" className="bg-white border border-[#C084FC]/50 text-[#4C1D95] font-black px-8 py-3.5 rounded-2xl shadow-sm hover:bg-[#F3E8FF] transition-all text-sm">
            Contact Support
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs font-semibold text-[#581C87]">
          <a href="tel:+1-800-000-0000" className="flex items-center gap-1.5 hover:text-[#2563EB] transition-colors">
            <Phone className="w-4 h-4 text-[#2563EB]" /> +1-800-000-0000
          </a>
          <span className="flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-[#2563EB]" /> support@blinkitair.com
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#2563EB]" /> 123 Travel Street, City, State 12345
          </span>
        </div>
      </section>

    </div>
  );
}
