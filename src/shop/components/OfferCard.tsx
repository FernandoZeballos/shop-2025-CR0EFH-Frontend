"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Tag,
  Package,
  Gift,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Offer } from "../interfaces/offer.schema";

interface Props {
  offer: Offer;
}

export const OfferCard = ({ offer }: Props) => {
  const isBundle = offer.offerType === "bundle";
  const isVolume = offer.offerType === "volume";
  const isDiscount = offer.offerType === "discount";

  const [currentIdx, setCurrentIdx] = useState(0);

  const offerImages = offer.products.map((p) => p.images[0]).filter(Boolean);
  if (offer.exclusiveProduct?.images[0]) {
    offerImages.push(offer.exclusiveProduct.images[0]);
  }
  const displayImages = offerImages.length > 0 ? offerImages : ["/file.svg"];

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIdx((prev) => (prev + 1) % displayImages.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIdx((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  return (
    <div className="group relative rounded-3xl overflow-hidden bg-white shadow-sm border border-slate-200 hover:shadow-2xl transition-all duration-500 flex flex-col h-full min-h-[450px]">
      {/* Visual Header / Image Space */}
      <div className="relative h-56 overflow-hidden bg-slate-100 shrink-0">
        <Image
          src={displayImages[currentIdx]}
          alt={offer.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          priority={currentIdx === 0}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent pointer-events-none" />

        {displayImages.length > 1 && (
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-all z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
              {displayImages.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    i === currentIdx ? "bg-white w-4" : "bg-white/40"
                  )}
                />
              ))}
            </div>
          </div>
        )}

        <div className="absolute top-4 left-4 space-y-2 flex flex-col items-start z-10">
          <div className="bg-red-500 text-white text-[11px] font-black px-3 py-1.5 rounded-full shadow-lg flex items-center uppercase tracking-tighter">
            {isBundle && <Gift className="w-3 h-3 mr-1.5" />}
            {isVolume && <Package className="w-3 h-3 mr-1.5" />}
            {isDiscount && <Tag className="w-3 h-3 mr-1.5" />}
            {isVolume
              ? `${offer.buyQuantity}x${offer.payQuantity}`
              : isBundle && offer.discountPercentage === 100
                ? "DE REGALO"
                : `${offer.discountPercentage}% OFF`}
          </div>
          {isBundle && (
            <div className="bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-widest">
              COMBO EXCLUSIVO
            </div>
          )}
        </div>

        <div className="absolute bottom-4 inset-x-5 z-10">
          <h3 className="text-2xl font-black text-white leading-tight drop-shadow-xl tracking-tight">
            {offer.title}
          </h3>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex flex-col flex-1 bg-white relative">
        <p className="text-sm text-slate-500 mb-6 line-clamp-2 font-medium leading-relaxed">
          {offer.description || "Aprovechá esta promoción exclusiva por tiempo limitado."}
        </p>

        <div className="mt-auto bg-slate-50/80 border border-slate-100 rounded-2xl p-4 mb-6 space-y-4">
          <div className="text-xs text-slate-700 leading-relaxed font-medium">
            {isBundle && offer.exclusiveProduct ? (
              <>
                Llevate <span className="text-primary font-bold">{offer.exclusiveProduct.title}</span>{" "}
                {offer.discountPercentage === 100 ? (
                  <span className="text-red-600 font-black">TOTALMENTE GRATIS</span>
                ) : (
                  <>con un <span className="text-red-600 font-black">{offer.discountPercentage}% de descuento</span></>
                )}
              </>
            ) : isBundle ? (
              <>Combo especial con <span className="text-red-600 font-black">{offer.discountPercentage}% de descuento</span> incluido.</>
            ) : isVolume ? (
              <>Llevando <span className="text-primary font-black">{offer.buyQuantity}</span>, pagás solo <span className="text-red-600 font-black">{offer.payQuantity}</span>.</>
            ) : (
              <>Descuento directo del <span className="text-red-600 font-black">{offer.discountPercentage}%</span> ya aplicado.</>
            )}
          </div>

          <div className="flex -space-x-2.5 pt-1 overflow-hidden">
            {offer.products.slice(0, 5).map((p, i) => (
              <div key={p.id} className="relative w-9 h-9 rounded-full border-2 border-white shadow-sm overflow-hidden" style={{ zIndex: 10 - i }}>
                <Image src={p.images[0] || "/file.svg"} alt={p.title} fill className="object-cover" />
              </div>
            ))}
            {offer.products.length > 5 && (
              <div className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-600 shadow-sm z-0">
                +{offer.products.length - 5}
              </div>
            )}
          </div>
        </div>

        <Link
          href={`/oferta/${offer.id}`}
          className="w-full flex items-center justify-center bg-slate-900 hover:bg-primary text-white py-3.5 rounded-2xl text-sm font-bold transition-all shadow-lg active:scale-[0.98] group/btn"
        >
          Explorar Oferta 
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
