import { mirianApi } from "@/api/mirian-api";
import { Order } from "../interfaces/order.interface";

export const getOrdersAction = async (): Promise<Order[]> => {
  try {
    const { data } = await mirianApi.get<Order[]>("/orders");
    return data;
  } catch {
    throw new Error("Error al obtener la lista de órdenes");
  }
};
