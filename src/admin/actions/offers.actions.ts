import { mirianApi } from "@/api/mirian-api";

export interface OfferResponse {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  isActive: boolean;
  offerType: string;
  buyQuantity?: number;
  payQuantity?: number;
  startDate: string | null;
  endDate: string | null;
  products: { id: string; title: string; price: number; images: string[] }[];
  exclusiveProduct: {
    id: string;
    title: string;
    price: number;
    images: string[];
  } | null;
  createdAt: string;
}

export interface CreateOfferPayload {
  title: string;
  description?: string;
  discountPercentage: number;
  isActive?: boolean;
  offerType?: string;
  buyQuantity?: number;
  payQuantity?: number;
  startDate?: string;
  endDate?: string;
  productIds: string[];
  exclusiveProductId?: string;
}

export const getOffersAction = async (): Promise<OfferResponse[]> => {
  try {
    const { data } = await mirianApi.get<OfferResponse[]>("/offers");
    return data;
  } catch {
    return [];
  }
};

export const createOfferAction = async (
  payload: CreateOfferPayload,
): Promise<OfferResponse> => {
  const { data } = await mirianApi.post<OfferResponse>("/offers", payload);
  return data;
};

export const updateOfferAction = async (
  id: string,
  payload: Partial<CreateOfferPayload>,
): Promise<OfferResponse> => {
  const { data } = await mirianApi.patch<OfferResponse>(
    `/offers/${id}`,
    payload,
  );
  return data;
};

export const deleteOfferAction = async (id: string): Promise<void> => {
  await mirianApi.delete(`/offers/${id}`);
};
