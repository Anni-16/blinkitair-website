import { Link } from "react-router-dom";
import {
  Plane,
  ShieldCheck,
  Users,
  Globe,
  Award,
  Heart,
  Phone,
  Mail,
  MapPin,
  Star,
  CheckCircle,
  Sparkles,
} from "lucide-react";

const STATS = [
  { value: "2M+", label: "Travelers Served" },
  { value: "150+", label: "Destinations" },
  { value: "24/7", label: "Live Support" },
  { value: "35%", label: "Average Savings" },
];

const VALUES = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-[#2563EB]" />,
    title: "Honest Pricing",
    desc: "Every fare, tax, and fee is shown up front, so the price you see is the price you pay.",
  },
  {
    icon: <Heart className="w-6 h-6 text-[#2563EB]" />,
    title: "Travelers Come First",
    desc: "When we make a decision, we ask one thing: does this help the person who is flying?",
  },
  {
    icon: <Globe className="w-6 h-6 text-[#2563EB]" />,
    title: "Worldwide Network",
    desc: "Through trusted airline partners, we can take you to 150+ destinations across 6 continents.",
  },
  {
    icon: <Award className="w-6 h-6 text-[#2563EB]" />,
    title: "Real Expertise",
    desc: "Our specialists know the routes and destinations we sell from personal experience.",
  },
];

const TEAM = [
  {
    name: "Sarah Mitchell",
    role: "CEO & Co-Founder",
    bio: "More than 15 years in travel, including a senior role at a major global online travel agency.",
  },
  {
    name: "James Okafor",
    role: "Head of Operations",
    bio: "A logistics specialist who keeps every booking running smoothly behind the scenes.",
  },
  {
    name: "Priya Sharma",
    role: "Lead Travel Specialist",
    bio: "Has traveled to 60+ countries and is the person to ask about destinations and multi-stop trips.",
  },
  {
    name: "Carlos Rivera",
    role: "Head of Customer Support",
    bio: "Runs our around-the-clock support team and loves solving problems quickly.",
  },
];

const MILESTONES = [
  {
    year: "2018",
    event:
      "Blinkit Air opens its doors with a goal of making flight booking clear and stress-free.",
  },
  {
    year: "2019",
    event: "Passes 100,000 bookings and introduces 24/7 live support.",
  },
  {
    year: "2021",
    event:
      "Grows to 100+ destinations and signs partnerships with more than 20 major airlines.",
  },
  {
    year: "2023",
    event:
      "Welcomes its one-millionth traveler and adds real-time Google Flights fares.",
  },
  {
    year: "2025",
    event:
      "Relaunches BlinkitAir.com with live fare search, car rentals, and instant booking.",
  },
];

export default function AboutUs() {
  return (
    <div className="bg-[#FAF5FF] min-h-screen">
      {/* Hero */}
      <section
        className="relative py-24 px-4 text-center overflow-hidden border-b border-[#C084FC]/30"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-white/75" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-4 py-1.5 rounded-full text-xs font-black tracking-widest uppercase shadow-md">
            <Sparkles className="w-3.5 h-3.5" /> About Blinkit Air
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-[#4C1D95] leading-tight">
            Travel Made <br />
            <span className="text-[#2563EB]">Clear & Honest</span>
          </h1>
          <p className="text-[#581C87] text-base sm:text-lg font-medium leading-relaxed">
            Blinkit Air is an independent travel agency founded on a simple
            idea: every traveler deserves straightforward prices, knowledgeable
            advice, and help that shows up when it matters.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/flights"
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black px-6 py-3 rounded-2xl shadow-md transition-all text-sm"
            >
              Find Flights
            </Link>
            <Link
              to="/contact"
              className="bg-white border border-[#C084FC]/50 text-[#4C1D95] font-black px-6 py-3 rounded-2xl shadow-sm hover:bg-[#F3E8FF] transition-all text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#4C1D95] py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center !text-white">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-black !text-white">{s.value}</div>
              <div className="text-sm font-semibold mt-1 !text-white">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#7E22CE] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Plane className="w-3.5 h-3.5" /> Why We Exist
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#4C1D95] leading-tight">
            Booking a flight should be something to look forward to
          </h2>
          <p className="text-[#581C87] text-sm leading-relaxed">
            Blinkit Air began out of frustration with unclear fares, surprise
            fees, and support teams that vanished once the payment went
            through. So we built the kind of agency we wanted to book with, one
            that welcomes every traveler as a guest instead of treating them as
            just another sale.
          </p>
          <ul className="space-y-2">
            {[
              "Live fares powered by Google Flights",
              "No surprise booking fees",
              "Real people on call 24/7",
              "Clear cancellation and refund policies",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-[#4C1D95] font-semibold"
              >
                <CheckCircle className="w-4 h-4 text-[#2563EB] flex-shrink-0" />{" "}
                {item}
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
              <Heart className="w-3.5 h-3.5" /> What Guides Us
            </div>
            <h2 className="text-3xl font-black text-[#4C1D95]">
              The Principles We Live By
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/20 space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#EDE9FE] flex items-center justify-center">
                  {v.icon}
                </div>
                <h3 className="font-black text-[#4C1D95]">{v.title}</h3>
                <p className="text-xs text-[#581C87] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#7E22CE] px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" /> Our Timeline
          </div>
          <h2 className="text-3xl font-black text-[#4C1D95]">
            Milestones Along the Way
          </h2>
        </div>
        <div className="relative border-l-2 border-[#C084FC]/40 ml-4 space-y-8">
          {MILESTONES.map((m) => (
            <div key={m.year} className="relative pl-8">
              <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-[#7E22CE] border-2 border-white shadow" />
              <span className="text-xs font-black text-[#2563EB] uppercase tracking-widest">
                {m.year}
              </span>
              <p className="text-sm text-[#4C1D95] font-semibold mt-0.5">
                {m.event}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-[#F3E8FF] py-16 px-4 border-y border-[#C084FC]/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 bg-[#7E22CE] text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" /> Our People
            </div>
            <h2 className="text-3xl font-black text-[#4C1D95]">
              The Team Behind Blinkit Air
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-[#C084FC]/20 text-center"
              >
                <div className="p-4 space-y-1">
                  <div className="flex justify-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]"
                      />
                    ))}
                  </div>
                  <h3 className="font-black text-[#4C1D95] text-sm">
                    {member.name}
                  </h3>
                  <p className="text-xs font-bold text-[#2563EB]">
                    {member.role}
                  </p>
                  <p className="text-[10px] text-gray-500 leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-black text-[#4C1D95]">
          Let’s Plan Your Next Trip
        </h2>
        <p className="text-[#581C87] text-sm font-medium max-w-xl mx-auto">
          Whether you need an answer or you’re ready to book, our team is
          available day and night.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/flights"
            className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-black px-8 py-3.5 rounded-2xl shadow-lg transition-all text-sm"
          >
            Find Flights
          </Link>
          <Link
            to="/contact"
            className="bg-white border border-[#C084FC]/50 text-[#4C1D95] font-black px-8 py-3.5 rounded-2xl shadow-sm hover:bg-[#F3E8FF] transition-all text-sm"
          >
            Reach Our Team
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-6 pt-4 text-xs font-semibold text-[#581C87]">
          <a
            href="tel:+1-800-000-0000"
            className="flex items-center gap-1.5 hover:text-[#2563EB] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#2563EB]" /> +1-800-000-0000
          </a>
          <span className="flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-[#2563EB]" /> support@blinkitair.com
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#2563EB]" /> 123 Travel Street,
            City, State 12345
          </span>
        </div>
      </section>
    </div>
  );
}