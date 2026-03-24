"use client";

import { useQuery } from "@tanstack/react-query";
import { mirianApi } from "@/api/mirian-api";
import type { ProductsResponse } from "@/interfaces/products.response";

export const useSearch = (query: string) => {
  return useQuery({
    queryKey: ["search", query],
    queryFn: async () => {
      if (!query || query.length < 2) return null;
      
      const { data } = await mirianApi.get<ProductsResponse>(`/products?q=${query}&limit=5`);
      
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      
      // Map images to absolute URLs
      return {
        ...data,
        products: data.products.map(p => ({
          ...p,
          images: p.images.map(img => 
            img.startsWith("http") ? img : `${baseUrl}/api/files/product/${img}`
          )
        }))
      };
    },
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
