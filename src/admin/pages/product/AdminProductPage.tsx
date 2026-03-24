"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useProduct } from "@/admin/hooks/useProduct";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";
import { ProductForm } from "./ui/ProductForm";
import type { Product } from "@/interfaces/product.interface";
import { toast } from "sonner";

export const AdminProductPage = ({ id }: { id: string }) => {
  const router = useRouter();
  const isNew = id === "new";

  const {
    data: productData,
    isError,
    isLoading,
    mutation,
  } = useProduct(id || "");

  const title = isNew ? "Nuevo producto" : "Editar producto";
  const subtitle = isNew
    ? "Aquí puedes crear un nuevo producto."
    : "Aquí puedes editar el producto.";

  // Para productos nuevos, usamos un objeto inicial con el id "new"
  const product = isNew ? ({ id: "new" } as Product) : productData;

  useEffect(() => {
    const shouldRedirect = !isNew && (isError || (!isLoading && !productData));
    if (shouldRedirect) {
      router.replace("/admin/products");
    }
  }, [isNew, isError, productData, isLoading, router]);

  const handleSubmit = async (
    productLike: Partial<Product> & { files?: File[] },
  ) => {
    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success("Producto guardado correctamente");
        router.push(`/admin/products/${data.id}`);
      },
      onError: () => {
        toast.error("Error al guardar el producto");
      },
    });
  };

  if (isLoading && !isNew) {
    return <CustomFullScreenLoading />;
  }

  if (!isNew && (isError || !product)) {
    return <CustomFullScreenLoading />;
  }

  return (
    <ProductForm
      title={title}
      subtitle={subtitle}
      product={product}
      onSubmit={handleSubmit}
      isPending={mutation.isPending}
    />
  );
};
