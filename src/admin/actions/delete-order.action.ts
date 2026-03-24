import { mirianApi } from "@/api/mirian-api";

export const deleteOrderAction = async (orderId: string) => {
  try {
    await mirianApi.delete(`/orders/${orderId}`);
    return true;
  } catch (error) {
    console.error("Error deleting order:", error);
    return false;
  }
};
