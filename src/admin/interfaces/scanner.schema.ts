import { z } from "zod";

export const ScannedProductSchema = z.object({
  tempId: z.string(),
  title: z.string().min(1, "El nombre es requerido"),
  costPrice: z.number().min(0), // Lo que pagó mamá
  retailPrice: z.number().min(0), // A cuánto lo vende
  quantity: z.number().min(1),
  category: z.string().default("todos"),
  slug: z.string(),
  description: z.string().optional(),
  images: z.array(z.string()).default([]),
  files: z.array(z.instanceof(File)).optional(),
});

export type ScannedProduct = z.infer<typeof ScannedProductSchema>;

export const InvoiceScanResponseSchema = z.object({
  invoiceNumber: z.string().optional(),
  date: z.string().optional(),
  items: z.array(ScannedProductSchema),
});

export type InvoiceScanResponse = z.infer<typeof InvoiceScanResponseSchema>;
