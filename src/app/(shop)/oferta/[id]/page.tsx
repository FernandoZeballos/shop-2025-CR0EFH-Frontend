"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { Loader2, ArrowLeft, Share2, Sparkles } from "lucide-react";
import { useOffer } from "@/shop/hooks/useOffer";
import { OfferHero } from "../components/OfferHero";
import { OfferInfoCard } from "../components/OfferInfoCard";
import { OfferReviews } from "../components/OfferReviews";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/shop/store/cart/cart.store";
import { ShoppingCart } from "lucide-react";
import type { Product } from "@/interfaces/product.interface";

export default function OfferPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: offer, isLoading, error } = useOffer(id);
  const addOfferToCart = useCartStore((state) => state.addOfferToCart);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            <Loader2 className="w-16 h-16 animate-spin text-blue-500" />
            <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-400 animate-pulse" />
          </div>
          <p className="text-blue-100 font-black uppercase text-[10px] tracking-[0.4em] animate-pulse">Abriendo Cofre de Beneficios...</p>
        </div>
      </div>
    );
  }

  if (error || !offer) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";
  
  const allProductsRaw = [...offer.products];
  if (offer.exclusiveProduct && !allProductsRaw.some(p => p.id === offer.exclusiveProduct?.id)) {
    allProductsRaw.push(offer.exclusiveProduct);
  }

  const processedProducts = allProductsRaw.map((product) => {
    // Si la oferta tiene un descuento específico > 0, lo usamos.
    // De lo contrario, respetamos el descuento individual del producto.
    const finalDiscount = (offer.discountPercentage && offer.discountPercentage > 0)
      ? offer.discountPercentage
      : (product.discountPercentage || 0);

    return {
      ...product,
      isOnOffer: true,
      discountPercentage: finalDiscount,
      images: product.images.map((image) => 
        image.includes("http") ? image : `${baseUrl}/api/files/product/${image}`
      ),
      price: product.price || 0,
      category: (product as Record<string, unknown>).category || "regalos",
      units: (product as Record<string, unknown>).units || ["u"],
      stock: (product as Record<string, unknown>).stock || 10,
      description: (product as Record<string, unknown>).description || "",
      slug: product.slug || "",
      tags: [],
    };
  });

  const isAnyOutOfStock = processedProducts.some((p) => p.stock === 0);

  return (
    <main className="min-h-screen bg-white">
      {/* Barra de Navegación Especial de Oferta */}
      <div className="bg-slate-900/95 backdrop-blur-md border-b border-white/5 sticky top-0 z-50 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-[10px] font-black uppercase tracking-widest">Volver a Tienda</span>
        </Link>
        <button className="p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all">
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      <OfferHero offer={offer} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-24">
          
          {/* Listado de Productos */}
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-8 bg-blue-600 rounded-full" />
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight italic">Tu Selección Exclusiva</h2>
                </div>
                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest ml-4">Disponibles hasta agotar existencias</p>
              </div>
              <div className="bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 flex items-center gap-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Resultados</span>
                <span className="text-lg font-black text-slate-900">{processedProducts.length}</span>
              </div>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <ProductsGrid products={processedProducts as unknown as Product[]} hideAddToCart={false} />
            </div>
          </div>

          {/* Tarjeta de Información Adicional */}
          <OfferInfoCard offer={offer} />

          {/* Sección de Reseñas (ML Style) */}
          <OfferReviews />

        </div>
      </div>

      {/* Footer Pro de Oferta */}
      <div className="bg-slate-50 border-t border-slate-100 py-20 text-center pb-32">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-blue-500/20">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">¿Tenés dudas sobre esta promo?</h2>
          <p className="text-slate-500 font-medium italic">Contactanos por WhatsApp y te asesoramos de forma personalizada.</p>
          <Button className="h-14 px-10 rounded-2xl bg-slate-900 font-black uppercase tracking-widest hover:scale-105 transition-all active:scale-95">
            Hablar con Mirian
          </Button>
        </div>
      </div>

      {/* Botón Flotante para Comprar la Oferta Completa */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
        {isAnyOutOfStock ? (
          <Button 
            disabled
            className="w-full h-16 rounded-2xl bg-slate-800 hover:bg-slate-800 text-white/50 shadow-xl flex items-center justify-center gap-3 cursor-not-allowed border border-slate-700 animate-in slide-in-from-bottom-10 duration-700 relative overflow-hidden"
          >
            <span className="font-black uppercase tracking-widest text-sm line-through decoration-slate-600">Comprar Pack Completo</span>
            <div className="absolute top-2 right-4 rotate-12 bg-red-500/10 border border-red-500/30 px-2.5 py-0.5 rounded-lg text-[10px] font-black text-red-400 tracking-widest uppercase shadow-sm">
              Agotado
            </div>
          </Button>
        ) : (
          <Button 
            onClick={() => offer && addOfferToCart(offer)}
            className="w-full h-16 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white shadow-2xl shadow-blue-500/40 flex items-center justify-center gap-3 group animate-in slide-in-from-bottom-10 duration-700 relative overflow-hidden"
          >
            <ShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="font-black uppercase tracking-widest text-sm relative z-10">Comprar Pack Completo</span>
            <div className="absolute inset-0 bg-linear-to-r from-blue-600/0 via-white/20 to-blue-600/0 -translate-x-full group-hover:animate-[shimmer_2s_infinite] pointer-events-none" />
          </Button>
        )}
      </div>
    </main>
  );
}
