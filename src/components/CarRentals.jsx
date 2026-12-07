import React from 'react';
import { Car, MapPin, DollarSign, Layers } from 'lucide-react';

export default function CarRentals() {
  const cards = [
    {
      icon: <MapPin className="w-8 h-8 text-[#2563EB]" />,
      title: "Pick-up and Drop-off Options",
      desc: "Ask about pick-up and drop-off at airports, ports, or city locations. Available locations and hours depend on the rental provider."
    },
    {
      icon: <DollarSign className="w-8 h-8 text-[#2563EB]" />,
      title: "Clear Pricing Information",
      desc: "Get a quote before you confirm. Inclusions such as insurance, mileage limits and taxes vary by provider and are shared with you in advance."
    },
    {
      icon: <Layers className="w-8 h-8 text-[#2563EB]" />,
      title: "Range of Vehicle Types",
      desc: "Explore options such as compact cars, SUVs, convertibles and passenger vans, subject to availability at your destination."
    }
  ];

  return (
    <section className="py-20 bg-[#F3E8FF] text-[#4C1D95] relative overflow-hidden border-t border-[#C084FC]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white text-[#7E22CE] text-xs font-bold uppercase tracking-wider border border-[#C084FC]/40 shadow-sm">
            <Car className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Ground Transportation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2563EB] tracking-tight">
            Car Rental Help for <span className="text-[#2563EB]">Your Travel Plans</span>
          </h2>
          <p className="text-black text-base font-semibold">
            Get assistance comparing car rental options and arranging bookings with rental providers, with terms explained before you confirm.
          </p>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-8 border border-[#C084FC]/30 hover:border-[#7E22CE] transition-all shadow-md hover:shadow-xl group"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#F3E8FF] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-[#C084FC]/30">
                {c.icon}
              </div>
              <h3 className="text-xl font-extrabold text-[#2563EB] mb-3 group-hover:text-[#2563EB] transition-colors">
                {c.title}
              </h3>
              <p className="text-black text-sm leading-relaxed font-medium">
                {c.desc}
              </p>
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-gray-600 mt-10 max-w-2xl mx-auto">
         <b>Note :</b> Vehicle availability, rates and rental terms are set by the rental provider and may change. We are an independent travel service and are not affiliated with any car rental company.
        </p>

      </div>
    </section>
  );
}