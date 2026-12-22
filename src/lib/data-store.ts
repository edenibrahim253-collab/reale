export interface Property {
  id: string
  title: string
  titleAm?: string
  description: string
  descriptionAm?: string
  purpose: "sale" | "rent" | "off-plan"
  propertyType: "apartment" | "villa" | "condominium" | "commercial" | "land"
  priceEtb: number
  priceUsd: number
  rentFrequency?: "month" | "year"
  location: {
    city: string
    subcity: string // e.g. Bole, Kazanchis, CMC, Sarbet, Piassa, Old Airport
    neighborhood: string
    address: string
    lat: number
    lng: number
  }
  specs: {
    bedrooms: number
    bathrooms: number
    areaSqM: number
    parkingSpaces: number
    yearBuilt: number
    floor?: number
  }
  amenities: string[]
  images: string[]
  cartaVerified: boolean
  cartaId?: string
  status: "published" | "pending_review" | "sold" | "rented" | "rejected"
  featured: boolean
  createdBy?: string
  agent: {
    id: string
    name: string
    phone: string
    whatsapp: string
    avatar: string
    agency: string
    verified: boolean
    licenseNo: string
  }
  ownerId?: string
  createdAt: string
  viewsCount: number
}

export interface ProjectUnit {
  id: string
  block: string
  type: string
  areaSqM: number
  priceEtb: number
  status: "available" | "reserved" | "sold"
}

export interface DeveloperProject {
  id: string
  developerUserId?: string
  units?: ProjectUnit[]
  name: string
  developerName: string
  developerLogo: string
  subcity: string
  neighborhood: string
  lat: number
  lng: number
  completionPercentage: number
  handoverDate: string // e.g. "Meskerem 2018 (Sept 2025)"
  totalUnits: number
  availableUnits: number
  startingPriceEtb: number
  startingPriceUsd: number
  images: string[]
  blocks: {
    name: string
    floors: number
    unitTypes: string
    status: string
  }[]
  installmentPlan: {
    milestone: string
    percentage: number
    dueDescription: string
  }[]
  virtualTourAvailable: boolean
  description: string
}

export interface Agent {
  id: string
  name: string
  phone: string
  email: string
  avatar: string
  role: "Senior Agent" | "Lead Broker" | "Commercial Specialist" | "Off-Plan Consultant"
  agency: string
  licenseNo: string
  experienceYears: number
  rating: number
  reviewCount: number
  activeListingsCount: number
  subcities: string[]
  status: "available" | "busy" | "offline"
  lat: number
  lng: number
}

export interface Inquiry {
  id: string
  propertyId: string
  projectId?: string
  userId?: string
  propertyTitle: string
  userName: string
  userPhone: string
  userEmail: string
  message: string
  status: "new" | "contacted" | "appointment_scheduled" | "closed"
  createdAt: string
  agentId: string
}

export interface Appointment {
  id: string
  propertyId: string
  userId?: string
  propertyTitle: string
  userName: string
  userPhone: string
  userEmail: string
  date: string
  timeSlot: string
  type: "in-person" | "virtual-tour"
  status: "confirmed" | "pending" | "completed" | "cancelled"
  agentId: string
  createdAt: string
}

export interface KycSubmission {
  id: string
  userId: string
  userName: string
  userRole: "buyer" | "owner" | "agent" | "developer"
  idType: "national_id" | "passport" | "resident_id"
  idNumber: string
  documentUrl: string
  status: "verified" | "pending" | "rejected"
  submittedAt: string
  reviewedAt?: string
  notes?: string
}

// Initial robust seed data with realistic Addis Ababa and Ethiopian listings
export const initialProperties: Property[] = [
  {
    id: "prop-1",
    title: "Luxury Modern Villa with Garden & Generator",
    titleAm: "የቅንጦት ዘመናዊ ቪላ ከአትክልት እና ከጄኔሬተር ጋር",
    description: "Architect-designed 5-bedroom luxury residence in prime Bole Atlas. Features 3-phase power, 10,000L underground water tank, high-capacity standby generator, servant quarters, and Italian fitted kitchen.",
    descriptionAm: "በቦሌ አትላስ ውስጥ 5 መኝታ ቤት ያለው ውብ ቪላ። 3-ፌዝ ኤሌክትሪክ፣ 10ሺ ሊትር የውሃ ታንክ፣ አስተማማኝ ጀነሬተር እና ዘመናዊ የጣሊያን ማብሰያ ቤት ያለው።",
    purpose: "sale",
    propertyType: "villa",
    priceEtb: 48000000,
    priceUsd: 385000,
    location: {
      city: "Addis Ababa",
      subcity: "Bole",
      neighborhood: "Bole Atlas / Medhanialem",
      address: "Near Edna Mall, Atlas Road",
      lat: 8.9954,
      lng: 38.7892,
    },
    specs: {
      bedrooms: 5,
      bathrooms: 5,
      areaSqM: 450,
      parkingSpaces: 4,
      yearBuilt: 2023,
      floor: 2,
    },
    amenities: [
      "Standby Generator",
      "10,000L Water Reservoir (Roto)",
      "3-Phase Power",
      "24/7 Security Guard Post",
      "Maid's Quarters (G+1 Service)",
      "Modern CCTV System",
      "High-speed Fiber Internet",
      "Lush Landscaped Garden",
    ],
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "CARTA-AA-BOLE-2023-8891",
    status: "published",
    featured: true,
    agent: {
      id: "agent-1",
      name: "Dawit Haile",
      phone: "+251911223344",
      whatsapp: "251911223344",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      agency: "EthioReal Estate Premier",
      verified: true,
      licenseNo: "MOTI-ET-2022-0941",
    },
    createdAt: "2024-11-12",
    viewsCount: 1420,
  },
  {
    id: "prop-2",
    title: "Executive 3-Bedroom High-Floor Apartment",
    titleAm: "ዘመናዊ ባለ 3 መኝታ አፓርትመንት በካዛንቺስ",
    description: "Spectacular panoramic view of downtown Addis Ababa and ECA Headquarters. Double elevator access, smart home lighting, gym, underground parking, and biometric entry.",
    descriptionAm: "በካዛንቺስ ከተማ ማእከል ውስጥ የሚገኝ ድንቅ ባለ 3 መኝታ አፓርትመንት። ሊፍት፣ ጂም፣ ዘመናዊ ፓርኪንግ እና የተሟላ ደህንነት ያለው።",
    purpose: "rent",
    propertyType: "apartment",
    priceEtb: 140000,
    priceUsd: 1100,
    rentFrequency: "month",
    location: {
      city: "Addis Ababa",
      subcity: "Kirkos",
      neighborhood: "Kazanchis",
      address: "Near UNECA & Intercontinental Hotel",
      lat: 9.0152,
      lng: 38.7667,
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      areaSqM: 175,
      parkingSpaces: 2,
      yearBuilt: 2022,
      floor: 9,
    },
    amenities: [
      "Dual High-speed Elevators",
      "Backup Generator",
      "Underground Parking",
      "Fitness Center / Gym",
      "Balcony with City Skyline View",
      "Intercom & Biometric Entry",
      "Water Tank System",
    ],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "CARTA-AA-KIRKOS-2022-4421",
    status: "published",
    featured: true,
    agent: {
      id: "agent-2",
      name: "Bethlehem Tadesse",
      phone: "+251922334455",
      whatsapp: "251922334455",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      agency: "Addis Luxury Homes",
      verified: true,
      licenseNo: "MOTI-ET-2023-1102",
    },
    createdAt: "2024-11-20",
    viewsCount: 980,
  },
  {
    id: "prop-3",
    title: "CMC G+2 Contemporary Family Villa",
    titleAm: "በሲኤምሲ ውብ ጂ+2 የቤተሰብ ቪላ",
    description: "Spacious compound located in the serene residential pocket of CMC near Tsehay Real Estate. Features 4 ensuite bedrooms, family lounge, modern kitchen with pantry, and large terrace.",
    descriptionAm: "በሲኤምሲ ጸጥታ በሰፈነበት አካባቢ የተሰራ ጂ+2 ቪላ። 4 መኝታ ቤቶች፣ ሰፊ ሳሎን፣ ዘመናዊ ማብሰያ ቤት እና ሰፊ ግቢ ያለው።",
    purpose: "sale",
    propertyType: "villa",
    priceEtb: 36000000,
    priceUsd: 290000,
    location: {
      city: "Addis Ababa",
      subcity: "Yeka",
      neighborhood: "CMC / Tsehay Real Estate",
      address: "CMC Michael, Tsehay Ring Road",
      lat: 9.0234,
      lng: 38.8251,
    },
    specs: {
      bedrooms: 4,
      bathrooms: 4,
      areaSqM: 320,
      parkingSpaces: 3,
      yearBuilt: 2021,
      floor: 3,
    },
    amenities: [
      "Automatic Gate",
      "5,000L Overhead Water Tank",
      "Solar Water Heating System",
      "Dedicated Guard Room",
      "Terrace with Mountain View",
      "Paved Compound",
    ],
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "CARTA-AA-YEKA-2021-3910",
    status: "published",
    featured: false,
    agent: {
      id: "agent-1",
      name: "Dawit Haile",
      phone: "+251911223344",
      whatsapp: "251911223344",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      agency: "EthioReal Estate Premier",
      verified: true,
      licenseNo: "MOTI-ET-2022-0941",
    },
    createdAt: "2024-12-01",
    viewsCount: 750,
  },
  {
    id: "prop-4",
    title: "Prime Commercial Showroom & Office Space",
    titleAm: "ለቢሮ እና ለንግድ የሚሆን ዋና ቦታ በቦሌ",
    description: "Direct frontage on Bole Medhanialem Road with immense foot traffic. Ideal for bank branch, international embassy office, NGO headquarters, or corporate showroom.",
    descriptionAm: "በቦሌ መድኃኔዓለም ዋና መንገድ ዳር የሚገኝ ለቢሮ እና ለንግድ የሚሆን ሰፊ ቦታ። ለባንክ፣ ለድርጅት ወይም ለንግድ ማሳያ ተስማሚ።",
    purpose: "rent",
    propertyType: "commercial",
    priceEtb: 380000,
    priceUsd: 3000,
    rentFrequency: "month",
    location: {
      city: "Addis Ababa",
      subcity: "Bole",
      neighborhood: "Bole Medhanialem",
      address: "Airport Express Avenue",
      lat: 8.9912,
      lng: 38.7845,
    },
    specs: {
      bedrooms: 0,
      bathrooms: 4,
      areaSqM: 420,
      parkingSpaces: 10,
      yearBuilt: 2020,
      floor: 1,
    },
    amenities: [
      "Dedicated Heavy-duty Generator",
      "Front Parking Lot for 10 Vehicles",
      "3-Phase Industrial Power",
      "Central HVAC & Air Conditioning",
      "Fire Sprinklers & Smoke Detectors",
      "Fiber Internet Backbone",
    ],
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "CARTA-AA-BOLE-2020-1940",
    status: "published",
    featured: true,
    agent: {
      id: "agent-3",
      name: "Solomon Getachew",
      phone: "+251933445566",
      whatsapp: "251933445566",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      agency: "Capital Realty Partners",
      verified: true,
      licenseNo: "MOTI-ET-2020-0082",
    },
    createdAt: "2024-11-28",
    viewsCount: 1610,
  },
  {
    id: "prop-5",
    title: "Off-Plan Luxury 2-Bedroom in Bole Heights",
    titleAm: "በቦሌ ሀይትስ በግንባታ ላይ ያለ ባለ 2 መኝታ አፓርትመንት",
    description: "Pre-construction unit by Noah Real Estate. 20% down payment with flexible installment over 24 months. Expected handover in late 2025. Includes European kitchen package.",
    descriptionAm: "በኖህ ሪል እስቴት የተጀመረ ባለ 2 መኝታ አፓርትመንት። 20% ቅድመ ክፍያ፣ በቀሪው 24 ወራት የሚከፈል።",
    purpose: "off-plan",
    propertyType: "apartment",
    priceEtb: 16500000,
    priceUsd: 132000,
    location: {
      city: "Addis Ababa",
      subcity: "Bole",
      neighborhood: "Bole Rwanda / Japan Embassy Area",
      address: "Rwanda Street, near Japan Embassy",
      lat: 8.9890,
      lng: 38.7750,
    },
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      areaSqM: 118,
      parkingSpaces: 1,
      yearBuilt: 2025,
      floor: 5,
    },
    amenities: [
      "24/7 Security & CCTV",
      "High-speed Otis Elevators",
      "Backup Power & Borehole Water",
      "Children's Play Zone",
      "Rooftop Terrace & BBQ Area",
      "Installment Payment Scheme",
    ],
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "DEV-APPROVAL-NOAH-2024-001",
    status: "published",
    featured: true,
    agent: {
      id: "agent-2",
      name: "Bethlehem Tadesse",
      phone: "+251922334455",
      whatsapp: "251922334455",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      agency: "Addis Luxury Homes",
      verified: true,
      licenseNo: "MOTI-ET-2023-1102",
    },
    createdAt: "2024-12-05",
    viewsCount: 2150,
  },
  {
    id: "prop-6",
    title: "Charming 4-Bedroom House in Old Airport",
    titleAm: "በአሮጌ አውሮፕላን ማረፊያ ውብ ባለ 4 መኝታ ቤት",
    description: "Surrounded by diplomatic residences, International Community School (ICS), and golf club. Lush mature trees, wooden parquet floors, detached guest wing, and serene garden.",
    descriptionAm: "በአሮጌ አውሮፕላን ማረፊያ አይሲኤስ ት/ቤት አካባቢ የሚገኝ ውብ ቤት። 4 መኝታ ቤቶች፣ የእንግዳ ማረፊያ እና ውብ አትክልት ያለው።",
    purpose: "rent",
    propertyType: "villa",
    priceEtb: 220000,
    priceUsd: 1750,
    rentFrequency: "month",
    location: {
      city: "Addis Ababa",
      subcity: "Nifas Silk-Lafto",
      neighborhood: "Old Airport / ICS Area",
      address: "Near ICS, South Africa Street",
      lat: 8.9780,
      lng: 38.7360,
    },
    specs: {
      bedrooms: 4,
      bathrooms: 3,
      areaSqM: 380,
      parkingSpaces: 4,
      yearBuilt: 2018,
      floor: 1,
    },
    amenities: [
      "Lush Private Garden",
      "Backup Generator",
      "Detached Guest Cottage",
      "Perimeter Electric Fence",
      "Fireplace in Living Room",
      "Large Storage / Laundry Room",
    ],
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: true,
    cartaId: "CARTA-AA-NSL-2018-0912",
    status: "published",
    featured: false,
    agent: {
      id: "agent-1",
      name: "Dawit Haile",
      phone: "+251911223344",
      whatsapp: "251911223344",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      agency: "EthioReal Estate Premier",
      verified: true,
      licenseNo: "MOTI-ET-2022-0941",
    },
    createdAt: "2024-11-25",
    viewsCount: 1140,
  },
]

export const initialProjects: DeveloperProject[] = [
  {
    id: "proj-1",
    name: "Noah Bole Heights Residences",
    developerName: "Noah Real Estate PLC",
    developerLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=100&q=80",
    subcity: "Bole",
    neighborhood: "Bole Rwanda",
    lat: 8.9890,
    lng: 38.7750,
    completionPercentage: 72,
    handoverDate: "Meskerem 2018 (Sept 2025)",
    totalUnits: 180,
    availableUnits: 34,
    startingPriceEtb: 14500000,
    startingPriceUsd: 115000,
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    ],
    blocks: [
      { name: "Block A - East Wing", floors: 14, unitTypes: "2-Bed, 3-Bed", status: "Finishing Works" },
      { name: "Block B - West Wing", floors: 16, unitTypes: "1-Bed, 2-Bed, Penthouse", status: "Structure Complete" },
    ],
    installmentPlan: [
      { milestone: "Booking & Signing", percentage: 20, dueDescription: "Upon contract signing" },
      { milestone: "Foundation Completed", percentage: 20, dueDescription: "Verified by engineer report" },
      { milestone: "Structure / Roofing", percentage: 25, dueDescription: "Concrete skeleton done" },
      { milestone: "Finishing & Electrical", percentage: 25, dueDescription: "Interior tiles & fixtures" },
      { milestone: "Key Handover & Title", percentage: 10, dueDescription: "Final Carta handover" },
    ],
    virtualTourAvailable: true,
    description: "Modern high-rise residential complex located right behind the Japan Embassy in Bole. Built to international engineering standards with dual elevators, standby generator, and private gym.",
  },
  {
    id: "proj-2",
    name: "Ayat Grand Oasis Living",
    developerName: "Ayat Real Estate SC",
    developerLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=100&q=80",
    subcity: "Yeka",
    neighborhood: "Ayat Zone 2",
    lat: 9.0350,
    lng: 38.8520,
    completionPercentage: 88,
    handoverDate: "Sene 2017 (June 2025)",
    totalUnits: 320,
    availableUnits: 18,
    startingPriceEtb: 9800000,
    startingPriceUsd: 78000,
    images: [
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    ],
    blocks: [
      { name: "Cluster 1 - G+8", floors: 8, unitTypes: "2-Bed, 3-Bed", status: "Internal Finishing" },
      { name: "Cluster 2 - G+10", floors: 10, unitTypes: "1-Bed, 2-Bed", status: "Painting & Fixtures" },
    ],
    installmentPlan: [
      { milestone: "Initial Deposit", percentage: 15, dueDescription: "Upon reservation" },
      { milestone: "Blockwork Done", percentage: 35, dueDescription: "Within 6 months" },
      { milestone: "Plastering & Glazing", percentage: 30, dueDescription: "Within 12 months" },
      { milestone: "Site Handover", percentage: 20, dueDescription: "Upon keys delivery" },
    ],
    virtualTourAvailable: true,
    description: "Master-planned residential community with dedicated commercial plaza, supermarket, green park, and children daycare center along Ayat Light Rail route.",
  },
]

export const initialAgents: Agent[] = [
  {
    id: "agent-1",
    name: "Dawit Haile",
    phone: "+251911223344",
    email: "dawit@ethiorealestate.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    role: "Senior Agent",
    agency: "EthioReal Estate Premier",
    licenseNo: "MOTI-ET-2022-0941",
    experienceYears: 8,
    rating: 4.9,
    reviewCount: 46,
    activeListingsCount: 12,
    subcities: ["Bole", "Yeka", "Kirkos"],
    status: "available",
    lat: 8.9950,
    lng: 38.7890,
  },
  {
    id: "agent-2",
    name: "Bethlehem Tadesse",
    phone: "+251922334455",
    email: "bethlehem@addisluxury.et",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    role: "Lead Broker",
    agency: "Addis Luxury Homes",
    licenseNo: "MOTI-ET-2023-1102",
    experienceYears: 6,
    rating: 4.8,
    reviewCount: 39,
    activeListingsCount: 9,
    subcities: ["Kirkos", "Bole", "Lideta"],
    status: "available",
    lat: 9.0150,
    lng: 38.7660,
  },
  {
    id: "agent-3",
    name: "Solomon Getachew",
    phone: "+251933445566",
    email: "solomon@capitalrealty.et",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    role: "Commercial Specialist",
    agency: "Capital Realty Partners",
    licenseNo: "MOTI-ET-2020-0082",
    experienceYears: 11,
    rating: 4.9,
    reviewCount: 62,
    activeListingsCount: 15,
    subcities: ["Bole", "Arada", "Kirkos"],
    status: "available",
    lat: 8.9910,
    lng: 38.7840,
  },
]

export const initialInquiries: Inquiry[] = [
  {
    id: "inq-1",
    propertyId: "prop-1",
    propertyTitle: "Luxury Modern Villa with Garden & Generator",
    userName: "Yohannes Bekele",
    userPhone: "+251911456789",
    userEmail: "yohannes.b@gmail.com",
    message: "Greetings, is this villa still available for private tour? Does it have full Carta title documentation ready for transfer?",
    status: "contacted",
    createdAt: "2024-12-18",
    agentId: "agent-1",
  },
  {
    id: "inq-2",
    propertyId: "prop-2",
    propertyTitle: "Executive 3-Bedroom High-Floor Apartment",
    userName: "Hellen Clark",
    userPhone: "+251944112233",
    userEmail: "h.clark@uneca.org",
    message: "I am arriving for an ECA assignment in January. Would like to inspect this apartment for a 2-year lease.",
    status: "appointment_scheduled",
    createdAt: "2024-12-19",
    agentId: "agent-2",
  },
]

export const initialAppointments: Appointment[] = [
  {
    id: "apt-1",
    propertyId: "prop-1",
    propertyTitle: "Luxury Modern Villa with Garden & Generator",
    userName: "Yohannes Bekele",
    userPhone: "+251911456789",
    userEmail: "yohannes.b@gmail.com",
    date: "2024-12-24",
    timeSlot: "10:30 AM",
    type: "in-person",
    status: "confirmed",
    agentId: "agent-1",
    createdAt: "2024-12-19",
  },
  {
    id: "apt-2",
    propertyId: "prop-5",
    propertyTitle: "Off-Plan Luxury 2-Bedroom in Bole Heights",
    userName: "Abebe Kassahun",
    userPhone: "+251920123456",
    userEmail: "abebe.k@yahoo.com",
    date: "2024-12-26",
    timeSlot: "02:00 PM",
    type: "virtual-tour",
    status: "pending",
    agentId: "agent-2",
    createdAt: "2024-12-20",
  },
]

// Average price per sq meter benchmark data for valuation estimator (Addis Ababa subcities)
export const subcityValuationBenchmarks: Record<string, { avgSalePerSqM: number; avgRentPerSqM: number }> = {
  Bole: { avgSalePerSqM: 125000, avgRentPerSqM: 950 },
  Kirkos: { avgSalePerSqM: 110000, avgRentPerSqM: 850 },
  Yeka: { avgSalePerSqM: 92000, avgRentPerSqM: 650 },
  "Nifas Silk-Lafto": { avgSalePerSqM: 88000, avgRentPerSqM: 600 },
  Arada: { avgSalePerSqM: 95000, avgRentPerSqM: 700 },
  Lideta: { avgSalePerSqM: 85000, avgRentPerSqM: 580 },
  Gullele: { avgSalePerSqM: 75000, avgRentPerSqM: 520 },
  Kolfe: { avgSalePerSqM: 68000, avgRentPerSqM: 450 },
  Akaki: { avgSalePerSqM: 55000, avgRentPerSqM: 380 },
}
