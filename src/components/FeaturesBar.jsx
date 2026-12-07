import React from 'react';
import { Plane, Zap, CalendarDays, TrendingDown } from 'lucide-react';

export default function FeaturesBar() {
  const items = [
    {
      icon: <Plane className="w-6 h-6 text-[#2563EB]" />,
      title: "Many Airline Options",
      desc: "Compare flight options across major and budget airlines, subject to availability"
    },
    {
      icon: <Zap className="w-6 h-6 text-[#2563EB]" />,
      title: "Booking Assistance",
      desc: "Our team helps with new bookings, changes and cancellations, per airline rules"
    },
    {
      icon: <CalendarDays className="w-6 h-6 text-[#2563EB]" />,
      title: "Flexible Date Options",
      desc: "Compare fares across nearby travel dates to find what suits your plan"
    },
    {
      icon: <TrendingDown className="w-6 h-6 text-[#2563EB]" />,
      title: "Budget-Friendly Choices",
      desc: "Ask our advisors about economical flight options for your route"
    }
  ];

  return (
    <section className="bg-[#F3E8FF] text-[#4C1D95] py-14 border-y border-[#C084FC]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#4C1D95] mb-2">
            Flight & Travel Booking <span className="text-[#2563EB]">Support</span>
          </h2>
          <p className="text-black text-sm font-semibold">
            Compare flight options, get booking guidance, and plan your routes with help from our travel team.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white border border-[#C084FC]/30 rounded-2xl p-5 flex items-start gap-4 hover:border-[#2563EB] hover:shadow-lg transition-all shadow-sm"
            >
              <div className="p-3 bg-[#F3E8FF] rounded-xl flex-shrink-0 border border-[#C084FC]/20">
                {item.icon}
              </div>
              <div>
                <h3 className="font-extrabold text-[#4C1D95] text-base mb-1">{item.title}</h3>
                <p className="text-black text-xs leading-relaxed font-medium">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-gray-600 mt-8 max-w-2xl mx-auto">
         <b>Note :</b> Fares, schedules and availability are subject to change. Changes and cancellations follow airline fare rules. We are an independent travel service and are not affiliated with any airline.
        </p>

      </div>
    </section>
  );
}