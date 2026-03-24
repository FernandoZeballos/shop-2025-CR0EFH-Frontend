"use client";

import { Offer } from "@/shop/interfaces/offer.schema";
import { Badge } from "@/components/ui/badge";
import { Zap, Calendar, Sparkles, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  offer: Offer;
}

export const OfferHero = ({ offer }: Props) => {
  return (
    <div className="relative w-full bg-slate-900 overflow-hidden py-24 md:py-32">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-blue-600/20 to-transparent skew-x-12 translate-x-20" />
      <div className="absolute -bottom-24 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="space-y-8 max-w-2xl text-center md:text-left animate-in fade-in slide-in-from-left duration-1000">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <Badge className="bg-blue-600 hover:bg-blue-700 text-white font-black px-4 py-1.5 rounded-full shadow-lg shadow-blue-500/30 border-none uppercase tracking-widest text-[10px]">
                Oferta Verificada
              </Badge>
              {offer.discountPercentage && offer.discountPercentage > 0 && (
                <div className="flex items-center gap-1.5 text-amber-400 font-black uppercase text-[10px] tracking-widest">
                  <Sparkles className="w-4 h-4" /> Beneficio Exclusivo
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tighter uppercase italic">
                {offer.title}
              </h1>
              <p className="text-xl text-slate-400 font-medium leading-relaxed">
                {offer.description || "Descubre una selección exclusiva de productos con beneficios pensados para vos."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
              <div className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-bold uppercase tracking-tight">Vigencia por tiempo limitado</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <ShoppingBag className="w-5 h-5 text-emerald-500" />
                <span className="text-sm font-bold uppercase tracking-tight">Hasta agotar stock</span>
              </div>
            </div>
          </div>

          <div className="relative animate-in zoom-in duration-1000">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 flex flex-col items-center justify-center p-8 text-center rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <div className="p-4 bg-blue-600 rounded-3xl shadow-xl mb-4 animate-bounce">
                <Zap className="w-10 h-10 text-white fill-current" />
              </div>
              <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-2">Ahorro Directo</span>
              <span className="text-6xl md:text-8xl font-black text-white tracking-tighter">
                {offer.offerType === "volume" 
                  ? `${offer.buyQuantity}x${offer.payQuantity}` 
                  : (offer.discountPercentage && offer.discountPercentage > 0)
                    ? `-${offer.discountPercentage}%`
                    : "PACK"}
              </span>
              <span className="text-sm font-bold text-slate-400 uppercase mt-2 tracking-widest">En toda la campaña</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
