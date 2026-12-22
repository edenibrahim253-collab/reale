import fs from "fs"
import path from "path"
import crypto from "crypto"
import {
  initialProperties,
  initialProjects,
  initialAgents,
  initialInquiries,
  initialAppointments,
  type Property,
  type DeveloperProject,
  type Agent,
  type Inquiry,
  type Appointment,
  type KycSubmission,
} from "@/lib/data-store"

export type Role = "buyer" | "owner" | "agent" | "developer" | "admin"

export interface StoredUser {
  id: string
  name: string
  email: string
  phone: string
  role: Role
  passwordHash: string
  isVerified: boolean
  createdAt: string
  agency?: string
  licenseNo?: string
  cartaId?: string
  kycStatus: "none" | "pending" | "verified" | "rejected"
  mfaEnabled: boolean
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  kind: "inquiry" | "appointment" | "moderation" | "kyc" | "system"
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

export interface Session {
  token: string
  userId: string
  createdAt: string
}

export interface DB {
  users: StoredUser[]
  sessions: Session[]
  properties: Property[]
  projects: DeveloperProject[]
  agents: Agent[]
  inquiries: Inquiry[]
  appointments: Appointment[]
  kyc: KycSubmission[]
  notifications: Notification[]
  auditLogs: AuditLog[]
  favorites: Record<string, string[]>
}

export type PublicUser = Omit<StoredUser, "passwordHash">

const DATA_DIR = path.join(process.cwd(), ".data")
const DB_FILE = path.join(DATA_DIR, "ethioestate.json")

/* ------------------------------- passwords -------------------------------- */

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex")
  const hash = crypto.scryptSync(password, salt, 64).toString("hex")
  return `${salt}:${hash}`
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(":")
  if (!salt || !hash) return false
  const candidate = crypto.scryptSync(password, salt, 64)
  const expected = Buffer.from(hash, "hex")
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected)
}

/* --------------------------------- ids ------------------------------------ */

export function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
}

/* --------------------------------- dates ---------------------------------- */

function dateOnly(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86400000).toISOString()
}

function daysFromNow(n: number): Date {
  return new Date(Date.now() + n * 86400000)
}

/* ---------------------------------- seed ---------------------------------- */

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function createSeed(): DB {
  const now = new Date().toISOString()

  const users: StoredUser[] = [
    {
      id: "usr-admin",
      name: "EthioEstate Admin",
      email: "admin@ethioestate.com",
      phone: "+251911999888",
      role: "admin",
      passwordHash: hashPassword("Admin@1234"),
      isVerified: true,
      createdAt: daysAgo(180),
      kycStatus: "verified",
      mfaEnabled: true,
    },
    {
      id: "usr-owner",
      name: "Almaz Kebede",
      email: "owner@ethioestate.com",
      phone: "+251911887766",
      role: "owner",
      passwordHash: hashPassword("Owner@1234"),
      isVerified: true,
      createdAt: daysAgo(90),
      cartaId: "CARTA-AA-BOLE-2023-8891",
      kycStatus: "verified",
      mfaEnabled: false,
    },
    {
      id: "agent-1",
      name: "Dawit Haile",
      email: "dawit@ethiorealestate.com",
      phone: "+251911223344",
      role: "agent",
      passwordHash: hashPassword("Agent@1234"),
      isVerified: true,
      createdAt: daysAgo(120),
      agency: "EthioReal Estate Premier",
      licenseNo: "MOTI-ET-2022-0941",
      kycStatus: "verified",
      mfaEnabled: false,
    },
    {
      id: "agent-2",
      name: "Bethlehem Tadesse",
      email: "bethlehem@addisluxury.et",
      phone: "+251922334455",
      role: "agent",
      passwordHash: hashPassword("Agent@1234"),
      isVerified: true,
      createdAt: daysAgo(110),
      agency: "Addis Luxury Homes",
      licenseNo: "MOTI-ET-2023-1102",
      kycStatus: "verified",
      mfaEnabled: false,
    },
    {
      id: "agent-3",
      name: "Solomon Getachew",
      email: "solomon@capitalrealty.et",
      phone: "+251933445566",
      role: "agent",
      passwordHash: hashPassword("Agent@1234"),
      isVerified: false,
      createdAt: daysAgo(100),
      agency: "Capital Realty Partners",
      licenseNo: "MOTI-ET-2020-0082",
      kycStatus: "pending",
      mfaEnabled: false,
    },
    {
      id: "usr-buyer",
      name: "Yohannes Bekele",
      email: "buyer@ethioestate.com",
      phone: "+251911456789",
      role: "buyer",
      passwordHash: hashPassword("Buyer@1234"),
      isVerified: false,
      createdAt: daysAgo(30),
      kycStatus: "none",
      mfaEnabled: false,
    },
    {
      id: "usr-dev",
      name: "Noah Real Estate",
      email: "developer@noahrealestate.et",
      phone: "+251911002233",
      role: "developer",
      passwordHash: hashPassword("Dev@1234"),
      isVerified: true,
      createdAt: daysAgo(60),
      agency: "Noah Real Estate PLC",
      licenseNo: "DEV-ET-2019-0044",
      kycStatus: "verified",
      mfaEnabled: false,
    },
  ]

  /* properties: attach ownership/creation metadata + relative dates */
  const propertyMeta: Record<string, { ownerId: string; createdBy: string; age: number }> = {
    "prop-1": { ownerId: "usr-owner", createdBy: "agent-1", age: 3 },
    "prop-2": { ownerId: "usr-owner", createdBy: "agent-2", age: 5 },
    "prop-3": { ownerId: "usr-owner", createdBy: "agent-1", age: 8 },
    "prop-4": { ownerId: "usr-owner", createdBy: "agent-3", age: 11 },
    "prop-5": { ownerId: "usr-dev", createdBy: "usr-dev", age: 2 },
    "prop-6": { ownerId: "usr-owner", createdBy: "agent-1", age: 14 },
  }

  const seededProperties: Property[] = clone(initialProperties).map((p) => {
    const meta = propertyMeta[p.id] || { ownerId: "usr-owner", createdBy: p.agent.id, age: 7 }
    return {
      ...p,
      ownerId: meta.ownerId,
      createdBy: meta.createdBy,
      createdAt: daysAgo(meta.age),
    }
  })

  const pendingProperty: Property = {
    id: "prop-7",
    title: "Brand-New 2-Bedroom Apartment in Sarbet",
    titleAm: "በሳርቤት አዲስ የተሰራ ባለ 2 መኝታ አፓርትመንት",
    description:
      "Newly finished apartment on the 4th floor near Sarbet Abo Road. Features open-plan living, fitted kitchen, elevator, backup water tank and reserved parking.",
    descriptionAm:
      "በሳርቤት አቦ መንገድ አጠገብ በ4ኛ ፎቅ ያለ አዲስ አፓርትመንት። ሰፊ ሳሎን፣ ዘመናዊ ማብሰያ ቤት፣ ሊፍት፣ የውሃ ታንክ እና የመኪና ማቆሚያ ያለው።",
    purpose: "sale",
    propertyType: "apartment",
    priceEtb: 9800000,
    priceUsd: 79000,
    location: {
      city: "Addis Ababa",
      subcity: "Nifas Silk-Lafto",
      neighborhood: "Sarbet",
      address: "Sarbet Abo Road",
      lat: 8.9988,
      lng: 38.7503,
    },
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      areaSqM: 104,
      parkingSpaces: 1,
      yearBuilt: 2025,
      floor: 4,
    },
    amenities: ["Elevator", "Backup Water Tank", "Reserved Parking", "Balcony", "24/7 Security"],
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    ],
    cartaVerified: false,
    cartaId: "CARTA-AA-NSL-2025-7781",
    status: "pending_review",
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
    ownerId: "usr-owner",
    createdBy: "agent-1",
    createdAt: daysAgo(0),
    viewsCount: 0,
  }

  const properties: Property[] = [...seededProperties, pendingProperty]

  /* projects with unit-level inventory */
  const seededProjects: DeveloperProject[] = clone(initialProjects).map((p) => {
    if (p.id === "proj-1") {
      return {
        ...p,
        developerUserId: "usr-dev",
        units: [
          { id: "u-101", block: "Block A", type: "1-Bedroom", areaSqM: 76, priceEtb: 11500000, status: "available" },
          { id: "u-102", block: "Block A", type: "2-Bedroom", areaSqM: 118, priceEtb: 16500000, status: "available" },
          { id: "u-103", block: "Block A", type: "3-Bedroom", areaSqM: 164, priceEtb: 22500000, status: "reserved" },
          { id: "u-201", block: "Block B", type: "2-Bedroom", areaSqM: 122, priceEtb: 17200000, status: "sold" },
          { id: "u-202", block: "Block B", type: "3-Bedroom", areaSqM: 170, priceEtb: 23800000, status: "available" },
          { id: "u-203", block: "Block B", type: "Penthouse", areaSqM: 245, priceEtb: 36500000, status: "available" },
        ],
      }
    }
    return {
      ...p,
      units: [
        { id: "u-11", block: "Cluster 1", type: "2-Bedroom", areaSqM: 96, priceEtb: 9800000, status: "available" },
        { id: "u-12", block: "Cluster 1", type: "3-Bedroom", areaSqM: 138, priceEtb: 13400000, status: "available" },
        { id: "u-13", block: "Cluster 1", type: "3-Bedroom", areaSqM: 142, priceEtb: 13900000, status: "reserved" },
        { id: "u-21", block: "Cluster 2", type: "1-Bedroom", areaSqM: 62, priceEtb: 7400000, status: "sold" },
        { id: "u-22", block: "Cluster 2", type: "2-Bedroom", areaSqM: 99, priceEtb: 10200000, status: "available" },
        { id: "u-23", block: "Cluster 2", type: "2-Bedroom", areaSqM: 101, priceEtb: 10500000, status: "available" },
      ],
    }
  })

  const agents: Agent[] = clone(initialAgents)

  const inquiries: Inquiry[] = clone(initialInquiries).map((q, i) => ({
    ...q,
    userId: q.userName === "Yohannes Bekele" ? "usr-buyer" : undefined,
    createdAt: daysAgo(2 + i),
  }))

  const appointments: Appointment[] = clone(initialAppointments).map((a, i) => ({
    ...a,
    userId: a.userName === "Yohannes Bekele" ? "usr-buyer" : undefined,
    date: dateOnly(daysFromNow(2 + i * 3)),
    createdAt: daysAgo(1 + i),
  }))

  const kyc: KycSubmission[] = [
    {
      id: "kyc-1",
      userId: "usr-owner",
      userName: "Almaz Kebede",
      userRole: "owner",
      idType: "national_id",
      idNumber: "9968-1234-5678",
      documentUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
      status: "verified",
      submittedAt: daysAgo(28),
      reviewedAt: daysAgo(27),
      notes: "Verified against submitted Fayda ID.",
    },
    {
      id: "kyc-2",
      userId: "agent-3",
      userName: "Solomon Getachew",
      userRole: "agent",
      idType: "passport",
      idNumber: "EP1234567",
      documentUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
      status: "pending",
      submittedAt: daysAgo(1),
    },
  ]

  const notifications: Notification[] = [
    {
      id: "ntf-1",
      userId: "usr-owner",
      title: "Listing approved",
      message: "Luxury Modern Villa with Garden & Generator is live with a verified Carta badge.",
      kind: "moderation",
      read: false,
      createdAt: daysAgo(2),
    },
    {
      id: "ntf-2",
      userId: "agent-1",
      title: "New inquiry",
      message: "Yohannes Bekele asked about Luxury Modern Villa with Garden & Generator.",
      kind: "inquiry",
      read: false,
      createdAt: daysAgo(1),
    },
    {
      id: "ntf-3",
      userId: "usr-buyer",
      title: "Viewing confirmed",
      message: "Your viewing for Luxury Modern Villa with Garden & Generator is confirmed at 10:30 AM.",
      kind: "appointment",
      read: false,
      createdAt: daysAgo(1),
    },
    {
      id: "ntf-4",
      userId: "usr-dev",
      title: "New project lead",
      message: "Hellen Clark requested details about Noah Bole Heights Residences.",
      kind: "inquiry",
      read: true,
      createdAt: daysAgo(3),
    },
  ]

  const auditLogs: AuditLog[] = [
    {
      id: "aud-1",
      actorId: "system",
      actorName: "System",
      action: "database.seeded",
      target: "EthioEstate development store",
      createdAt: now,
    },
  ]

  return {
    users,
    sessions: [],
    properties,
    projects: seededProjects,
    agents,
    inquiries,
    appointments,
    kyc,
    notifications,
    auditLogs,
    favorites: { "usr-buyer": ["prop-1", "prop-2"] },
  }
}

/* ------------------------------- persistence ------------------------------ */

export function readDb(): DB {
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8")
    const parsed = JSON.parse(raw) as DB
    if (!parsed.users || !parsed.properties) throw new Error("Invalid store")
    return parsed
  } catch {
    const seeded = createSeed()
    writeDb(seeded)
    return seeded
  }
}

export function writeDb(db: DB): void {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8")
}

export function getDb(): DB {
  return readDb()
}

/* --------------------------------- auth ----------------------------------- */

export function publicUser(user: StoredUser): PublicUser {
  const { passwordHash: _passwordHash, ...rest } = user
  return rest
}

export function createSession(db: DB, userId: string): string {
  const token = crypto.randomBytes(32).toString("hex")
  db.sessions.push({ token, userId, createdAt: new Date().toISOString() })
  return token
}

export function getTokenFromRequest(req: Request): string {
  const header = req.headers.get("authorization") || ""
  if (header.toLowerCase().startsWith("bearer ")) return header.slice(7).trim()
  return ""
}

export function getAuthUser(req: Request, db: DB): StoredUser | null {
  const token = getTokenFromRequest(req)
  if (!token) return null
  const session = db.sessions.find((s) => s.token === token)
  if (!session) return null
  return db.users.find((u) => u.id === session.userId) || null
}

/* ------------------------------ side helpers ------------------------------ */

export function addNotification(
  db: DB,
  userId: string,
  title: string,
  message: string,
  kind: Notification["kind"]
): void {
  if (!db.users.some((u) => u.id === userId)) return
  db.notifications.unshift({
    id: newId("ntf"),
    userId,
    title,
    message,
    kind,
    read: false,
    createdAt: new Date().toISOString(),
  })
}

export function addAudit(db: DB, actor: StoredUser | null, action: string, target: string): void {
  db.auditLogs.unshift({
    id: newId("aud"),
    actorId: actor ? actor.id : "system",
    actorName: actor ? actor.name : "System",
    action,
    target,
    createdAt: new Date().toISOString(),
  })
}

export function agentFromUser(db: DB, user: StoredUser): Property["agent"] {
  const existing = db.agents.find((a) => a.id === user.id || a.email.toLowerCase() === user.email.toLowerCase())
  if (existing) {
    return {
      id: existing.id,
      name: existing.name,
      phone: existing.phone,
      whatsapp: existing.phone.replace(/[^0-9]/g, ""),
      avatar: existing.avatar,
      agency: existing.agency,
      verified: true,
      licenseNo: existing.licenseNo,
    }
  }
  return {
    id: user.id,
    name: user.name,
    phone: user.phone || "",
    whatsapp: (user.phone || "").replace(/[^0-9]/g, ""),
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    agency: user.agency || "Private owner",
    verified: user.isVerified,
    licenseNo: user.licenseNo || "",
  }
}
