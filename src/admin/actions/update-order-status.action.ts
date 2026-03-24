import { mirianApi } from "@/api/mirian-api";

export const updateOrderStatusAction = async (orderId: string, status: string) => {
  try {
    await mirianApi.patch(`/orders/${orderId}/status`, { status });
    return true;
  } catch (error) {
    console.error("Error updating order status:", error);
    return false;
  }
};
