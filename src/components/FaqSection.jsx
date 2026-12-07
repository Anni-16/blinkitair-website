import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Phone } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How can I find affordable flights on Blinkit Air?",
      answer: "Type in your departure airport and travel dates in the search box at the top of the page. We compare fares from over 500 airlines in seconds, so you can see the best published prices along with special discounts available only through our phone agents."
    },
    {
      question: "When should I book to get the best fare?",
      answer: "Booking about 6 to 8 weeks before departure usually gets you the lowest prices. If your plans are flexible, flying midweek or shifting your dates by a day or two can bring the fare down even further."
    },
    {
      question: "Do the prices shown include taxes and fees?",
      answer: "Yes. The price you see covers the base airfare, government taxes, airport fees, and standard airline fuel surcharges, with no hidden markups added at checkout."
    },
    {
      question: "Can I change or cancel a booking after I\u2019ve made it?",
      answer: "That depends on the fare rules of the airline and ticket type you choose. Flexible fares typically let you change dates for a small fee, and our support team is available around the clock to help you modify your ticket quickly."
    },
    {
      question: "Can I book over the phone?",
      answer: "Of course. Our travel specialists are on call 24/7 at +x-xxx-xxx-xxxx and +x-xxx-xxx-xxxx to walk you through flight options and complete your booking."
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 bg-[#FAF5FF] border-t border-[#C084FC]/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-xs font-extrabold uppercase tracking-wider border border-[#C084FC]/30 shadow-sm">
            <HelpCircle className="w-4 h-4 text-[#2563EB]" />
            <span>Quick Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#2563EB] tracking-tight">
            Frequently Asked <span className="text-[#7E22CE]">Questions</span>
          </h2>
          <p className="text-black text-base font-semibold">
            Straightforward answers about booking flights and getting help along the way.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-[#C084FC]/30 overflow-hidden shadow-sm transition-all hover:border-[#7E22CE]"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-bold text-[#4C1D95] text-base sm:text-lg focus:outline-none"
                >
                  <span className={isOpen ? 'text-[#7E22CE] font-extrabold' : ''}>{faq.question}</span>
                  <div className={`p-2 rounded-full transition-transform duration-300 ${isOpen ? 'bg-[#7E22CE] text-white rotate-180' : 'bg-[#F3E8FF] text-[#2563EB]'}`}>
                    <ChevronDown className="w-5 h-5 text-[#2563EB]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-black leading-relaxed border-t border-gray-100 pt-4 font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Contact Help Bar */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-[#C084FC]/30 text-center space-y-3 shadow-md">
          <p className="text-sm text-black font-extrabold">
            Didn’t find what you were looking for? We’re happy to help with your booking.
          </p>
          <a 
            href="tel:+x-xxx-xxx-xxxx" 
            className="inline-flex items-center gap-2 text-[#7E22CE] hover:text-[#581C87] font-black text-base transition-colors"
          >
            <Phone className="w-5 h-5 text-[#2563EB]" />
            <span>Call Our 24/7 Helpline: +x-xxx-xxx-xxxx</span>
          </a>
        </div>

      </div>
    </section>
  );
}