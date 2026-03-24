import { mirianApi } from "@/api/mirian-api";

export const deleteProductAction = async (id: string) => {
  try {
    await mirianApi({
      url: `/products/${id}`,
      method: "DELETE",
    });
    return true;
  } catch (error) {
    console.error(error);
    throw new Error("Error al eliminar el producto");
  }
};
