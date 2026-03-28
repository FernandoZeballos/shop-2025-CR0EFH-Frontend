import { z } from "zod";

// Esquema ligero para productos dentro de una oferta
export const OfferProductSchema = z.object({
  id: z.string(),
  title: z.string(),
  images: z.array(z.string()),
  price: z.number().default(0), // Ahora es obligatorio con valor por defecto
  stock: z.number().optional(),
  slug: z.string().optional(),
  category: z.string().optional(),
  discountPercentage: z.number().optional().default(0),
});

export const OfferSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable().optional(),
  offerType: z.enum(["discount", "volume", "bundle"]),
  discountPercentage: z.number().nullable().optional(),
  buyQuantity: z.number().nullable().optional(),
  payQuantity: z.number().nullable().optional(),
  active: z.boolean().optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional().default(false),
  startDate: z.string().nullable().optional(),
  endDate: z.string().nullable().optional(),
  products: z.array(OfferProductSchema).default([]),
  productIds: z.array(z.string()).optional(),
  exclusiveProduct: OfferProductSchema.nullable().optional(),
  exclusiveProductId: z.string().nullable().optional(),
});

export type Offer = z.infer<typeof OfferSchema>;
export type MappedOffer = Offer;
export type OfferProduct = z.infer<typeof OfferProductSchema>;
