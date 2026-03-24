import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "../actions/get-products.action";
import { useParams, useSearchParams } from "next/navigation";

export const useProducts = () => {
  const params = useParams();
  const searchParams = useSearchParams();

  const category = params?.categoryId as string | undefined;
  
  const query = searchParams.get("query") || "";
  const limit = Number(searchParams.get("limit")) || 9;
  const page = Number(searchParams.get("page")) || 1;
  const units = searchParams.get("units") || undefined;

  const offset = (page - 1) * limit;

  const price = searchParams.get("price") || "any";

  let minPrice = undefined;
  let maxPrice = undefined;

  switch (price) {
    case "any":
      break;
    case "0-50":
      minPrice = 0;
      maxPrice = 50;
      break;
    case "50-100":
      minPrice = 50;
      maxPrice = 100;
      break;
    case "100-200":
      minPrice = 100;
      maxPrice = 200;
      break;
    case "200+":
      minPrice = 200;
      maxPrice = undefined;
      break;
  }

  return useQuery({
    queryKey: [
      "products",
      { offset, limit, category, units, minPrice, maxPrice, query },
    ],
    queryFn: () =>
      getProductsAction({
        limit: isNaN(limit) ? 9 : limit,
        offset: isNaN(offset) ? 0 : offset,
        category,
        units,
        minPrice,
        maxPrice,
        query,
      }),
    staleTime: 1000 * 60 * 5,
  });
};
