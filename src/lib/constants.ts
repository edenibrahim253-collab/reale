export const SUBCITIES = [
  "Bole",
  "Kirkos",
  "Yeka",
  "Nifas Silk-Lafto",
  "Arada",
  "Lideta",
  "Gullele",
  "Kolfe",
  "Akaki",
]

export const PROPERTY_TYPE_VALUES = ["apartment", "villa", "condominium", "commercial", "land"] as const

export const TYPE_LABEL_KEYS: Record<string, string> = {
  apartment: "typeApartment",
  villa: "typeVilla",
  condominium: "typeCondominium",
  commercial: "typeCommercial",
  land: "typeLand",
}

export const PURPOSE_LABEL_KEYS: Record<string, string> = {
  sale: "forSale",
  rent: "forRent",
  "off-plan": "offPlanBadge",
}

export const TIME_SLOTS = ["09:00 AM", "10:30 AM", "12:00 PM", "02:00 PM", "03:30 PM", "05:00 PM"]

export const STOCK_IMAGES: { url: string; label: string }[] = [
  {
    url: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    label: "Villa exterior",
  },
  {
    url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    label: "Modern house",
  },
  {
    url: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80",
    label: "Living room",
  },
  {
    url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    label: "Apartment building",
  },
  {
    url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    label: "Apartment interior",
  },
  {
    url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    label: "Family villa",
  },
  {
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    label: "Office showroom",
  },
  {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    label: "Residential towers",
  },
]

export const DEMO_ACCOUNTS: { role: string; label: string; name: string; email: string; password: string }[] = [
  { role: "admin", label: "Admin", name: "EthioEstate Admin", email: "admin@ethioestate.com", password: "Admin@1234" },
  { role: "owner", label: "Owner", name: "Almaz Kebede", email: "owner@ethioestate.com", password: "Owner@1234" },
  { role: "agent", label: "Agent", name: "Dawit Haile", email: "dawit@ethiorealestate.com", password: "Agent@1234" },
  { role: "buyer", label: "Buyer", name: "Yohannes Bekele", email: "buyer@ethioestate.com", password: "Buyer@1234" },
  { role: "developer", label: "Developer", name: "Noah Real Estate", email: "developer@noahrealestate.et", password: "Dev@1234" },
]

export const EXCHANGE_RATE_ETB_PER_USD = 125

export const ADDIS_CENTER: [number, number] = [9.005, 38.78]
