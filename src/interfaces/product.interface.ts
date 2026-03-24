import type { User } from "./user.interface";

export interface Product {
  id: string;
  title: string;
  price: number;
  costPrice: number;
  description: string;
  slug: string;
  stock: number;
  units: Unit[];
  category: Category;
  tags: string[];
  images: string[];
  user: User;
  sizes?: string[];
  gender?: string;
  discountPercentage?: number;
  isOnOffer?: boolean;
  lowStockThreshold?: number;
}

export type Unit = "kg" | "g" | "L" | "u";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type Category = "ropa" | "cosmetica" | "regalos" | "impresiones";

export const CATEGORY_LABELS: Record<Category, string> = {
  ropa: "Ropa e Indumentaria",
  cosmetica: "Cosmética y Perfumes",
  regalos: "Regalos Personalizados",
  impresiones: "Impresiones y Librería",
};
