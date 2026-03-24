import { PaginatedCatalog } from "@/shop/components/home/PaginatedCatalog";
import { getProductsAction } from "@/shop/actions/get-products.action";
import { HeroBanner } from "@/shop/components/home/HeroBanner";
import { CategoryCircles } from "@/shop/components/home/CategoryCircles";
import { SocialProof } from "@/shop/components/home/SocialProof";
import { ActiveOffersGrid } from "@/shop/components/home/ActiveOffersGrid";
import { Features } from "@/shop/components/home/Features";
import { getSettingsAction } from "@/admin/actions/get-settings.action";
import { getFeaturedOfferAction } from "@/shop/actions/get-featured-offer.action";
import { getActiveOffersAction } from "@/shop/actions/get-active-offers.action";

export default async function HomePage() {
  console.log("Fetching home data...");
  const settings = await getSettingsAction();
  const defaultLimit = 12; // Forzamos 12 productos por página

  try {
    // Carga inicial en el servidor para SEO y velocidad
    const [initialProducts, featuredOffer, activeOffers] = await Promise.all([
      getProductsAction({
        limit: defaultLimit,
        offset: 0,
      }),
      getFeaturedOfferAction(),
      getActiveOffersAction(),
    ]);

    console.log("Home data fetched successfully", { 
      products: initialProducts?.products?.length || 0,
      offers: featuredOffer?.length || 0,
      active: activeOffers?.length || 0 
    });

    return (
      <main className="space-y-16 pb-20">
        <HeroBanner featuredOffers={featuredOffer} />
        
        <CategoryCircles />
        
        {/* SECCIÓN DE OFERTAS DINÁMICAS (Marketing Pro) */}
        <ActiveOffersGrid offers={activeOffers} />

        {/* POR QUÉ NOSOTROS (Trust & Branding) */}
        <Features />

        {/* CATÁLOGO DINÁMICO CON TANSTACK QUERY */}
        <PaginatedCatalog initialData={initialProducts} defaultLimit={defaultLimit} />

        <SocialProof />
      </main>
    );
  } catch (error) {
    console.error("CRITICAL ERROR IN HOME PAGE:", error);
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-10 text-center">
        <h1 className="text-4xl font-bold text-red-600 mb-4">¡Ups! Algo salió mal</h1>
        <p className="text-slate-400 max-w-md">No pudimos cargar la tienda correctamente. Revisa la conexión con el servidor.</p>
        <pre className="mt-8 p-4 bg-slate-900 rounded text-xs text-red-400 overflow-auto max-w-full">
          {error instanceof Error ? error.message : String(error)}
        </pre>
      </div>
    );
  }
}
