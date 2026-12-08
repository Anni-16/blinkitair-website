import { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Plane, User, Mail, Phone, CreditCard, ChevronRight, Luggage, Clock, ShieldCheck } from 'lucide-react';
import visaImg from '../assets/visa.jpg';
import mastercardImg from '../assets/master-card.jpg';
import amexImg from '../assets/american-express.jpg';
import discoverImg from '../assets/discover.jpg';
import dinersImg from '../assets/Diners-Club.png';
import rupayImg from '../assets/rupay-logo-icon.webp';

// Detect card network from first 2 digits
function detectCard(number) {
  const n = number.replace(/\s/g, '');
  if (/^4/.test(n)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'mastercard';
  if (/^3[47]/.test(n)) return 'amex';
  if (/^6(011|5|4[4-9]|22)/.test(n)) return 'discover';
  if (/^3(0[0-5]|[68])/.test(n)) return 'diners';
  if (/^6(0|[2-9])/.test(n)) return 'rupay';
  return null;
}

const CARD_LOGOS = {
  visa: visaImg,
  mastercard: mastercardImg,
  amex: amexImg,
  discover: discoverImg,
  diners: dinersImg,
  rupay: rupayImg,
};

const inputCls = (err) =>
  `w-full px-3 py-2.5 rounded-xl border text-xs font-semibold text-[#4C1D95] focus:outline-none focus:border-[#7E22CE] ${err ? 'border-red-400' : 'border-gray-200'}`;

function Field({ label, id, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[10px] font-extrabold text-[#4C1D95] uppercase tracking-wider mb-1">{label}</label>
      {children}
      {error && <p className="text-red-600 text-[10px] mt-0.5">{error}</p>}
    </div>
  );
}

export default function FlightBooking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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
    price: parseFloat(searchParams.get('price') || '0'),
    cabin: searchParams.get('cabin') || '',
    baggage: searchParams.get('baggage') || '',
    outbound_date: searchParams.get('outbound_date') || '',
    return_date: searchParams.get('return_date') || '',
    adults: parseInt(searchParams.get('adults') || '1', 10),
  };

  const taxes = Math.round(flight.price * 0.12);
  const fees = 25;
  const total = flight.price + taxes + fees;

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', dob: '',
    passportNumber: '', passportExpiry: '', nationality: '',
    cardName: '', cardNumber: '', cardExpiry: '', cardCvv: '',
    specialRequests: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'Required';
    if (!form.lastName.trim()) e.lastName = 'Required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.dob) e.dob = 'Required';
    if (!form.passportNumber.trim()) e.passportNumber = 'Required';
    if (!form.passportExpiry) e.passportExpiry = 'Required';
    if (!form.nationality.trim()) e.nationality = 'Required';
    if (!form.cardName.trim()) e.cardName = 'Required';
    if (!form.cardNumber.trim() || form.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Valid 16-digit card number required';
    if (!form.cardExpiry.trim() || !/^\d{2}\/\d{2}$/.test(form.cardExpiry)) e.cardExpiry = 'MM/YY format required';
    if (!form.cardCvv.trim() || form.cardCvv.length < 3) e.cardCvv = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length > 0) { setErrors(e2); return; }
    setSubmitting(true);
    const ref = 'BLA' + Math.random().toString(36).slice(2, 8).toUpperCase();
    setTimeout(() => {
      navigate(`/booking-confirmation?ref=${ref}&${searchParams.toString()}&passengerName=${encodeURIComponent(form.firstName + ' ' + form.lastName)}&email=${encodeURIComponent(form.email)}&total=${total}`);
    }, 1200);
  };

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    return digits.length > 2 ? digits.slice(0, 2) + '/' + digits.slice(2) : digits;
  };

  return (
    <div className="bg-[#FAF5FF] min-h-screen pb-16">
      {/* Header */}
      <section
        className="relative py-14 px-4 border-b border-[#C084FC]/30 overflow-hidden"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-white/75" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-2 text-xs text-[#7E22CE] font-bold mb-3">
            <Link to="/flights" className="hover:underline">Flights</Link>
            <ChevronRight className="w-3 h-3" />
            <span>Book Flight</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#4C1D95]">Complete Your Booking</h1>
          <p className="text-sm text-[#581C87] mt-1 font-medium">Fill in passenger details and payment to confirm your seat.</p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6" noValidate>

          {/* Passenger Details */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-5">
            <h2 className="font-black text-[#4C1D95] flex items-center gap-2">
              <User className="w-4 h-4 text-[#7E22CE]" /> Passenger Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="First Name" id="firstName" error={errors.firstName}>
                <input id="firstName" type="text" value={form.firstName} onChange={set('firstName')} className={inputCls(errors.firstName)} placeholder="John" />
              </Field>
              <Field label="Last Name" id="lastName" error={errors.lastName}>
                <input id="lastName" type="text" value={form.lastName} onChange={set('lastName')} className={inputCls(errors.lastName)} placeholder="Smith" />
              </Field>
              <Field label="Date of Birth" id="dob" error={errors.dob}>
                <input id="dob" type="date" value={form.dob} onChange={set('dob')} className={inputCls(errors.dob)} />
              </Field>
              <Field label="Nationality" id="nationality" error={errors.nationality}>
                <input id="nationality" type="text" value={form.nationality} onChange={set('nationality')} className={inputCls(errors.nationality)} placeholder="e.g. American" />
              </Field>
              <Field label="Passport Number" id="passportNumber" error={errors.passportNumber}>
                <input id="passportNumber" type="text" value={form.passportNumber} onChange={set('passportNumber')} className={inputCls(errors.passportNumber)} placeholder="A12345678" />
              </Field>
              <Field label="Passport Expiry" id="passportExpiry" error={errors.passportExpiry}>
                <input id="passportExpiry" type="date" value={form.passportExpiry} onChange={set('passportExpiry')} className={inputCls(errors.passportExpiry)} />
              </Field>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-5">
            <h2 className="font-black text-[#4C1D95] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#7E22CE]" /> Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Email Address" id="email" error={errors.email}>
                <input id="email" type="email" value={form.email} onChange={set('email')} className={inputCls(errors.email)} placeholder="john@example.com" />
              </Field>
              <Field label="Phone Number" id="phone" error={errors.phone}>
                <input id="phone" type="tel" value={form.phone} onChange={set('phone')} className={inputCls(errors.phone)} placeholder="+1 555 000 0000" />
              </Field>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-5">
            <h2 className="font-black text-[#4C1D95] flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-[#7E22CE]" /> Payment Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Name on Card" id="cardName" error={errors.cardName}>
                <input id="cardName" type="text" value={form.cardName} onChange={set('cardName')} className={inputCls(errors.cardName)} placeholder="John Smith" />
              </Field>
              <Field label="Card Number" id="cardNumber" error={errors.cardNumber}>
                <div className="relative">
                  <input
                    id="cardNumber" type="text" inputMode="numeric"
                    value={form.cardNumber}
                    onChange={(e) => setForm((p) => ({ ...p, cardNumber: formatCard(e.target.value) }))}
                    className={`${inputCls(errors.cardNumber)} pr-14`} placeholder="1234 5678 9012 3456"
                  />
                  {detectCard(form.cardNumber) && (
                    <img
                      src={CARD_LOGOS[detectCard(form.cardNumber)]}
                      alt={detectCard(form.cardNumber)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-auto object-contain"
                    />
                  )}
                </div>
              </Field>
              <Field label="Expiry (MM/YY)" id="cardExpiry" error={errors.cardExpiry}>
                <input
                  id="cardExpiry" type="text" inputMode="numeric"
                  value={form.cardExpiry}
                  onChange={(e) => setForm((p) => ({ ...p, cardExpiry: formatExpiry(e.target.value) }))}
                  className={inputCls(errors.cardExpiry)} placeholder="MM/YY"
                />
              </Field>
              <Field label="CVV" id="cardCvv" error={errors.cardCvv}>
                <input
                  id="cardCvv" type="text" inputMode="numeric" maxLength={4}
                  value={form.cardCvv}
                  onChange={(e) => setForm((p) => ({ ...p, cardCvv: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                  className={inputCls(errors.cardCvv)} placeholder="123"
                />
              </Field>
            </div>
            <div className="flex items-center gap-2 bg-[#F3E8FF] rounded-xl px-4 py-3 text-xs text-[#581C87] font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#7E22CE] flex-shrink-0" />
              Your payment details are encrypted and secure. We never store card data.
            </div>
          </div>

          {/* Special Requests */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-3">
            <h2 className="font-black text-[#4C1D95]">Special Requests <span className="text-gray-400 font-normal text-xs">(optional)</span></h2>
            <textarea
              value={form.specialRequests}
              onChange={set('specialRequests')}
              rows={3}
              placeholder="Meal preferences, wheelchair assistance, seat preferences…"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-[#4C1D95] focus:outline-none focus:border-[#7E22CE] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#7E22CE] hover:bg-[#581C87] disabled:opacity-60 text-white font-black py-4 rounded-2xl shadow-xl transition-all text-sm flex items-center justify-center gap-2"
          >
            {submitting ? 'Processing…' : `Confirm & Pay $${total.toLocaleString()}`}
          </button>
        </form>

        {/* Fare Summary */}
        <aside className="space-y-5">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-[#C084FC]/30 space-y-4 sticky top-6">
            <h2 className="font-black text-[#4C1D95] text-base">Fare Summary</h2>

            <div className="bg-[#F3E8FF] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-[#7E22CE] text-white font-black flex items-center justify-center text-xs flex-shrink-0">
                  {flight.airline.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="font-extrabold text-[#4C1D95] text-sm">{flight.airline}</div>
                  <div className="text-xs text-gray-500">{flight.flightNumber}</div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm font-black text-[#4C1D95] pt-1">
                <span>{flight.origin}</span>
                <Plane className="w-4 h-4 text-[#7E22CE]" />
                <span>{flight.destination}</span>
              </div>
              <div className="text-xs text-[#581C87] font-semibold">{flight.departTime} → {flight.arrivalTime}</div>
              {flight.outbound_date && <div className="text-xs text-gray-500">{flight.outbound_date}{flight.return_date ? ` → ${flight.return_date}` : ''}</div>}
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock className="w-3 h-3" /> {flight.duration} · {flight.stops === '0' ? 'Direct' : `${flight.stops} stop`}
              </div>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Luggage className="w-3 h-3" /> {flight.baggage}
              </div>
              <div className="text-xs font-bold text-[#7E22CE]">{flight.cabin} · {flight.adults} adult{flight.adults > 1 ? 's' : ''}</div>
            </div>

            <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
              <div className="flex justify-between text-[#4C1D95]">
                <span className="font-semibold">Base fare</span>
                <span className="font-bold">${flight.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#4C1D95]">
                <span className="font-semibold">Taxes (12%)</span>
                <span className="font-bold">${taxes.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#4C1D95]">
                <span className="font-semibold">Service fee</span>
                <span className="font-bold">${fees}</span>
              </div>
              <div className="flex justify-between text-[#4C1D95] border-t border-gray-100 pt-2">
                <span className="font-black text-base">Total</span>
                <span className="font-black text-xl text-[#7E22CE]">${total.toLocaleString()}</span>
              </div>
            </div>

            <div className="text-[10px] text-gray-400 leading-relaxed">
              Prices shown in USD. By completing this booking you agree to our <Link to="/terms-and-conditions" className="underline text-[#7E22CE]">Terms & Conditions</Link> and <Link to="/refund-policy" className="underline text-[#7E22CE]">Refund Policy</Link>.
            </div>
          </div>

          <div className="bg-[#F3E8FF] rounded-3xl p-5 border border-[#C084FC]/30 text-center space-y-2">
            <Phone className="w-6 h-6 text-[#7E22CE] mx-auto" />
            <p className="text-xs font-extrabold text-[#4C1D95]">Need help booking?</p>
            <p className="text-[10px] text-[#581C87]">Our travel team is available 24/7.</p>
            <Link to="/contact" className="block bg-[#7E22CE] text-white font-black text-xs py-2.5 rounded-xl hover:bg-[#581C87] transition-all">
              Contact Support
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
