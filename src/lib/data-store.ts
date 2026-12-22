export interface PropertyLocation {
  city: string
  subcity: string
  neighborhood: string
  address?: string
}

export interface PropertyAgent {
  id: string
  name: string
  agency: string
  phone: string
  email: string
}

export interface Property {
  id: string
  title: string
  description: string
  purpose: "sale" | "rent"
  propertyType: "house" | "apartment" | "condo" | "land" | "commercial" | "villa"
  status: "published" | "pending_review" | "sold" | "rented" | "rejected"
  priceEtb: number
  priceUsd?: number
  location: PropertyLocation
  bedrooms: number
  bathrooms: number
  areaSqm: number
  yearBuilt?: number
  images: string[]
  amenities: string[]
  featured: boolean
  cartaVerified: boolean
  cartaId?: string
  viewsCount: number
  createdAt: string
  updatedAt: string
  ownerId: string
  agent: PropertyAgent
}

export interface Inquiry {
  id: string
  propertyId: string
  propertyTitle: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  message: string
  status: "new" | "contacted" | "appointment_scheduled" | "closed"
  createdAt: string
}

export interface Appointment {
  id: string
  propertyId: string
  propertyTitle: string
  userId: string
  userName: string
  userEmail: string
  userPhone: string
  date: string
  timeSlot: string
  type: "in-person" | "virtual-tour"
  status: "pending" | "confirmed" | "completed" | "cancelled"
  createdAt: string
}

export interface KycSubmission {
  id: string
  userId: string
  userName: string
  userRole: string
  idType: "national_id" | "passport" | "resident_id"
  idNumber: string
  documentUrl: string
  status: "pending" | "verified" | "rejected"
  submittedAt: string
  reviewedAt?: string
  notes?: string
}

export interface DeveloperProject {
  id: string
  developerUserId: string
  name: string
  description: string
  location: PropertyLocation
  totalUnits: number
  unitsSold: number
  unitsAvailable: number
  priceFromEtb: number
  completionDate: string
  status: "pre-construction" | "under-construction" | "completed"
  images: string[]
  createdAt: string
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: "buyer" | "owner" | "agent" | "developer" | "admin"
  isVerified: boolean
  kycStatus: "none" | "pending" | "verified" | "rejected"
  agency?: string
  createdAt: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  kind: "inquiry" | "appointment" | "kyc" | "system"
  read: boolean
  createdAt: string
}

export interface AuditLog {
  id: string
  actorId: string
  actorName: string
  action: string
  target: string
  createdAt: string
}