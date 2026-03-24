"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getOffersStatusAction } from "@/shop/actions/get-offers-status.action";
import { Shirt, Sparkles, Gift, Printer, Flame, User, Users, Baby } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  {
    name: "Ropa e Indumentaria",
    href: "/category/ropa",
    icon: Shirt,
    color: "bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400",
  },
  {
    name: "Cosmética y Belleza",
    href: "/category/cosmetica",
    icon: Sparkles,
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400",
  },
  {
    name: "Ramos y Regalos",
    href: "/category/regalos",
    icon: Gift,
    color: "bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400",
  },
  {
    name: "Impresiones y Posters",
    href: "/category/impresiones",
    icon: Printer,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400",
  },
];

const CLOTHING_SUBCATS = [
  { name: "Hombre", href: "/category/ropa?gender=men", icon: User },
  { name: "Mujer", href: "/category/ropa?gender=women", icon: User },
  { name: "Niños", href: "/category/ropa?gender=kid_boy", icon: Baby },
  { name: "Niñas", href: "/category/ropa?gender=kid_girl", icon: Baby },
  { name: "Unisex", href: "/category/ropa?gender=unisex", icon: Users },
];

export const CategoryCircles = () => {
  const [isOffersEnabled, setIsOffersEnabled] = useState(false);

  useEffect(() => {
    getOffersStatusAction().then(setIsOffersEnabled);
  }, []);

  const allCategories = [...CATEGORIES];
  if (isOffersEnabled) {
    allCategories.unshift({
      name: "Ofertas",
      href: "/category/ofertas",
      icon: Flame,
      color: "bg-red-500 text-white shadow-red-200",
    });
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter italic">
            ¿Qué estás <span className="text-blue-600">buscando?</span>
          </h2>
          <p className="text-slate-500 font-medium italic">Explorá nuestras categorías y encontrá el producto ideal</p>
        </div>

        {/* Categorías Principales */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-16">
          {allCategories.map((cat, idx) => {
            const Icon = cat.icon;
            const isOffer = cat.name === "Ofertas";
            
            return (
              <Link
                key={cat.href}
                href={cat.href}
                className="group flex flex-col items-center gap-4 cursor-pointer animate-in fade-in zoom-in-90 duration-700 fill-mode-both"
                style={{ animationDelay: `${idx * 75}ms` }}
              >
                <div className="relative">
                  {isOffer && (
                    <div className="absolute -top-1 -right-1 z-10 w-4 h-4 bg-orange-500 rounded-full animate-ping" />
                  )}
                  <div
                    className={cn(
                      "w-20 h-20 md:w-24 md:h-24 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:-rotate-3 group-hover:shadow-2xl",
                      isOffer ? cat.color : "bg-slate-50 text-slate-600 border border-slate-100 group-hover:bg-white group-hover:border-blue-100 group-hover:text-blue-600"
                    )}
                  >
                    <Icon className={cn(
                      "w-8 h-8 md:w-10 md:h-10 transition-transform duration-500 group-hover:scale-110",
                      isOffer && "fill-current"
                    )} />
                  </div>
                </div>
                <span className="font-black text-[10px] md:text-xs text-slate-500 uppercase tracking-widest group-hover:text-slate-900 transition-colors">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Subcategorías de Ropa (Marketing Directo) */}
        <div className="bg-slate-50 rounded-[3rem] p-8 md:p-12 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Especial Ropa</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8">
              {CLOTHING_SUBCATS.map((sub, idx) => {
                const Icon = sub.icon;
                return (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="group relative bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 flex flex-col items-center gap-4 text-center animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-black text-slate-900 uppercase tracking-tight text-sm">{sub.name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Colección</p>
                    </div>
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <User className="w-3 h-3 rotate-45 text-blue-600" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
