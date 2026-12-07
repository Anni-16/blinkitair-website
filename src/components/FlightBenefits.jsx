import React from 'react';
import { BadgeDollarSign, CalendarDays, Headphones, Plane, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const benefits = [
  {
    icon: <BadgeDollarSign className="w-7 h-7 text-[#2563EB]" />,
    title: 'Compare Fare Options',
    description: 'Review available domestic and international fare options and choose what fits your budget and travel needs.'
  },
  {
    icon: <CalendarDays className="w-7 h-7 text-[#2563EB]" />,
    title: 'Flexible Travel Planning',
    description: 'Explore different dates and timings. Itinerary changes are possible as per airline fare rules and may involve charges.'
  },
  {
    icon: <Headphones className="w-7 h-7 text-[#2563EB]" />,
    title: '24/7 Travel Support',
    description: 'Speak with our travel team for help before or after booking, including changes and cancellation requests.'
  }
];

export default function FlightBenefits() {
  return (
    <section id="flight-benefits" className="py-20 bg-[#FAF5FF] border-t border-[#C084FC]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-extrabold uppercase tracking-wider border border-[#C084FC]/30 shadow-sm">
            <Plane className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Travel Assistance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2563EB] tracking-tight">
            Support for Your <span className="text-[#7E22CE]">Flight Plans</span>
          </h2>
          <p className="text-black text-base font-semibold">
            Compare flight options and get booking support from our travel team at every step of your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="bg-white rounded-3xl p-8 shadow-lg border border-[#C084FC]/30 text-center space-y-4 hover:shadow-2xl transition-shadow">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F3E8FF] flex items-center justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-black text-[#4C1D95]">{benefit.title}</h3>
              <p className="text-sm text-black font-medium leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#F3E8FF] rounded-3xl p-7 sm:p-9 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#C084FC]/30 shadow-lg">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="hidden sm:flex w-12 h-12 rounded-full bg-[#7E22CE] text-white items-center justify-center"><ShieldCheck className="w-6 h-6" /></div>
            <div>
              <h3 className="text-xl font-black text-[#4C1D95]">Need help with your flight?</h3>
              <p className="text-sm text-black font-medium">Check flight options online or call our travel team for assistance.</p>
            </div>
          </div>
          <Link to="tel:+x-xxx-xxx-xxxx" className="inline-flex items-center gap-2 bg-[#7E22CE] hover:bg-[#581C87] text-white font-black px-6 py-3 rounded-2xl shadow-md transition-all">
            <Search className="w-4 h-4" /> Call Now for Flight Assistance
          </Link>
        </div>

        <p className="text-center text-[12px] text-gray-600 mt-8 max-w-2xl mx-auto">
         <b>Note :</b> Fares and availability are subject to change and to airline rules. We are an independent travel service and are not affiliated with any airline.
        </p>
      </div>
    </section>
  );
}