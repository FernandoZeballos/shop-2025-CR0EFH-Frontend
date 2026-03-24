import { useQuery } from "@tanstack/react-query";
import { mirianApi } from "@/api/mirian-api";
import { OfferSchema, type Offer } from "@/shop/interfaces/offer.schema";
import { z } from "zod";

export const useOffers = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["offers", "public"],
    queryFn: async (): Promise<Offer[]> => {
      const { data } = await mirianApi.get("/offers/public");
      
      // Validamos con Zod para asegurar que los datos sean pro
      const validatedOffers = z.array(OfferSchema).parse(data);

      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

      // Mapeamos imágenes a URLs absolutas (igual que en el store para consistencia)
      return validatedOffers.map((offer) => ({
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
    },
    staleTime: 1000 * 60 * 10, // Cache por 10 minutos
  });

  return {
    offers: data || [],
    isLoading,
    isError,
  };
};
