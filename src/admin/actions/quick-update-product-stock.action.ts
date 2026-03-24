import { mirianApi } from "@/api/mirian-api";

export const quickUpdateProductStockAction = async (id: string, newStock: number) => {
  try {
    const { data } = await mirianApi({
      url: `/products/${id}`,
      method: "PATCH",
      data: {
        stock: newStock,
      },
    });
    return data;
  } catch (error) {
    console.error(error);
    throw new Error("Error al actualizar el stock del producto");
  }
};
