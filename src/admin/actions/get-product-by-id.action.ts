import { mirianApi } from "@/api/mirian-api";
import type { Product } from "@/interfaces/product.interface";

export const getProductByIdAction = async (id: string): Promise<Product> => {
  if (!id) throw new Error("Id is required");

  if (id === "new") {
    return {
      id: "new",
      title: "",
      description: "",
      price: 0,
      stock: 0,
      category: "",
      units: [],
      gender: "",
      sizes: [],
      images: [],
      slug: "",
      tags: [],
    } as unknown as Product;
  }

  const { data } = await mirianApi.get<Product>(`/products/${id}`);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

  const images = data.images.map((image) => {
    if (image.includes("http")) return image;
    return `${baseUrl}/api/files/product/${image}`;
  });

  return {
    ...data,
    images,
  };
};
