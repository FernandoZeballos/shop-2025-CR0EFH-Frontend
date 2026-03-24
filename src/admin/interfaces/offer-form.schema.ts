import { z } from "zod";

export const CreateOfferSchema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  offerType: z.enum(["discount", "volume", "bundle"]),
  discountPercentage: z.number().min(0).max(100).optional(),
  buyQuantity: z.number().min(1).optional(),
  payQuantity: z.number().min(1).optional(),
  productIds: z.array(z.string()).min(1, "Debes seleccionar al menos un producto"),
  exclusiveProductId: z.string().nullable().optional(),
  active: z.boolean().default(true),
}).refine((data) => {
  if (data.offerType === "discount" && data.discountPercentage === undefined) return false;
  if (data.offerType === "volume" && (data.buyQuantity === undefined || data.payQuantity === undefined)) return false;
  return true;
}, {
  message: "Faltan datos requeridos para el tipo de oferta seleccionado",
  path: ["offerType"],
});

export type CreateOfferInput = z.infer<typeof CreateOfferSchema>;
