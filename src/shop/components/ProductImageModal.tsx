"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X, ChevronLeft, ChevronRight, ShoppingCart, Info } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Product } from "@/interfaces/product.interface";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "./cart/AddToCartButton";

interface Props {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProductImageModal = ({ product, open, onOpenChange }: Props) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const images = product.images.length > 0 ? product.images : ["/placeholder.svg"];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-[100] animate-in fade-in duration-300" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-5xl max-h-[90vh] bg-white dark:bg-slate-900 rounded-[2rem] shadow-2xl z-[101] overflow-hidden outline-none animate-in zoom-in-95 fade-in duration-300">
          <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
            {/* Galería de Imágenes */}
            <div className="relative flex-1 bg-slate-50 dark:bg-slate-800 flex items-center justify-center p-4 min-h-[350px] md:min-h-[500px]">
              <div className="relative w-full h-full aspect-square md:aspect-auto">
                <Image
                  src={images[activeImageIndex]}
                  alt={product.title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/40 transition-all z-10"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center hover:bg-white/40 transition-all z-10"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                  
                  {/* Thumbnails dots */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIndex(i)}
                        className={cn(
                          "w-2.5 h-2.5 rounded-full transition-all border border-white/50",
                          i === activeImageIndex ? "bg-white w-6" : "bg-white/30"
                        )}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Detalles del Producto */}
            <div className="w-full md:w-[400px] p-8 md:p-12 overflow-y-auto bg-white dark:bg-slate-900 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600 mb-2">
                    {product.category}
                  </div>
                  <Dialog.Title className="text-3xl font-black text-slate-900 dark:text-white leading-tight uppercase italic">
                    {product.title}
                  </Dialog.Title>
                </div>
                <Dialog.Close asChild>
                  <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
                    <X className="w-6 h-6" />
                  </button>
                </Dialog.Close>
              </div>

              <div className="space-y-6 flex-1">
                <div className="flex items-center gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Precio</span>
                    <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tighter">
                      ${product.price.toLocaleString("es-AR")}
                    </span>
                  </div>
                  {product.isOnOffer && product.discountPercentage > 0 && (
                    <div className="bg-rose-600 text-white text-[10px] font-black px-3 py-1.5 rounded-xl shadow-lg">
                      {product.discountPercentage}% OFF
                    </div>
                  )}
                </div>

                <div className="py-6 border-y border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                      {product.description || "Este producto no tiene una descripción detallada por el momento, pero te aseguramos la mejor calidad y estilo en cada detalle."}
                    </p>
                  </div>

                  {product.sizes.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Talles Disponibles</span>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size) => (
                          <span key={size} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {size}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 space-y-4">
                  <AddToCartButton product={product} />
                  <p className="text-[10px] text-center text-slate-400 font-medium uppercase tracking-widest">
                    Envío gratis en compras superiores a $50.000
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
