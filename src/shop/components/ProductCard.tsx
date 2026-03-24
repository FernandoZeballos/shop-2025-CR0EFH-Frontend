"use client";

import type { Product } from "@/interfaces/product.interface";
import { AddToCartButton } from "./cart/AddToCartButton";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { CATEGORY_LABELS } from "@/interfaces/product.interface";
import { useState } from "react";
import { ProductImageModal } from "./ProductImageModal";
import { Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
  hideAddToCart?: boolean;
}

export const ProductCard = ({
  product,
  hideAddToCart = false,
}: ProductCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { 
    id, 
    title: name, 
    price = 0, 
    images, 
    category, 
    stock = 0, 
    discountPercentage = 0, 
    isOnOffer = false 
  } = product;

  const image = images[0] || "/placeholder.svg";
  const safePrice = Number(price) || 0;
  const hasDiscount = isOnOffer && discountPercentage > 0;
  const discountedPrice = hasDiscount
    ? safePrice * (1 - discountPercentage / 100)
    : safePrice;
  const isLowStock = stock > 0 && stock < 5;
  const isOutOfStock = stock === 0;

  return (
    <>
      <div 
        onClick={() => setIsModalOpen(true)}
        className={cn(
          "group bg-white dark:bg-slate-800 rounded-[2rem] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border relative",
          isOutOfStock ? "border-red-50 opacity-90 grayscale-[0.3]" : "border-slate-100 cursor-pointer"
        )}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-slate-50">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={cn(
              "object-cover transition-transform duration-1000 ease-in-out",
              !isOutOfStock && "group-hover:scale-110"
            )}
          />

          {/* Elegant Gradient Overlay on Hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-full border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
               <Eye className="w-6 h-6 text-white" />
            </div>
            <span className="absolute bottom-24 text-white text-[10px] font-black uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
              Ver Detalles
            </span>
          </div>

          {/* Category Badge */}
          {category && (
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 text-[9px] font-black px-3 py-1.5 rounded-xl shadow-lg uppercase tracking-widest z-10">
              {CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS] || category}
            </div>
          )}

          {/* Badges Container */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 items-end z-10">
            {isOutOfStock ? (
              <div className="bg-slate-900 border border-white/20 text-white text-[10px] font-black px-4 py-2 rounded-xl shadow-2xl uppercase tracking-[0.2em]">
                Agotado
              </div>
            ) : (
              <>
                {hasDiscount && (
                  <div className="bg-rose-600 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-xl animate-in zoom-in duration-500">
                    {discountPercentage}% OFF
                  </div>
                )}
                {isLowStock && (
                  <div className="bg-amber-500 text-white text-[9px] font-black px-3 py-1.5 rounded-xl shadow-xl animate-pulse uppercase tracking-tighter">
                    Últimas {stock} unidades
                  </div>
                )}
              </>
            )}
          </div>

          {/* Floating Add to Cart Button */}
          {!hideAddToCart && (
            <div 
              className="absolute bottom-6 left-0 right-0 flex justify-center translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out px-6 z-20"
              onClick={(e) => e.stopPropagation()} // Prevent modal from opening when clicking add to cart
            >
              <div className="w-full shadow-2xl shadow-blue-500/40">
                {isOutOfStock ? (
                  <div className="w-full bg-slate-900/90 backdrop-blur-md text-white text-[10px] font-black py-4 rounded-2xl text-center cursor-not-allowed uppercase tracking-widest border border-white/10">
                    Sin Stock
                  </div>
                ) : (
                  <AddToCartButton
                    product={product}
                  />
                )}
              </div>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col grow">
          <h3 className="font-black text-slate-900 dark:text-slate-100 text-lg leading-tight mb-2 line-clamp-2 uppercase tracking-tight group-hover:text-blue-600 transition-colors">
            {name}
          </h3>

          <div className="text-[9px] text-slate-400 mb-4 font-black uppercase tracking-[0.2em] flex flex-wrap gap-2">
             {product.units.length > 0 && <span className="bg-slate-50 dark:bg-slate-900/50 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-700">{product.units.join(" · ")}</span>}
             {product.sizes.length > 0 && <span className="bg-slate-50 dark:bg-slate-900/50 px-2 py-0.5 rounded-md border border-slate-100 dark:border-slate-700">{product.sizes.join(" · ")}</span>}
          </div>

          <div className="mt-auto flex items-end justify-between pt-4 border-t border-slate-50 dark:border-slate-700">
            <div className="flex flex-col">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Precio</p>
              {hasDiscount ? (
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-rose-600 leading-none">
                    ${Math.round(discountedPrice).toLocaleString("es-AR")}
                  </span>
                  <span className="text-sm text-slate-300 line-through font-bold">
                    ${safePrice.toLocaleString("es-AR")}
                  </span>
                </div>
              ) : (
                <span className={cn("text-2xl font-black leading-none", isOutOfStock ? "text-slate-400" : "text-slate-900 dark:text-white")}>
                  ${safePrice.toLocaleString("es-AR")}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <ProductImageModal 
        product={product}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </>
  );
};
