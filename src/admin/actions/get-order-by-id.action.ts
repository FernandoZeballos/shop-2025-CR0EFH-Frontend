"use server";

import { mirianApi } from "@/api/mirian-api";

export interface OrderDetails {
  id: string;
  status: string;
  total: number;
  paymentMethod: string;
  createdAt: string;
  user: {
    id: string;
    email: string;
    fullName: string;
  };
  items: {
    id: string;
    quantity: number;
    priceAtPurchase: number;
    product: {
      id: string;
      title: string;
      images: { url: string }[];
    };
  }[];
}

export const getOrderByIdAction = async (id: string, token: string): Promise<OrderDetails | null> => {
  try {
    const { data } = await mirianApi.get<OrderDetails>(`/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
