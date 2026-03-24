import type { ProductsResponse } from "@/interfaces/products.response";

interface Options {
  limit?: number | string;
  offset?: number | string;
  category?: string;
  units?: string;
  minPrice?: number;
  maxPrice?: number;
  query?: string;
  sizes?: string;
  gender?: string;
  isOnOffer?: boolean;
  stockFilter?: string;
}

export const getProductsAction = async (
  options: Options,
): Promise<ProductsResponse> => {
  const {
    limit,
    offset,
    category,
    units,
    minPrice,
    maxPrice,
    query,
    sizes,
    gender,
    isOnOffer,
    stockFilter,
  } = options;

  const searchParams = new URLSearchParams();
  if (limit) searchParams.append("limit", limit.toString());
  if (offset) searchParams.append("offset", offset.toString());
  if (category) searchParams.append("category", category);
  if (units) searchParams.append("units", units);
  if (minPrice) searchParams.append("minPrice", minPrice.toString());
  if (maxPrice) searchParams.append("maxPrice", maxPrice.toString());
  if (query) searchParams.append("q", query);
  if (sizes) searchParams.append("sizes", sizes);
  if (gender) searchParams.append("gender", gender);
  if (isOnOffer !== undefined)
    searchParams.append("isOnOffer", isOnOffer.toString());
  if (stockFilter) searchParams.append("stockFilter", stockFilter);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  const url = `${baseUrl}/api/products?${searchParams.toString()}`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Failed to fetch products from URL:", url, "Status:", res.status, "Response:", errorText);
    throw new Error(`Failed to fetch products: ${res.status} ${errorText}`);
  }

  const data: ProductsResponse = await res.json();

  const productsWithImageUrls = data.products.map((product) => ({
    ...product,
    images: product.images.map((image) => {
      if (image.includes("http")) return image;
      return `${baseUrl}/api/files/product/${image}`;
    }),
  }));

  return {
    ...data,
    products: productsWithImageUrls,
  };
};
