"use server";

import { mirianApi } from "@/api/mirian-api";
import { Order } from "../interfaces/order.interface";
import axios from "axios";

export const placeOrderAction = async (
  items: { productId: string; quantity: number }[],
  paymentMethod?: string,
  token?: string,
  shippingData?: {
    shippingAddress?: string;
    contactPhone?: string;
    customerName?: string;
    notes?: string;
  }
): Promise<Order> => {
  try {
    const { data } = await mirianApi.post<Order>(
      "/orders",
      {
        items,
        paymentMethod,
        ...shippingData
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error("Error creating order:", error.response?.data || error.message);
      throw new Error(
        error.response?.data?.message || "Error al crear la orden de compra",
      );
    }
    throw new Error("Error desconocido al crear la orden");
  }
};
