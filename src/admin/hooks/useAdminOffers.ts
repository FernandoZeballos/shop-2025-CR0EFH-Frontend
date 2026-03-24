import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { mirianApi } from "@/api/mirian-api";
import { type Offer } from "@/shop/interfaces/offer.schema";

export const useAdminOffers = () => {
  return useQuery({
    queryKey: ["admin", "offers"],
    queryFn: async (): Promise<Offer[]> => {
      // Usamos el endpoint administrativo para ver TODAS las ofertas (activas y pausadas)
      const { data } = await mirianApi.get<Offer[]>("/offers");
      return data;
    },
    staleTime: 1000 * 60 * 5, // Cache por 5 minutos para carga instantánea al volver
  });
};

export const useDeleteOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await mirianApi.delete(`/offers/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "offers"] });
    },
  });
};

export const useToggleOfferStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, active }: { id: string; active: boolean }) => {
      // Sincronizamos con el nombre del campo en el backend (isActive)
      await mirianApi.patch(`/offers/${id}`, { isActive: active });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "offers"] });
    },
  });
};

export const useToggleOfferFeatured = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, featured }: { id: string; featured: boolean }) => {
      await mirianApi.patch(`/offers/${id}`, { isFeatured: featured });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "offers"] });
    },
  });
};

export const useCreateOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (payload: any) => {
      const { data } = await mirianApi.post("/offers", payload);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "offers"] });
    },
  });
};

export const useAdminOffer = (id: string) => {
  return useQuery({
    queryKey: ["admin", "offers", id],
    queryFn: async (): Promise<Offer> => {
      const { data } = await mirianApi.get<Offer>(`/offers/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

export const useUpdateOffer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: any }) => {
      const { data } = await mirianApi.patch(`/offers/${id}`, payload);
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["admin", "offers"] });
      queryClient.invalidateQueries({ queryKey: ["admin", "offers", variables.id] });
    },
  });
};

