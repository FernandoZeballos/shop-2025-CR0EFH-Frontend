import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "@/shop/actions/get-products.action";

export const useAdminProducts = (limit: number = 200) => {
  return useQuery({
    queryKey: ["admin", "products", { limit }],
    queryFn: () => getProductsAction({ limit, offset: 0 }),
    staleTime: 1000 * 60 * 10, // 10 minutos de cache para admin
  });
};
