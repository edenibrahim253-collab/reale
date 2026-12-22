export const DEMO_ACCOUNTS = [
  {
    role: "buyer",
    label: "Buyer Demo",
    name: "Abebe Kebede",
    email: "buyer@demo.com",
    password: "demo123",
  },
  {
    role: "owner",
    label: "Owner Demo",
    name: "Meron Tadesse",
    email: "owner@demo.com",
    password: "demo123",
  },
  {
    role: "agent",
    label: "Agent Demo",
    name: "Samuel Tadesse",
    email: "agent@demo.com",
    password: "demo123",
  },
  {
    role: "developer",
    label: "Developer Demo",
    name: "Yohannes Bekele",
    email: "developer@demo.com",
    password: "demo123",
  },
  {
    role: "admin",
    label: "Admin Demo",
    name: "Admin User",
    email: "admin@demo.com",
    password: "demo123",
  },
] as const

export const ETHIOPIAN_CITIES = [
  "Addis Ababa",
  "Dire Dawa",
  "Mekelle",
  "Gondar",
  "Bahir Dar",
  "Hawassa",
  "Adama",
  "Jimma",
  "Jijiga",
  "Dessie",
] as const

export const SUBCITIES = {
  "Addis Ababa": [
    "Bole",
    "Kirkos",
    "Yeka",
    "Nifas Silk-Lafto",
    "Kolfe Keranio",
    "Gullele",
    "Lideta",
    "Arada",
    "Addis Ketema",
    "Akaky Kaliti",
  ],
} as const

export const NEIGHBORHOODS = {
  Bole: ["Bole Atlas", "Bole Medhanealem", "Bole Rwanda", "Bole Michael", "Bole 24"],
  Kirkos: ["Kazanchis", "Meskel Flower", "Sarbet", "Gofa", "Gotera"],
  Yeka: ["CMC", "Ayati", "Kotebe", "Gerji", "Summit"],
  "Nifas Silk-Lafto": ["Nifas Silk", "Lafto", "Akaki", "Kality", "Gelan"],
  "Kolfe Keranio": ["Kolfe", "Keranio", "Alem Bank", "Shiro Meda", "Ayer Tena"],
  Gullele: ["Gullele", "Entoto", "Shiro Meda", "Alem Gena", "Kechene"],
  Lideta: ["Lideta", "Mekanisa", "Wolsefer", "Gebriel", "Kera"],
  Arada: ["Arada", "Piazza", "Mercato", "Sidist Kilo", "Arat Kilo"],
  "Addis Ketema": ["Addis Ketema", "Mercato", "Tekle Haymanot", "Kera", "Gebriel"],
  "Akaky Kaliti": ["Akaky Kaliti", "Kality", "Gelan", "Kotebe", "Tulu Dimtu"],
} as const