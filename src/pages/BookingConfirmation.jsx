import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Plane, Clock, Luggage, Download, Mail, Phone } from 'lucide-react';

export default function BookingConfirmation() {
  const [searchParams] = useSearchParams();

  const ref = searchParams.get('ref') || 'BLAXXXXXX';
  const passengerName = searchParams.get('passengerName') || 'Passenger';
  const email = searchParams.get('email') || '';
  const total = parseFloat(searchParams.get('total') || '0');

  const flight = {
    airline: searchParams.get('airline') || '',
    flightNumber: searchParams.get('flightNumber') || '',
    origin: searchParams.get('origin') || '',
    originCity: searchParams.get('originCity') || '',
    destination: searchParams.get('destination') || '',
    destCity: searchParams.get('destCity') || '',
    departTime: searchParams.get('departTime') || '',
    arrivalTime: searchParams.get('arrivalTime') || '',
    duration: searchParams.get('duration') || '',
    stops: searchParams.get('stops') || '0',
    cabin: searchParams.get('cabin') || '',
    baggage: searchParams.get('baggage') || '',
    outbound_date: searchParams.get('outbound_date') || '',
    return_date: searchParams.get('return_date') || '',
    adults: parseInt(searchParams.get('adults') || '1', 10),
  };

  return (
    <div className="bg-[#FAF5FF] min-h-screen pb-16">
      {/* Success Banner */}
      <section className="bg-gradient-to-br from-[#7E22CE] to-[#4C1D95] py-16 px-4 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-4">
          <CheckCircle className="w-16 h-16 mx-auto text-green-300" />
          <h1 className="text-3xl sm:text-4xl font-black">Booking Confirmed!</h1>
          <p className="text-purple-200 font-medium">
            Your flight has been booked successfully. A confirmation has been sent to{' '}
            <span className="text-white font-bold">{email || 'your email'}</span>.
          </p>
          <div className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-6 py-3">
            <p className="text-xs font-extrabold uppercase tracking-widest text-purple-200">Booking Reference</p>
            <p className="text-3xl font-black tracking-widest">{ref}</p>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-10 space-y-6">

        {/* Flight Details Card */}
        <div className="bg-white rounded-3xl shadow-md border border-[#C084FC]/30 overflow-hidden">
          <div className="bg-[#F3E8FF] px-6 py-4 flex items-center justify-between">
            <h2 className="font-black text-[#4C1D95] flex items-center gap-2">
              <Plane className="w-4 h-4 text-[#7E22CE]" /> Flight Details
            </h2>
            <span className="text-xs font-bold text-[#7E22CE] bg-white px-3 py-1 rounded-full border border-[#C084FC]/40">
              {flight.cabin}
            </span>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#7E22CE] text-white font-black flex items-center justify-center text-sm flex-shrink-0">
                {flight.airline.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="font-extrabold text-[#4C1D95]">{flight.airline}</div>
                <div className="text-xs text-gray-500">{flight.flightNumber}</div>
              </div>
            </div>

            <div className="grid grid-cols-3 items-center text-center gap-2">
              <div>
                <div className="text-2xl font-black text-[#4C1D95]">{flight.origin}</div>
                <div className="text-xs text-gray-500 font-semibold">{flight.originCity}</div>
                <div className="text-sm font-bold text-[#7E22CE] mt-1">{flight.departTime}</div>
                {flight.outbound_date && <div className="text-[10px] text-gray-400">{flight.outbound_date}</div>}
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-extrabold text-[#7E22CE] flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" /> {flight.duration}
                </div>
                <div className="relative flex items-center justify-center">
                  <div className="w-full h-0.5 bg-gray-200" />
                  <Plane className="w-4 h-4 text-[#7E22CE] absolute bg-white px-0.5" />
                </div>
                <div className="text-[10px] text-gray-400">{flight.stops === '0' ? 'Direct' : `${flight.stops} stop`}</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#4C1D95]">{flight.destination}</div>
                <div className="text-xs text-gray-500 font-semibold">{flight.destCity}</div>
                <div className="text-sm font-bold text-[#7E22CE] mt-1">{flight.arrivalTime}</div>
                {flight.return_date && <div className="text-[10px] text-gray-400">{flight.return_date}</div>}
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-gray-500 border-t border-gray-100 pt-3">
              <Luggage className="w-3.5 h-3.5 text-[#7E22CE]" /> {flight.baggage}
            </div>
          </div>
        </div>

        {/* Passenger & Payment Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-3">
            <h2 className="font-black text-[#4C1D95] text-sm">Passenger</h2>
            <p className="text-base font-extrabold text-[#7E22CE]">{passengerName}</p>
            <p className="text-xs text-gray-500">{flight.adults} adult{flight.adults > 1 ? 's' : ''}</p>
            {email && (
              <p className="text-xs text-gray-500 flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-[#7E22CE]" /> {email}
              </p>
            )}
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-3">
            <h2 className="font-black text-[#4C1D95] text-sm">Amount Paid</h2>
            <p className="text-3xl font-black text-[#7E22CE]">${total.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Includes taxes & service fees</p>
            <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
              <CheckCircle className="w-3 h-3" /> Payment successful
            </p>
          </div>
        </div>

        {/* What's Next */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-4">
          <h2 className="font-black text-[#4C1D95]">What's Next?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center text-xs">
            {[
              { icon: <Mail className="w-6 h-6 text-[#7E22CE] mx-auto" />, title: 'Check Your Email', desc: 'Your e-ticket and booking details have been sent to your email.' },
              { icon: <Download className="w-6 h-6 text-[#7E22CE] mx-auto" />, title: 'Save Your Reference', desc: `Keep your booking reference ${ref} handy for check-in.` },
              { icon: <Phone className="w-6 h-6 text-[#7E22CE] mx-auto" />, title: 'Need Help?', desc: 'Our 24/7 support team is ready to assist with any changes.' },
            ].map((item) => (
              <div key={item.title} className="bg-[#FAF5FF] rounded-2xl p-4 space-y-2 border border-[#C084FC]/20">
                {item.icon}
                <p className="font-extrabold text-[#4C1D95]">{item.title}</p>
                <p className="text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="flex-1 text-center bg-[#7E22CE] hover:bg-[#581C87] text-white font-black py-4 rounded-2xl shadow-xl transition-all text-sm"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="flex-1 text-center bg-white hover:bg-[#F3E8FF] border border-[#7E22CE] text-[#7E22CE] font-black py-4 rounded-2xl transition-all text-sm"
          >
            Contact Support
          </Link>
          <Link
            to="/flights"
            className="flex-1 text-center bg-white hover:bg-[#F3E8FF] border border-[#C084FC]/40 text-[#4C1D95] font-black py-4 rounded-2xl transition-all text-sm"
          >
            Search More Flights
          </Link>
        </div>
      </div>
    </div>
  );
}
