import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProductByIdAction } from "../actions/get-product-by-id.action";
import type { Product } from "@/interfaces/product.interface";
import { createUpdateProductAction } from "../actions/create-update-product.action";
import { revalidateAdminProducts } from "../actions/revalidate-products";

export const useProduct = (id: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["product", { id }],
    queryFn: () => getProductByIdAction(id),
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos,
    enabled: !!id && id !== "new",
  });

  const mutation = useMutation({
    mutationFn: createUpdateProductAction,
    onSuccess: (product: Product) => {
      // Transformar imágenes en URLs completas
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
      const transformedProduct = {
        ...product,
        images: product.images.map((image) => {
          if (image.includes("http")) return image;
          return `${baseUrl}/api/files/product/${image}`;
        }),
      };

      // Invalidar cache
      queryClient.invalidateQueries({
        queryKey: ["products"],
      });

      queryClient.invalidateQueries({
        queryKey: ["product", { id: product.id }],
      });
      // actualizar queryData con el producto transformado
      queryClient.setQueryData(
        ["product", { id: product.id }],
        transformedProduct,
      );

      // Revalidar el App Router Cache en servidor
      revalidateAdminProducts().catch(console.error);
    },
  });

  //   const handleSubmitForm = async (productLike: Partial<Product>) => {
  //     console.log({ productLike });
  //   };

  return {
    ...query,
    mutation,
  };
};
