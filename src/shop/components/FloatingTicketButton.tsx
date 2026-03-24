"use client";

import { useEffect, useState } from "react";
import { Receipt, X } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const FloatingTicketButton = () => {
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const orderId = localStorage.getItem("last_order_id");
    if (orderId && !pathname.includes("/checkout/ticket")) {
      setLastOrderId(orderId);
      // Pequeño delay para la animación de entrada
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [pathname]);

  if (!lastOrderId || !isVisible) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] animate-in slide-in-from-right-10 fade-in duration-700">
      <div className="relative group">
        <button
          onClick={() => router.push(`/checkout/ticket/${lastOrderId}`)}
          className="flex items-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 pl-6 pr-8 py-4 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 border border-white/10 dark:border-slate-200 group"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-100 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Receipt className="w-5 h-5" />
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 leading-none mb-1">Tu Compra</p>
            <p className="text-sm font-black uppercase tracking-tight italic">Ver mi Ticket</p>
          </div>
        </button>
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setIsVisible(false);
          }}
          className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg z-10"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
