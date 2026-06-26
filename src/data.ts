/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Coupon } from './types';

export const CATEGORIES = [
  'Ceiling Lights',
  'Chandeliers',
  'Wall Lights',
  'Pendant Lights',
  'LED Lights',
  'Smart Lights',
  'Office Lights',
  'Shop Lights',
  'Decorative Lights',
  'Outdoor Lights',
  'Garden Lights',
  'Industrial Lights',
];

export const PRODUCTS: Product[] = [
  {
    id: 'LP-101',
    name: 'Aurelia Cascading Crystal Chandelier',
    category: 'Chandeliers',
    price: 2499,
    discountPrice: 1999,
    rating: 4.9,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1543248939-ff40856f65d4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The Aurelia Chandelier is the epitome of grandeur and timeless elegance. Handcrafted with hundreds of premium precision-cut crystals, it catches light from every angle, creating a mesmerizing cascading aurora. Designed to be the centerpiece of premium dining halls, grand lobbies, and sophisticated living rooms.',
    specifications: {
      Material: 'K9 Precision Crystal & 24K Gold Plated Steel',
      Dimensions: 'Diameter 32 inches, Height 45 inches (Adjustable chain up to 60 inches)',
      'Light Source': '12 x E12 Max 40W (Filament LEDs included)',
      Voltage: '110V - 240V',
      Weight: '48 lbs',
      Dimmable: 'Yes, compatible with standard Triac dimmers'
    },
    stock: 8,
    isBestSeller: true,
    tags: ['luxury', 'crystal', 'gold', 'dining-room']
  },
  {
    id: 'LP-102',
    name: 'Helios Minimalist Brass Pendant',
    category: 'Pendant Lights',
    price: 450,
    discountPrice: 380,
    rating: 4.8,
    reviewsCount: 29,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A masterpiece of architectural simplicity. The Helios Pendant features a brushed solid brass dome with a polished interior that reflects a warm, rich amber glow. Its sculptural design anchors any kitchen island, breakfast bar, or minimalist workspace with balanced weight and sleek profiles.',
    specifications: {
      Material: 'Solid Brushed Brass & Fabric Covered Cord',
      Dimensions: 'Diameter 14 inches, Height 12 inches (Cord length 72 inches adjustable)',
      'Light Source': '1 x E26 Max 60W (Warm white bulb included)',
      Voltage: '110V - 220V',
      Weight: '6.4 lbs',
      Dimmable: 'Yes'
    },
    stock: 24,
    isBestSeller: true,
    isNewArrival: true,
    tags: ['brass', 'minimalist', 'pendant', 'kitchen']
  },
  {
    id: 'LP-103',
    name: 'Selene Orbit Flush Mount',
    category: 'Ceiling Lights',
    price: 320,
    rating: 4.7,
    reviewsCount: 18,
    image: 'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1558882224-cca166733360?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Embrace celestial design with the Selene Orbit. Delivering a clean diffuse halo, this flush mount is ideal for low-ceiling luxury spaces. Crafted with satin nickel housing and premium hand-blown frosted glass, it illuminates without glare.',
    specifications: {
      Material: 'Satin Nickel & Frosted Opal Glass',
      Dimensions: 'Diameter 18 inches, Height 4.5 inches',
      'Light Source': 'Integrated 24W Samsung LED (CRI > 90)',
      ColorTemperature: '3000K Warm White',
      LumenOutput: '2100 Lumens',
      Weight: '8.2 lbs',
      Dimmable: 'Yes (0-10V or Triac dimmer)'
    },
    stock: 15,
    tags: ['ceiling', 'frosted', 'flush-mount', 'modern']
  },
  {
    id: 'LP-104',
    name: 'Vesper Geometric Wall Sconce',
    category: 'Wall Lights',
    price: 240,
    discountPrice: 195,
    rating: 4.6,
    reviewsCount: 33,
    image: 'https://images.unsplash.com/photo-1606163351913-05ec103b415a?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1606163351913-05ec103b415a?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'The Vesper Sconce is a structural marvel that casts dynamic shadows upwards and downwards. Made of matte-black anodized aluminum with raw copper accents, it adds dramatic mood lighting to upscale entryways, bedside setups, or home theaters.',
    specifications: {
      Material: 'Anodized Aluminum & Natural Copper',
      Dimensions: 'Width 6 inches, Height 14 inches, Depth 3.5 inches (ADA Compliant)',
      'Light Source': 'Integrated High-Power Cree LED 12W',
      ColorTemperature: '2700K Soft Glow',
      Voltage: '110V - 240V',
      Weight: '3.1 lbs'
    },
    stock: 35,
    isNewArrival: true,
    tags: ['wall-sconce', 'matte-black', 'ambient', 'bedroom']
  },
  {
    id: 'LP-105',
    name: 'Lumira Intelligent Smart Chandelier',
    category: 'Smart Lights',
    price: 899,
    discountPrice: 799,
    rating: 4.9,
    reviewsCount: 15,
    image: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Experience light that bends to your mood, schedule, and music. Lumira integrates premium multi-color RGBCW LED emitters with Matter and Thread smart home standards. Controlled via voice, mobile app, or gestures, it transitions from a productive daylight hue to a serene sunset gold.',
    specifications: {
      Material: 'Polished Carbon Fiber & Diffusive Polycarbonate',
      Connectivity: 'Wi-Fi 2.4/5GHz, Bluetooth, Matter, Thread',
      Control: 'Apple Home, Google Home, Alexa, SmartThings, LumenApp',
      'Color Spectrum': '16 Million Colors + Tunable White (1800K - 6500K)',
      LumenOutput: '4800 Lumens (Dimmable 1%-100%)',
      Dimensions: 'Diameter 28 inches, Height adjustable'
    },
    stock: 12,
    isBestSeller: true,
    tags: ['smart', 'rgb', 'matter', 'voice-control']
  },
  {
    id: 'LP-106',
    name: 'Verdant Solar Garden Bollard',
    category: 'Garden Lights',
    price: 180,
    discountPrice: 145,
    rating: 4.5,
    reviewsCount: 51,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A beautiful accent to your landscape. The Verdant Bollard features ultra-efficient monocrystalline solar cells integrated into its top bezel, driving a high-performance warm LED for up to 12 hours on a single charge. Its weather-resistant solid teak wood frame blends organically with your foliage.',
    specifications: {
      Material: 'Sustainable Premium Grade Teak & Tempered Glass',
      'Waterproof Rating': 'IP67 Weatherproof',
      Battery: 'LifePO4 3.2V 3200mAh',
      'Solar Panel': '5V 2W Monocrystalline',
      Sensor: 'Automatic Dusk-to-Dawn photocell sensor',
      Dimensions: 'Height 24 inches, Width 4.5 inches'
    },
    stock: 50,
    tags: ['garden', 'solar', 'eco-friendly', 'outdoor']
  },
  {
    id: 'LP-107',
    name: 'Linearis Pro Office Luminaire',
    category: 'Office Lights',
    price: 580,
    rating: 4.8,
    reviewsCount: 12,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Say goodbye to screen glare and eye fatigue. The Linearis Pro utilizes micro-prismatic optics to distribute light evenly downwards (70%) and bounce indirect glow off the ceiling (30%). Fully compatible with workspace motion sensors and daylight harvesting dimmers.',
    specifications: {
      Material: 'Extruded Aircraft Grade Aluminium',
      Length: '48 inches (Extendable continuous runs available)',
      UGR: '< 16 (Ultra-low glare index)',
      'Light Source': 'Osram Duris LED Grid',
      CRI: '95 Ra (Ideal for designers and color accuracy)',
      Wattage: '36W'
    },
    stock: 40,
    tags: ['office', 'linear', 'professional', 'low-glare']
  },
  {
    id: 'LP-108',
    name: 'Spectra Retail Track Spotlight',
    category: 'Shop Lights',
    price: 150,
    discountPrice: 125,
    rating: 4.7,
    reviewsCount: 20,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Transform your retail store or showroom into a theatrical canvas. The Spectra features a highly concentrated beam reflector with a mechanical zoom ring, allowing you to narrow the spotlight to highlight specific items or broaden it for ambient displays.',
    specifications: {
      Material: 'Die-cast Aluminum Heat Sink',
      Adjustability: '360° Horizontal rotation, 90° Vertical tilt',
      'Beam Angle': 'Adjustable 15° to 50°',
      CRI: '98 Ra (Excellent rendering of fabric & skin tones)',
      Mounting: 'Standard 3-circuit global track system'
    },
    stock: 120,
    tags: ['retail', 'boutique', 'track-light', 'spotlight']
  },
  {
    id: 'LP-109',
    name: 'Nyx Architectural Outdoor Sconce',
    category: 'Outdoor Lights',
    price: 280,
    rating: 4.6,
    reviewsCount: 16,
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Designed to withstand salt mist, heavy rains, and desert sun. The Nyx features double-layered sand-blasted structural polymer panels with a seawater-resistant graphite bronze finish. It bathes external house facades in crisp geometric light beams.',
    specifications: {
      Material: 'Graphite Bronze Alloy & Marine Grade Polymer',
      Protection: 'IP65 Water & Dust Protected, IK08 Impact Rated',
      'Light Output': '1200 Lumens Warm White',
      Dimensions: '8 x 8 x 3 inches'
    },
    stock: 25,
    tags: ['exterior', 'sconce', 'bronze', 'weatherproof']
  },
  {
    id: 'LP-110',
    name: 'Vulcan Steel Cage Pendant',
    category: 'Industrial Lights',
    price: 190,
    discountPrice: 155,
    rating: 4.4,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'Industrial grit meets contemporary dining luxury. Inspired by the heavy machinery warehouses of the 1930s, the Vulcan features a raw black iron wire cage enclosing a handmade Edison filament bulb. Hang it in rustic kitchens, pubs, or industrial lofts.',
    specifications: {
      Material: 'Industrial Carbon Steel & Black Oxide Finish',
      'Light Bulb': 'Includes 1 x T30 Antique Amber Glass Filament Bulb',
      Dimensions: 'Cage Diameter 8 inches, Cage Height 16 inches',
      'Hanging Cord': 'Reinforced wire mesh cord (90 inches adjustable)'
    },
    stock: 30,
    tags: ['industrial', 'carbon-steel', 'filament-bulb', 'rustic']
  },
  {
    id: 'LP-111',
    name: 'Nova Artistic Filament Table Lamp',
    category: 'Decorative Lights',
    price: 140,
    rating: 4.9,
    reviewsCount: 65,
    image: 'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'An artistic ambient desk companion. The Nova features a heavy solid volcanic basalt stone base and a blown borosilicate outer globe that cradles a glowing multi-loop filament. It serves as both an eye-catching table sculpture and a soft bedtime dim light.',
    specifications: {
      Material: 'Honed Basalt Stone & Borosilicate Glass',
      Dimensions: 'Diameter 7 inches, Height 9 inches',
      Dimming: 'Stepless rotation dial on base',
      'Light Temperature': '2000K Ultra-warm candle glow'
    },
    stock: 45,
    isBestSeller: true,
    tags: ['table-lamp', 'artistic', 'basalt-stone', 'warm']
  },
  {
    id: 'LP-112',
    name: 'Cosmos Flexible LED Profile',
    category: 'LED Lights',
    price: 110,
    discountPrice: 85,
    rating: 4.8,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?auto=format&fit=crop&w=800&q=80'
    ],
    description: 'A dotless, continuous, and highly flexible neon LED strip that can be bent in any coordinate. Perfect for cove lighting, under-cabinet contours, architectural niches, or customized gaming setups. Delivering a fluid light stream without hot spots.',
    specifications: {
      Material: 'Architectural-grade Silicone Extrusion',
      Length: '16.4 feet (5 Meters) - Cuttable every 1.5 inches',
      LEDDensity: '320 LEDs per meter (COB seamless tech)',
      'Power Supply': 'DC 24V Premium Adapter included',
      Adhesive: 'Genuine 3M VHB Backing'
    },
    stock: 80,
    isNewArrival: true,
    tags: ['led-strip', 'cob-seamless', 'flexible', 'accent-lighting']
  }
];

export const COUPONS: Coupon[] = [
  { code: 'LUMEN10', discountType: 'percentage', value: 10, minPurchase: 100 },
  { code: 'GOLDENGlow', discountType: 'percentage', value: 15, minPurchase: 500 },
  { code: 'LUXESTART', discountType: 'fixed', value: 50, minPurchase: 300 },
  { code: 'LIFELIGHT', discountType: 'percentage', value: 20, minPurchase: 1000 },
];

export const FAQS = [
  {
    q: 'Do your lighting products support dimming out of the box?',
    a: 'Most of our premium ceiling, chandeliers, wall, and pendant lights are fully dimmable. Some integrate advanced Samsung or Cree LED drivers requiring ELV/Triac or 0-10V dimmers. Each product detail page explicitly states dimming compliance. Bulb-type fixtures can be dimmable by installing dimmable bulbs and switches.'
  },
  {
    q: 'What is the shipping protocol and insurance coverage?',
    a: 'LumenPetals covers all luxury lighting shipments with 100% white-glove transit insurance. If a delicate item like crystal or hand-blown glass arrives with even a minor scratch, we dispatch a replacement part or full unit within 24 hours of notification, completely free of charge.'
  },
  {
    q: 'Can these products be integrated into Smart Home hubs like Apple Homekit or Alexa?',
    a: 'Absolutely! Our "Smart Lights" series support the modern Matter protocol over Wi-Fi/Thread, syncing seamlessly with Apple Home, Google Assistant, Amazon Alexa, and Samsung SmartThings without requiring proprietary bridges.'
  },
  {
    q: 'Do you offer professional installation services?',
    a: 'Yes, LumenPetals maintains a certified network of electrical technicians in major cities. You can toggle "White Glove Installation" during checkout or contact our support desk after order confirmation to book a certified service specialist.'
  },
  {
    q: 'What is your warranty policy?',
    a: 'We stand by our craftsmanship. All indoor luxury fixtures come with a 5-year structural and electrical warranty. Outdoor and solar products carry a 3-year IP-rated weather-resistance warranty.'
  }
];

export const MOCK_REVIEWS = [
  { id: '1', userName: 'Eleanor Vance', rating: 5, comment: 'Breathtaking crystal quality. The Aurelia is the crown jewel of our dining room. Photos don’t do justice to the beautiful refraction!', date: 'June 10, 2026' },
  { id: '2', userName: 'Harrison Ford', rating: 4.8, comment: 'Solid heavy weight on the Helios pendant. The brass finishing has that authentic brushed texture that looks incredibly luxury.', date: 'May 24, 2026' },
  { id: '3', userName: 'Sophia Loren', rating: 5, comment: 'The smart Lumira chandelier syncs perfectly with my Apple TV and creates the ultimate movie night ambiance. Warm white levels are so eye-safe!', date: 'June 18, 2026' },
  { id: '4', userName: 'Julian Casablancas', rating: 4.5, comment: 'The solar garden bollards are beautiful teak wood. Excellent waterproofing - survived a massive storm last week perfectly!', date: 'June 02, 2026' }
];
