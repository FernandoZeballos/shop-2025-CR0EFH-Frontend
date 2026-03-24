import { useQuery } from "@tanstack/react-query";
import { mirianApi } from "@/api/mirian-api";
import { ProductSchema, type Product } from "@/shop/interfaces/offer.schema";
import { z } from "zod";

interface FetchProductsParams {
  category?: string;
  limit?: number;
  offset?: number;
  query?: string;
  minPrice?: number;
  maxPrice?: number;
  units?: string;
  sizes?: string;
  gender?: string;
}

const PaginatedProductsSchema = z.object({
  products: z.array(ProductSchema),
  total: z.number(),
  pages: z.number(),
});

export const useCategoryProducts = (params: FetchProductsParams) => {
  return useQuery({
    queryKey: ["category", "products", params],
    queryFn: async () => {
      const { data } = await mirianApi.get<unknown>("/products", {
        params: {
          ...params,
          category: params.category === "todos" ? undefined : params.category,
        },
      });
      return PaginatedProductsSchema.parse(data);
    },
    staleTime: 1000 * 60 * 2, // 2 minutos
  });
};
