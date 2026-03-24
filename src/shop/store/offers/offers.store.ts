import { create } from "zustand";
import { mirianApi } from "@/api/mirian-api";
import { OfferSchema, type Offer } from "../../interfaces/offer.schema";
import { z } from "zod";

interface State {
  offers: Offer[];
  loading: boolean;
  fetchOffers: () => Promise<void>;
}

export const useOffersStore = create<State>((set) => ({
  offers: [],
  loading: true,
  fetchOffers: async () => {
    try {
      const { data } = await mirianApi.get<unknown>("/offers/public");
      
      // Validar con Zod (Best Practice de Antigravity)
      const validatedOffers = z.array(OfferSchema).parse(data);

      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

      // Map images to absolute URLs (Infrastructure layer logic)
      const mappedOffers = validatedOffers.map((offer) => ({
        ...offer,
        products: offer.products.map((p) => ({
          ...p,
          images: p.images.map((img) =>
            img.startsWith("http") ? img : `${baseUrl}/api/files/product/${img}`
          ),
        })),
        exclusiveProduct: offer.exclusiveProduct
          ? {
              ...offer.exclusiveProduct,
              images: offer.exclusiveProduct.images.map((img) =>
                img.startsWith("http") ? img : `${baseUrl}/api/files/product/${img}`
              ),
            }
          : null,
      }));

      set({ offers: mappedOffers, loading: false });
    } catch (error) {
      console.error("Error fetching offers:", error);
      set({ offers: [], loading: false });
    }
  },
}));
