import { MappedOffer } from "@/shop/interfaces/offer.schema";

export const getFeaturedOfferAction = async (): Promise<MappedOffer[]> => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  const url = `${baseUrl}/api/offers/featured`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
    });

    if (!res.ok) return [];

    const data: MappedOffer[] = await res.json();
    if (!data || !Array.isArray(data)) return [];

    // Formatear imágenes de los productos en la oferta
    const formatProduct = (p: any) => ({
      ...p,
      images: p.images?.map((img: string) => 
        img.includes("http") ? img : `${baseUrl}/api/files/product/${img}`
      ) || []
    });

    return data.map(offer => ({
      ...offer,
      products: offer.products?.map(formatProduct) || [],
      exclusiveProduct: offer.exclusiveProduct ? formatProduct(offer.exclusiveProduct) : null
    }));
  } catch (error) {
    console.error("Error fetching featured offers:", error);
    return [];
  }
};
