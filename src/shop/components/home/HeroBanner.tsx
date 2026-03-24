"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Star, Sparkles, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { MappedOffer } from "@/shop/interfaces/offer.schema";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface Props {
  featuredOffers: MappedOffer[];
}

export const HeroBanner = ({ featuredOffers }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (featuredOffers.length <= 1) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredOffers.length);
      setIsAnimating(false);
    }, 500);
  }, [featuredOffers.length]);

  const prevSlide = () => {
    if (featuredOffers.length <= 1) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + featuredOffers.length) % featuredOffers.length);
      setIsAnimating(false);
    }, 500);
  };

  useEffect(() => {
    if (featuredOffers.length <= 1) return;
    const interval = setInterval(nextSlide, 8000);
    return () => clearInterval(interval);
  }, [nextSlide, featuredOffers.length]);

  const mainOffer = featuredOffers[currentIndex];

  const getFullImageUrl = (url: string) => {
    if (!url) return "/hero-default.jpg";
    return url.startsWith("http")
      ? url
      : `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"}/api/files/product/${url}`;
  };

  let displayImages: string[] = [];
  if (mainOffer && mainOffer.products) {
    displayImages = mainOffer.products
      .map((p) => getFullImageUrl(p.images[0]))
      .filter(Boolean)
      .slice(0, 3);
  }

  if (displayImages.length < 3 && mainOffer?.exclusiveProduct?.images?.[0]) {
    displayImages.push(getFullImageUrl(mainOffer.exclusiveProduct.images[0]));
  }

  if (displayImages.length === 0) {
    displayImages = ["/hero-default.jpg"];
  }

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-24 pb-32 md:pt-32 md:pb-48 min-h-[700px] flex items-center">
      {/* Elementos decorativos abstractos de fondo */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      <div className={cn(
        "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full transition-all duration-700",
        isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
      )}>
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Columna Izquierda: Mensaje y CTA */}
          <div className="flex-1 space-y-10 text-center lg:text-left">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">
                  {mainOffer ? "Oferta Destacada" : "Nuevos Ingresos"}
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] uppercase italic">
                {mainOffer ? mainOffer.title : "Calidad en Tu Mesa"}
                {mainOffer && mainOffer.discountPercentage > 0 && (
                  <span className="block text-blue-500 not-italic mt-2">
                    {mainOffer.discountPercentage}% OFF
                  </span>
                )}
              </h1>

              <p className="text-lg md:text-xl text-slate-400 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {mainOffer?.description || "Descubrí productos seleccionados con amor para tu hogar. Calidad premium garantizada al mejor precio del mercado."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href={mainOffer ? `/oferta/${mainOffer.id}` : "/category/todos"}
                className="group w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black uppercase tracking-widest text-xs rounded-2xl transition-all shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-2"
              >
                Comprar Ahora <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/category/todos"
                className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-widest text-xs rounded-2xl transition-all border border-white/10 flex items-center justify-center"
              >
                Ver Catálogo
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5">
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Truck className="w-5 h-5 text-blue-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Envío Rápido</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pago Seguro</span>
              </div>
              <div className="flex flex-col items-center lg:items-start gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">+1000 Clientes</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Collage de Imágenes Pro */}
          <div className="flex-1 relative w-full max-w-xl">
            <div className="relative aspect-square">
              {/* Imagen Principal */}
              <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-900 z-20 rotate-3 hover:rotate-0 transition-transform duration-700">
                <Image
                  src={displayImages[0]}
                  alt="Principal"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Imagen Secundaria */}
              {displayImages[1] && (
                <div className="absolute bottom-0 left-0 w-1/2 h-1/2 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-slate-900 z-30 -rotate-6 hover:rotate-0 transition-transform duration-700">
                  <Image
                    src={displayImages[1]}
                    alt="Secundario"
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* Decoración Flotante */}
              <div className="absolute top-1/4 -left-8 p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl z-40 hidden md:block animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                    <Star className="w-5 h-5 text-white fill-current" />
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase text-blue-400 leading-none">Calidad</p>
                    <p className="text-xs font-bold text-white uppercase tracking-tight">Top Ventas</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Controles del Carrusel */}
      {featuredOffers.length > 1 && (
        <>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-30">
            {featuredOffers.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  idx === currentIndex ? "w-10 bg-blue-500" : "w-2 bg-white/20 hover:bg-white/40"
                )}
              />
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10 text-white/40 hover:text-white transition-all z-30 hidden sm:block"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10 text-white/40 hover:text-white transition-all z-30 hidden sm:block"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}
    </section>
  );
};
