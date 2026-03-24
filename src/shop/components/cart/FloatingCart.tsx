"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/shop/store/cart/cart.store";
import { formatCurrency } from "@/lib/formatter";
import { ShoppingCart } from "lucide-react";

export const FloatingCart = () => {
  const [isMounted, setIsMounted] = useState(false);

  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const setCartOpen = useCartStore((state) => state.setCartOpen);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || totalItems === 0) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 cursor-pointer group lg:hidden"
      onClick={() => setCartOpen(true)}
    >
      <div className="bg-blue-600 group-hover:bg-blue-700 transition-colors rounded-full shadow-2xl p-4 flex items-center gap-3 text-white border-2 border-white/20">
        <div className="relative">
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border-2 border-white ring-2 ring-blue-600/20">
            {totalItems}
          </span>
        </div>
        <div className="hidden sm:block">
          <p className="font-black text-sm">{formatCurrency(totalPrice)}</p>
        </div>
      </div>
    </div>
  );
};
