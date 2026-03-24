import { useQuery } from "@tanstack/react-query";
import { OfferSchema, type Offer } from "../interfaces/offer.schema";
import { z } from "zod";

export const useOffer = (id: string) => {
  return useQuery({
    queryKey: ["offer", id],
    queryFn: async (): Promise<Offer> => {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const res = await fetch(`${baseUrl}/api/offers/public`);
      
      if (!res.ok) throw new Error("Error al obtener las ofertas");
      
      const allOffersRaw = await res.json();
      const allOffers = z.array(OfferSchema).parse(allOffersRaw);
      
      const offer = allOffers.find(o => o.id === id);
      if (!offer) throw new Error("Oferta no encontrada");
      
      return offer;
    },
    staleTime: 1000 * 60 * 5, // 5 minutos de cache
  });
};
