import { z } from "zod"

export const propertyInputSchema = z.object({
  title: z.string().trim().min(5).max(140),
  titleAm: z.string().trim().max(200).optional(),
  description: z.string().trim().min(20).max(5000),
  descriptionAm: z.string().trim().max(6000).optional(),
  purpose: z.enum(["sale", "rent", "off-plan"]),
  propertyType: z.enum(["apartment", "villa", "condominium", "commercial", "land"]),
  priceEtb: z.number().positive(),
  priceUsd: z.number().positive(),
  rentFrequency: z.enum(["month", "year"]).optional(),
  location: z.object({
    city: z.string().trim().min(1),
    subcity: z.string().trim().min(1),
    neighborhood: z.string().trim().min(1),
    address: z.string().trim().min(1),
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  specs: z.object({
    bedrooms: z.number().int().min(0).max(30),
    bathrooms: z.number().int().min(0).max(30),
    areaSqM: z.number().min(5).max(100000),
    parkingSpaces: z.number().int().min(0).max(50),
    yearBuilt: z.number().int().min(1900).max(2100),
    floor: z.number().int().min(-5).max(200).optional(),
  }),
  amenities: z.array(z.string().trim().min(1)).max(40),
  images: z.array(z.string().trim().url()).min(1).max(12),
  cartaId: z.string().trim().max(80).optional(),
})

export const projectCreateSchema = z.object({
  name: z.string().trim().min(4).max(140),
  developerName: z.string().trim().min(2).max(140),
  subcity: z.string().trim().min(1).max(80),
  neighborhood: z.string().trim().min(1).max(120),
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional(),
  completionPercentage: z.number().min(0).max(100),
  handoverDate: z.string().trim().min(2).max(80),
  totalUnits: z.number().int().min(1).max(10000),
  availableUnits: z.number().int().min(0).max(10000),
  startingPriceEtb: z.number().positive(),
  startingPriceUsd: z.number().positive(),
  description: z.string().trim().min(20).max(4000),
  images: z.array(z.string().trim().url()).min(1).max(10),
  virtualTourAvailable: z.boolean().optional(),
})

export const projectPatchSchema = z.object({
  completionPercentage: z.number().min(0).max(100).optional(),
  availableUnits: z.number().int().min(0).max(10000).optional(),
  handoverDate: z.string().trim().min(2).max(80).optional(),
  description: z.string().trim().min(5).max(4000).optional(),
  blocks: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        floors: z.number().int().min(1),
        unitTypes: z.string().trim().min(1),
        status: z.string().trim().min(1),
      })
    )
    .optional(),
  installmentPlan: z
    .array(
      z.object({
        milestone: z.string().trim().min(1),
        percentage: z.number().min(0).max(100),
        dueDescription: z.string().trim().min(1),
      })
    )
    .optional(),
})

export const inquirySchema = z
  .object({
    propertyId: z.string().min(1).optional(),
    projectId: z.string().min(1).optional(),
    name: z.string().trim().min(2).max(80),
    email: z.string().trim().email(),
    phone: z.string().trim().min(5).max(30),
    message: z.string().trim().min(5).max(2000),
  })
  .refine((v) => Boolean(v.propertyId || v.projectId), {
    message: "propertyId or projectId is required",
  })

export const appointmentSchema = z.object({
  propertyId: z.string().min(1),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().min(5).max(30),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.string().trim().min(2).max(20),
  type: z.enum(["in-person", "virtual-tour"]),
})

export const valuationSchema = z.object({
  subcity: z.string().trim().min(1),
  propertyType: z.enum(["apartment", "villa", "condominium", "commercial", "land"]),
  areaSqM: z.number().min(10).max(20000),
  bedrooms: z.number().int().min(0).max(30).optional(),
  condition: z.enum(["new", "good", "fair"]).optional(),
})

export const kycSchema = z.object({
  idType: z.enum(["national_id", "passport", "resident_id"]),
  idNumber: z.string().trim().min(4).max(40),
  documentUrl: z.string().trim().url(),
})
