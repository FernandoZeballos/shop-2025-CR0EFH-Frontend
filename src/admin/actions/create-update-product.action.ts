import { mirianApi } from "@/api/mirian-api";
import type { Product } from "@/interfaces/product.interface";
import axios from "axios";

interface FileUploadResponse {
  fileName: string;
}

const extractFilename = (url: string) => {
  if (url.startsWith("http")) {
    const parts = url.split("/");
    return parts[parts.length - 1];
  }
  return url;
};

export const createUpdateProductAction = async (
  productLike: Partial<Product> & { files?: File[] },
) => {
  try {
    const { id, images = [], files = [], ...rest } = productLike;
    const isCreating = id === "new";

    // 1. Sanitizar y convertir tipos de datos (Regla Antigravity: No Any y Tipos Seguros)
    const payload = {
      title: rest.title || "Sin título",
      description: rest.description || "",
      slug: rest.slug || rest.title?.toLowerCase().replaceAll(" ", "_") || "",
      price: Number(rest.price) || 0,
      stock: Math.floor(Number(rest.stock)) || 0,
      category: rest.category || "ropa", // Valor por defecto válido
      gender: rest.gender || "unisex",
      tags: Array.isArray(rest.tags) ? rest.tags : [],
      sizes: Array.isArray(rest.sizes) ? rest.sizes : [],
      units: Array.isArray(rest.units) && rest.units.length > 0 ? rest.units : ["u"], // Al menos una unidad
      isOnOffer: Boolean(rest.isOnOffer),
      discountPercentage: Number(rest.discountPercentage) || 0,
      lowStockThreshold: Number(rest.lowStockThreshold) || 5,
    };

    // 2. Manejar subida de nuevas imágenes
    const existingImageNames = images.map(extractFilename);
    const newImageNames = files.length > 0 ? await uploadFiles(files) : [];
    const allImages = [...existingImageNames, ...newImageNames];

    // 3. Petición al backend
    const { data } = await mirianApi<Product>({
      url: isCreating ? "/products" : `/products/${id}`,
      method: isCreating ? "POST" : "PATCH",
      data: {
        ...payload,
        images: allImages,
      },
    });

    return data;
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.log("FULL ERROR INFO:", JSON.stringify(error.response?.data, null, 2));
      const message = Array.isArray(error.response?.data?.message)
        ? error.response.data.message.join(", ")
        : error.response?.data?.message || "Error al procesar el producto";
      throw new Error(message);
    }
    throw new Error("Error inesperado en el servidor");
  }
};

const uploadFiles = async (files: File[]) => {
  const uploadPromises = files.map(async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await mirianApi<FileUploadResponse>({
      url: "/files/product",
      method: "POST",
      data: formData,
    });

    return data.fileName;
  });

  return Promise.all(uploadPromises);
};
