"use client";

import { useOffers } from "@/shop/hooks/useOffers";
import { ProductCard } from "../ProductCard";
import { Zap, Gift, Package, ArrowRight, Sparkles, Timer, Flame, TrendingUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { MappedOffer } from "@/shop/interfaces/offer.schema";

interface Props {
  offers?: MappedOffer[];
}

export const ActiveOffersGrid = ({ offers: initialOffers }: Props) => {
  // Si no vienen de props (RSC), los buscamos por hook (Client fallback)
  const { offers: hookedOffers, isLoading } = useOffers();
  
  const offers = initialOffers || hookedOffers;

  if (!offers || offers.length === 0) return null;

  // Tomamos solo las ofertas que tienen productos y NO son la destacada del Hero
  // para no repetir la misma info dos veces en la cara del cliente.
  const displayOffers = offers.filter(o => 
    o.products && o.products.length > 0 && !o.isFeatured
  );

  if (displayOffers.length === 0) return null;

  return (
    <section className="py-24 relative overflow-hidden bg-white">
      {/* Elementos decorativos de fondo */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 opacity-60" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 relative z-10">
        {displayOffers.map((offer) => (
          <div key={offer.id} className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
            
            {/* Header de la Oferta con Estilo "Flash Sale" */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-100 pb-10">
              <div className="space-y-4 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <div className={cn(
                    "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm",
                    offer.offerType === "discount" ? "bg-red-600 text-white shadow-red-200" :
                    offer.offerType === "volume" ? "bg-amber-500 text-white shadow-amber-200" : "bg-indigo-600 text-white shadow-indigo-200"
                  )}>
                    {offer.offerType === "discount" && <Zap className="w-3 h-3 fill-current" />}
                    {offer.offerType === "volume" && <TrendingUp className="w-3 h-3" />}
                    {offer.offerType === "bundle" && <Gift className="w-3 h-3" />}
                    {offer.offerType === "discount" ? "Oferta Relámpago" : 
                     offer.offerType === "volume" ? "Más por Menos" : "Combo Exclusivo"}
                  </div>
                  
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest border border-slate-200">
                    <Timer className="w-3 h-3" /> Tiempo Limitado
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none italic group">
                    {offer.title}
                    <Sparkles className="inline-block ml-3 w-8 h-8 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
                  </h2>
                  <p className="text-lg text-slate-500 font-medium leading-relaxed">
                    {offer.description || "Selección premium curada especialmente para vos con beneficios directos."}
                  </p>
                </div>
              </div>

              <Link 
                href={`/oferta/${offer.id}`}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-black uppercase tracking-widest text-xs text-white bg-slate-900 rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl shadow-slate-200"
              >
                <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  Explorar Promo <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>

            {/* Grid de Productos con Hover Effects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {offer.products.slice(0, 4).map((product, idx) => (
                <div 
                  key={product.id} 
                  className="relative group/card animate-in fade-in zoom-in-95 duration-700 fill-mode-both"
                  style={{ animationDelay: `${idx * 150}ms` }}
                >
                  {/* Badge de Urgencia "Hot" */}
                  {(idx === 0 || idx === 2) && (
                    <div className="absolute -top-3 left-4 z-20 bg-orange-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg shadow-orange-200 animate-pulse">
                      <Flame className="w-3 h-3 fill-current" /> ¡Vuela!
                    </div>
                  )}

                  {/* Badge de Descuento Pro */}
                  <div className="absolute -top-4 -right-2 z-20 bg-slate-900 text-white w-14 h-14 rounded-2xl shadow-xl shadow-slate-900/20 flex flex-col items-center justify-center rotate-6 group-hover/card:rotate-0 transition-transform duration-500">
                    <span className="text-[7px] font-black uppercase leading-none opacity-60 mb-0.5">
                      {offer.offerType === "volume" ? "PROMO" : "OFF"}
                    </span>
                    <span className="text-base font-black leading-none tracking-tighter text-blue-400">
                      {offer.offerType === "volume" ? `${offer.buyQuantity}x${offer.payQuantity}` : `-${offer.discountPercentage}%`}
                    </span>
                  </div>

                  <ProductCard
                    id={product.id}
                    name={product.title}
                    price={product.price || 0}
                    image={product.images[0] || "/placeholder.svg"}
                    category={product.category as any}
                    isOnOffer={true}
                    discountPercentage={offer.discountPercentage}
                    stock={product.stock}
                  />
                </div>
              ))}
            </div>

            {/* Banner de Combo (Bundle) Optimizado */}
            {offer.offerType === "bundle" && offer.exclusiveProduct && (
              <div className="relative group overflow-hidden mt-10 p-8 md:p-12 bg-linear-to-br from-emerald-500 to-teal-600 rounded-[3rem] shadow-2xl shadow-emerald-200">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-white/10 skew-x-12 translate-x-20 transition-transform group-hover:translate-x-10 duration-1000" />
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                  <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/20 blur-2xl rounded-full scale-150 animate-pulse" />
                      <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl relative overflow-hidden border-4 border-white/30 rotate-3 group-hover:rotate-0 transition-transform duration-500">
                        <Image src={offer.exclusiveProduct.images[0] || "/placeholder.svg"} alt="" fill className="object-cover" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em] border border-white/20">
                        <Sparkles className="w-3 h-3" /> Beneficio Gold
                      </div>
                      <h3 className="text-3xl md:text-4xl font-black text-white tracking-tighter uppercase leading-none">
                        ¡Regalo Incluido <span className="text-emerald-200 italic">Gratis</span>!
                      </h3>
                      <p className="text-emerald-50 font-medium max-w-md">
                        Llevando este combo hoy, te obsequiamos una unidad de <span className="font-black text-white underline decoration-white/30">{offer.exclusiveProduct.title}</span> sin cargo adicional.
                      </p>
                    </div>
                  </div>

                  <Link 
                    href={`/oferta/${offer.id}`}
                    className="shrink-0 px-10 py-5 bg-white text-emerald-600 font-black uppercase tracking-widest text-xs rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
                  >
                    Aprovechar Combo
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
