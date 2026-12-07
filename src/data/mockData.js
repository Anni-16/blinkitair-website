// Mock data for Blinkit Air

export const DESTINATIONS = [
  {
    id: 'la-digue',
    name: 'La Digue Island',
    tagline: 'Slow island days among sculpted granite boulders',
    description: "La Digue is best known for its pink-tinged sand, the giant granite boulders of Anse Source d'Argent, and a relaxed pace of life where bicycles are the main way to get around. It feels like an unspoiled corner of the Indian Ocean, wrapped in turquoise water.",
    image: 'https://images.unsplash.com/photo-1706088773588-98152aabeb81?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    heroImage: 'https://images.unsplash.com/photo-1706088773588-98152aabeb81?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    highlights: ["Anse Source d'Argent", "L'Union Estate", 'Grand Anse Beach', 'Island Bike Tours'],
    bestTime: 'October to May (calm seas and great diving)',
    flightConnectivity: 'Reached by daily ferry or helicopter transfer from Mahé and Praslin',
    category: 'Beaches & Relaxation',
    topAttractions: [
      { name: "Anse Source d'Argent", desc: 'One of the most photographed beaches anywhere, lined with towering granite formations.' },
      { name: 'Veuve Reserve', desc: 'A protected woodland that shelters the rare Seychelles paradise flycatcher.' },
      { name: "Nid d'Aigle", desc: "La Digue's highest point, with sweeping 360-degree views over the ocean." }
    ]
  },
  {
    id: 'praslin',
    name: 'Praslin Island',
    tagline: 'Land of the Coco de Mer and the Vallée de Mai',
    description: 'Praslin is home to the UNESCO-listed Vallée de Mai palm forest, the soft ivory sands of Anse Lazio, and a well-regarded seaside golf course.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Vallée de Mai UNESCO Site', 'Anse Lazio Beach', 'Anse Georgette', 'Lemuria Golf Course'],
    bestTime: 'Year-round (snorkeling is best in March–May and September–November)',
    flightConnectivity: 'A scenic 15-minute Air Seychelles flight from Mahé International Airport',
    category: 'Nature & Wildlife',
    topAttractions: [
      { name: 'Vallée de Mai Nature Reserve', desc: 'An ancient palm forest that is home to the giant Coco de Mer.' },
      { name: 'Anse Lazio', desc: 'Regularly named one of the ten best beaches in the world.' },
      { name: 'Curieuse Island Day Trip', desc: 'Watch giant Aldabra tortoises wander freely through their natural habitat.' }
    ]
  },
  {
    id: 'mahe',
    name: 'Mahé Island',
    tagline: 'The cultural heart and gateway to the islands',
    description: 'Seychelles\u2019 largest island blends the lively Creole culture of Victoria with forested peaks in Morne Seychellois National Park and more than 65 beautiful beaches.',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Victoria Sir Selwyn Market', 'Beau Vallon Beach', 'Morne Seychellois Park', 'Takamaka Rum Distillery'],
    bestTime: 'April–May and October–November (light, steady winds)',
    flightConnectivity: 'Seychelles International Airport (SEZ) is the main hub, with direct flights from around the world',
    category: 'Culture & Shopping',
    topAttractions: [
      { name: 'Victoria Clocktower & Market', desc: 'A busy central market piled with spices, tropical fruit, and local crafts.' },
      { name: 'Beau Vallon Bay', desc: 'A lively stretch of beach with water sports, evening markets, and seafood restaurants.' },
      { name: 'Copolia Trail Hike', desc: 'A short, rewarding climb with wide views over Victoria and the marine parks.' }
    ]
  },
  {
    id: 'silhouette',
    name: 'Silhouette Island',
    tagline: 'Rainforest peaks and untouched coral reefs',
    description: 'The third-largest granite island is a protected national park, covered in old-growth rainforest, rare native plants, and healthy coral reefs.',
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Mount Dauban Trail', 'Giant Tortoise Sanctuary', 'Snorkeling Reefs', 'Coral Gardens'],
    bestTime: 'May to October',
    flightConnectivity: 'A 45-minute catamaran ride or 15-minute helicopter flight from Mahé',
    category: 'Island Living',
    topAttractions: [
      { name: 'Mount Dauban Peak', desc: 'A 774-metre summit wrapped in misty tropical cloud forest.' },
      { name: 'Anse Mondon Hike', desc: 'A quiet cove that is ideal for snorkeling on your own.' }
    ]
  },
  {
    id: 'eden-island',
    name: 'Eden Island',
    tagline: 'Marina lifestyle on a modern waterfront',
    description: 'This upscale man-made island is linked to Mahé by a bridge and offers a deep-water yacht marina, shopping plazas, and waterfront restaurants.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Deep Water Marina', 'Eden Plaza Shopping', 'Private Beach Clubs', 'Waterfront Dining'],
    bestTime: 'Year-round',
    flightConnectivity: 'Just a 10-minute drive from Seychelles International Airport (SEZ)',
    category: 'Island Living',
    topAttractions: [
      { name: 'Eden Plaza', desc: 'The island\u2019s hub for boutiques, banking, a spa, and international restaurants.' },
      { name: 'Charter Yacht Marina', desc: 'Board a private catamaran and sail around the archipelago.' }
    ]
  },
  {
    id: 'bird-island',
    name: 'Bird Island',
    tagline: 'A wildlife refuge where millions of birds nest',
    description: "A coral island devoted to eco-tourism, Bird Island is home to Esmeralda, said to be the world's largest free-roaming giant tortoise, and more than a million nesting sooty terns.",
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Sooty Tern Colony', 'Esmeralda the Giant Tortoise', 'Turtle Nesting Beaches', 'Night Sky Stargazing'],
    bestTime: 'May to October (peak bird nesting season)',
    flightConnectivity: 'A 30-minute charter flight on a light aircraft from Mahé',
    category: 'Diving & Marine',
    topAttractions: [
      { name: 'Bird Sanctuary Trails', desc: 'Guided walks past huge seabird colonies and nesting hawksbill turtles.' }
    ]
  }
];

export const AIRLINES = [
  {
    id: 'air-seychelles',
    name: 'Air Seychelles',
    code: 'HM',
    logoText: 'Air Seychelles',
    tagline: 'Seychelles\u2019 home airline',
    rating: 4.8,
    reviewsCount: 1240,
    hub: 'Seychelles International Airport (SEZ)',
    description: 'As the national airline of the Republic of Seychelles, Air Seychelles flies direct to Johannesburg, Mauritius, Mumbai, and Tel Aviv, and runs frequent shuttle flights between the islands.',
    baggagePolicy: 'Economy: 23kg checked bag plus 7kg carry-on. Business: two 32kg checked bags plus 12kg carry-on.',
    cabinClasses: ['Economy Class', 'Business Class (Creole Spirit)'],
    destinationsServed: ['Mahé', 'Praslin', 'Johannesburg', 'Mumbai', 'Mauritius', 'Tel Aviv'],
    popularRoutes: [
      { origin: 'Johannesburg (JNB)', destination: 'Seychelles (SEZ)', price: '$499', duration: '5h 00m' },
      { origin: 'Mumbai (BOM)', destination: 'Seychelles (SEZ)', price: '$430', duration: '4h 30m' },
      { origin: 'Mauritius (MRU)', destination: 'Seychelles (SEZ)', price: '$380', duration: '2h 45m' }
    ],
    features: ['Creole-inspired meals', 'Personal touchscreen entertainment', 'Complimentary island drinks', 'Inter-island flight shuttles']
  },
  {
    id: 'emirates',
    name: 'Emirates',
    code: 'EK',
    logoText: 'Emirates',
    tagline: 'Five-star comfort with easy connections',
    rating: 4.9,
    reviewsCount: 3820,
    hub: 'Dubai International Airport (DXB)',
    description: 'Emirates flies to Seychelles (SEZ) twice daily through Dubai, linking North America, Europe, Asia, and Australia with its award-winning inflight service.',
    baggagePolicy: 'Economy: 30kg checked plus 7kg carry-on. Business: 40kg checked plus 10kg carry-on. First: 50kg checked plus 15kg carry-on.',
    cabinClasses: ['Economy Class', 'Premium Economy', 'Business Class', 'First Class Private Suites'],
    destinationsServed: ['Seychelles via Dubai, from more than 140 gateways worldwide'],
    popularRoutes: [
      { origin: 'London (LHR)', destination: 'Seychelles (SEZ)', price: '$780', duration: '12h 45m (1 stop)' },
      { origin: 'New York (JFK)', destination: 'Seychelles (SEZ)', price: '$950', duration: '17h 30m (1 stop)' },
      { origin: 'Frankfurt (FRA)', destination: 'Seychelles (SEZ)', price: '$720', duration: '11h 50m (1 stop)' }
    ],
    features: ['ICE entertainment with 6,500+ channels', 'Onboard lounge and bar on the A380', 'Multi-course gourmet dining', 'Free high-speed Wi-Fi for Skywards members']
  },
  {
    id: 'qatar-airways',
    name: 'Qatar Airways',
    code: 'QR',
    logoText: 'Qatar Airways',
    tagline: 'Multiple-time Skytrax Airline of the Year, with Qsuite Business Class',
    rating: 4.9,
    reviewsCount: 2950,
    hub: 'Hamad International Airport (DOH)',
    description: 'Qatar Airways has won several Skytrax Airline of the Year awards. Fly to Mahé through Doha on a modern Boeing 787 Dreamliner.',
    baggagePolicy: 'Economy: 30kg to 35kg. Business: 40kg. First: 50kg.',
    cabinClasses: ['Economy Class', 'Qsuite Business Class'],
    destinationsServed: ['Mahé (SEZ) via Hamad International Airport, Doha'],
    popularRoutes: [
      { origin: 'Paris (CDG)', destination: 'Seychelles (SEZ)', price: '$760', duration: '12h 15m (1 stop)' },
      { origin: 'Washington (IAD)', destination: 'Seychelles (SEZ)', price: '$980', duration: '18h 10m (1 stop)' },
      { origin: 'Manchester (MAN)', destination: 'Seychelles (SEZ)', price: '$790', duration: '13h 05m (1 stop)' }
    ],
    features: ['Award-winning Qsuite with sliding privacy doors', 'Oryx One inflight entertainment', 'Dine-on-demand menu', 'Generous legroom']
  },
  {
    id: 'etihad-airways',
    name: 'Etihad Airways',
    code: 'EY',
    logoText: 'Etihad Airways',
    tagline: 'Warm hospitality through Abu Dhabi',
    rating: 4.7,
    reviewsCount: 1890,
    hub: 'Zayed International Airport (AUH)',
    description: 'Etihad links cities around the globe to Seychelles with smooth connections in Abu Dhabi, backed by personal service and a focus on sustainability.',
    baggagePolicy: 'Economy: 30kg checked. Business: 40kg. First: 50kg.',
    cabinClasses: ['Economy Class', 'Business Studio', 'First Apartment'],
    destinationsServed: ['Mahé (SEZ) via Abu Dhabi'],
    popularRoutes: [
      { origin: 'Rome (FCO)', destination: 'Seychelles (SEZ)', price: '$710', duration: '11h 30m (1 stop)' },
      { origin: 'Chicago (ORD)', destination: 'Seychelles (SEZ)', price: '$940', duration: '17h 45m (1 stop)' }
    ],
    features: ['Wellness-focused amenities', 'Eco-conscious cabin design', 'Comfortable, adjustable seating', 'Personalized service']
  },
  {
    id: 'turkish-airlines',
    name: 'Turkish Airlines',
    code: 'TK',
    logoText: 'Turkish Airlines',
    tagline: 'Flies to more countries than any other airline',
    rating: 4.8,
    reviewsCount: 2100,
    hub: 'Istanbul Airport (IST)',
    description: 'Turkish Airlines flies to Seychelles through Istanbul, with famously welcoming service, onboard Flying Chefs, and strong connections from across the Atlantic.',
    baggagePolicy: 'Economy: two 23kg bags. Business: two 32kg bags.',
    cabinClasses: ['Economy Class', 'Business Class'],
    destinationsServed: ['Mahé (SEZ) via Istanbul'],
    popularRoutes: [
      { origin: 'London (LHR)', destination: 'Seychelles (SEZ)', price: '$740', duration: '13h 20m (1 stop)' },
      { origin: 'Toronto (YYZ)', destination: 'Seychelles (SEZ)', price: '$990', duration: '19h 00m (1 stop)' }
    ],
    features: ['Onboard Flying Chef service', 'Free Touristanbul layover tours', 'Generous baggage allowance', 'Comfortable seating']
  },
  {
    id: 'ethiopian-airlines',
    name: 'Ethiopian Airlines',
    code: 'ET',
    logoText: 'Ethiopian Airlines',
    tagline: 'The new spirit of Africa',
    rating: 4.6,
    reviewsCount: 1420,
    hub: 'Addis Ababa Bole International Airport (ADD)',
    description: 'Ethiopian Airlines offers good-value connections from Africa, South America, and Europe to Seychelles International Airport.',
    baggagePolicy: 'Economy: two 23kg checked bags. Cloud Nine Business: two 32kg bags.',
    cabinClasses: ['Economy Class', 'Cloud Nine Business Class'],
    destinationsServed: ['Mahé (SEZ) via Addis Ababa'],
    popularRoutes: [
      { origin: 'London (LHR)', destination: 'Seychelles (SEZ)', price: '$650', duration: '12h 00m (1 stop)' },
      { origin: 'Sao Paulo (GRU)', destination: 'Seychelles (SEZ)', price: '$890', duration: '16h 30m (1 stop)' }
    ],
    features: ['Ethiopian and international dishes', 'Competitive fares', 'Wide-body aircraft', 'Star Alliance miles']
  }
];

export const BLOGS = [
  {
    id: 'top-10-beaches-seychelles',
    title: 'The 10 Most Stunning Beaches in Seychelles for 2026',
    excerpt: "From the granite-framed shores of Anse Source d'Argent to quiet coves on Praslin, here is your guide to the best sand and surf on the islands.",
    category: 'Travel Tips',
    readTime: '6 min read',
    date: 'Sept 15, 2026',
    author: 'Elena Rostova',
    authorRole: 'Senior Seychelles Specialist',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    content: `
      <p class="lead">Seychelles has some of the finest coastline in the world. Clear turquoise water, soft white sand, and ancient granite boulders give every island a beach experience all its own.</p>
      
      <h3>1. Anse Source d'Argent (La Digue)</h3>
      <p>Often called the most photographed beach on Earth, Anse Source d'Argent stands out for its dramatic boulders, shallow lagoons, and reef, which make it a lovely spot for wading and snorkeling.</p>
      
      <h3>2. Anse Lazio (Praslin)</h3>
      <p>Bordered by leafy Takamaka trees and granite outcrops at either end, Anse Lazio offers clear blue water and fine ivory sand, with no reef in the main swimming area.</p>
      
      <h3>3. Anse Intendance (Mahé)</h3>
      <p>On Mahé's wild southern coast, Anse Intendance has a long sweep of white sand and strong rolling waves, great for bodyboarding or a quiet walk.</p>
      
      <h3>Traveler tip:</h3>
      <p>Check the tide times before you visit La Digue. At low tide, shallow natural pools appear, which are perfect for young children and for spotting marine life.</p>
    `
  },
  {
    id: 'ultimate-packing-guide-seychelles',
    title: 'What to Pack for Seychelles (and What to Leave at Home)',
    excerpt: 'Pack light with our checklist for island hopping, including the rules on reef-safe sunscreen.',
    category: 'Packing Guides',
    readTime: '5 min read',
    date: 'Sept 10, 2026',
    author: 'Marcus Vance',
    authorRole: 'Travel Logistics Expert',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    content: `
      <p class="lead">A trip to the tropics calls for light beachwear and a few items for walks and hikes. Here is how to strike the right balance.</p>
      
      <h3>Must-have items:</h3>
      <ul>
        <li><strong>Reef-safe sunscreen:</strong> Seychelles takes marine protection seriously. Choose a biodegradable, zinc-based formula to help protect the coral.</li>
        <li><strong>Dry bags:</strong> Handy on boat and catamaran transfers for keeping phones and cameras dry.</li>
        <li><strong>Water shoes:</strong> Useful for walking over granite tide pools and reef flats.</li>
        <li><strong>Power adapter:</strong> Outlets are UK-style Type G (240V).</li>
      </ul>
    `
  },
  {
    id: 'island-hopping-guide-seychelles',
    title: 'How to Plan a Seychelles Island-Hopping Trip',
    excerpt: 'A simple guide to combining Mahé, Praslin, and La Digue in a smooth 7- or 10-day itinerary.',
    category: 'Island Hopping',
    readTime: '8 min read',
    date: 'Aug 28, 2026',
    author: 'Sophia Chen',
    authorRole: 'Destination Planner',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    content: `
      <p class="lead">With 115 islands to choose from, why stop at one? Island hopping lets you take in city culture, ancient forests, and secluded beaches all in a single trip.</p>
      
      <h3>A suggested 7-day plan:</h3>
      <ul>
        <li><strong>Days 1–3 (Mahé):</strong> Explore Victoria market, hike the Copolia trail, visit Morne Seychellois, and enjoy the evening scene at Beau Vallon.</li>
        <li><strong>Days 4–5 (Praslin):</strong> Walk the UNESCO-listed Vallée de Mai, relax at Anse Lazio, and take a day trip to see the tortoises on Curieuse Island.</li>
        <li><strong>Days 6–7 (La Digue):</strong> Hire a bike, photograph Anse Source d'Argent, and drink fresh coconut at Grand Anse.</li>
      </ul>
    `
  },
  {
    id: 'best-time-to-visit-seychelles',
    title: 'When to Visit Seychelles: A Month-by-Month Weather and Diving Guide',
    excerpt: 'See when the trade winds change, which months have the clearest water for diving (up to 30 meters), and when bird-watching is at its best.',
    category: 'Travel Tips',
    readTime: '7 min read',
    date: 'Aug 14, 2026',
    author: 'David Sterling',
    authorRole: 'Meteorology & Marine Guide',
    image: 'https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1200&q=80',
    content: `
      <p class="lead">Seychelles is warm all year, with temperatures between 24°C (75°F) and 32°C (90°F). What changes through the seasons is the wind, which shapes sea conditions for diving, sailing, and choosing the right beach.</p>
      
      <h3>April–May and October–November:</h3>
      <p>The winds ease between seasons, bringing the calmest seas, warm days, and underwater visibility of more than 30 meters. This is prime time for divers and snorkelers.</p>
    `
  }
];

export const FLIGHT_SEARCH_RESULTS = [
  {
    id: 'fl-101',
    airline: 'Air Seychelles',
    airlineCode: 'HM',
    flightNumber: 'HM 188',
    origin: 'JNB',
    originCity: 'Johannesburg',
    destination: 'SEZ',
    destCity: 'Seychelles (Mahé)',
    departTime: '09:00 AM',
    arrivalTime: '04:05 PM',
    duration: '5h 05m',
    stops: 0,
    stopDetails: 'Nonstop',
    price: 499,
    cabin: 'Economy Standard',
    baggage: '1 checked bag (23kg) + 7kg carry-on',
    seatsLeft: 4,
    badge: 'Great Value'
  },
  {
    id: 'fl-102',
    airline: 'Emirates',
    airlineCode: 'EK',
    flightNumber: 'EK 705',
    origin: 'DXB',
    originCity: 'Dubai',
    destination: 'SEZ',
    destCity: 'Seychelles (Mahé)',
    departTime: '02:15 AM',
    arrivalTime: '06:45 AM',
    duration: '4h 30m',
    stops: 0,
    stopDetails: 'Nonstop',
    price: 680,
    cabin: 'Economy Flex',
    baggage: '1 checked bag (30kg) + 7kg carry-on',
    seatsLeft: 7,
    badge: 'Traveler Favorite'
  },
  {
    id: 'fl-103',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    flightNumber: 'QR 678',
    origin: 'LHR',
    originCity: 'London Heathrow',
    destination: 'SEZ',
    destCity: 'Seychelles (Mahé)',
    departTime: '08:30 PM',
    arrivalTime: '01:20 PM (+1 day)',
    duration: '12h 50m',
    stops: 1,
    stopDetails: '1 stop in Doha (DOH), 1h 40m layover',
    price: 780,
    cabin: 'Economy Value',
    baggage: '1 checked bag (30kg) + 7kg carry-on',
    seatsLeft: 3,
    badge: 'Top-Rated Airline'
  },
  {
    id: 'fl-104',
    airline: 'Ethiopian Airlines',
    airlineCode: 'ET',
    flightNumber: 'ET 879',
    origin: 'LHR',
    originCity: 'London Heathrow',
    destination: 'SEZ',
    destCity: 'Seychelles (Mahé)',
    departTime: '09:00 PM',
    arrivalTime: '02:45 PM (+1 day)',
    duration: '13h 45m',
    stops: 1,
    stopDetails: '1 stop in Addis Ababa (ADD), 2h 10m layover',
    price: 645,
    cabin: 'Economy Standard',
    baggage: '2 checked bags (23kg each) + 7kg carry-on',
    seatsLeft: 9,
    badge: 'Lowest Fare'
  },
  {
    id: 'fl-105',
    airline: 'Etihad Airways',
    airlineCode: 'EY',
    flightNumber: 'EY 622',
    origin: 'JFK',
    originCity: 'New York JFK',
    destination: 'SEZ',
    destCity: 'Seychelles (Mahé)',
    departTime: '03:40 PM',
    arrivalTime: '03:15 PM (+1 day)',
    duration: '17h 35m',
    stops: 1,
    stopDetails: '1 stop in Abu Dhabi (AUH), 2h 15m layover',
    price: 940,
    cabin: 'Economy Choice',
    baggage: '2 checked bags (23kg each) + 7kg carry-on',
    seatsLeft: 2,
    badge: 'Extra Comfort'
  }
];

export const CAR_RENTALS = [
  {
    id: 'car-compact',
    name: 'Hyundai i10 / Kia Picanto',
    category: 'Compact Automatic',
    capacity: '4 Passengers • 2 Bags',
    islandAvailability: ['Mahé Island', 'Praslin Island'],
    pricePerDay: 45,
    transmission: 'Automatic',
    airCon: true,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
    features: ['Unlimited mileage', 'Free airport delivery', 'Collision damage waiver', '24/7 roadside assistance']
  },
  {
    id: 'car-suv',
    name: 'Suzuki Jimny 4x4 / Creta',
    category: 'Compact SUV 4WD',
    capacity: '5 Passengers • 3 Bags',
    islandAvailability: ['Mahé Island', 'Praslin Island'],
    pricePerDay: 75,
    transmission: 'Automatic 4x4',
    airCon: true,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    features: ['Strong on steep hills', 'High ground clearance', 'Free island pick-up', 'Zero-excess insurance available']
  },
  {
    id: 'car-luxury',
    name: 'BMW 4 Series Convertible / Open SUV',
    category: 'Luxury Open Top',
    capacity: '4 Passengers • 2 Bags',
    islandAvailability: ['Mahé Island'],
    pricePerDay: 140,
    transmission: 'Automatic',
    airCon: true,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80',
    features: ['Leather interior', 'Soft-top convertible', 'VIP concierge drop-off', 'Comprehensive coverage']
  }
];