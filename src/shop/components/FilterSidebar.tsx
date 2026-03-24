"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  LayoutGrid,
  Tag,
  Layers,
  SlidersHorizontal,
  Shirt,
  Sparkles,
  Gift,
  Printer,
} from "lucide-react";
import { useOffersStore } from "@/shop/store/offers/offers.store";

export const FilterSidebar = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const { offers } = useOffersStore();
  const isOffersEnabled = offers.length > 0;

  const currentUnits = searchParams?.get("units")?.split(",") || [];
  const currentPrice = searchParams?.get("price") || "any";
  const currentSizes = searchParams?.get("sizes")?.split(",") || [];
  const currentGenders = searchParams?.get("gender")?.split(",") || [];

  const isRopaCategory = pathname.includes("/category/ropa");

  const handleUnitChange = (unit: string) => {
    const newUnits = currentUnits.includes(unit)
      ? currentUnits.filter((u) => u !== unit)
      : [...currentUnits, unit];

    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("page", "1");
    if (newUnits.length > 0) {
      params.set("units", newUnits.join(","));
    } else {
      params.delete("units");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleFilterChange = (
    key: string,
    value: string,
    currentArray: string[],
  ) => {
    const newArray = currentArray.includes(value)
      ? currentArray.filter((v) => v !== value)
      : [...currentArray, value];

    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("page", "1");
    if (newArray.length > 0) {
      params.set(key, newArray.join(","));
    } else {
      params.delete(key);
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handlePriceChange = (price: string) => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("page", "1");
    if (price !== "any") {
      params.set("price", price);
    } else {
      params.delete("price");
    }
    router.replace(`${pathname}?${params.toString()}`);
  };

  const categories = [
    {
      id: "todos",
      label: "Todos",
      icon: LayoutGrid,
      path: "/category/todos",
    },
    ...(isOffersEnabled
      ? [
          {
            id: "ofertas",
            label: "Ofertas 🔥",
            icon: Tag,
            path: "/category/ofertas",
          },
        ]
      : []),
    {
      id: "ropa",
      label: "Ropa e Indumentaria",
      icon: Shirt,
      path: "/category/ropa",
    },
    {
      id: "cosmetica",
      label: "Cosmética y Perfumes",
      icon: Sparkles,
      path: "/category/cosmetica",
    },
    {
      id: "regalos",
      label: "Regalos Custom",
      icon: Gift,
      path: "/category/regalos",
    },
    {
      id: "impresiones",
      label: "Impresiones y Librería",
      icon: Printer,
      path: "/category/impresiones",
    },
  ];

  const units = [
    { id: "kg", label: "Kg" },
    { id: "g", label: "Gramos" },
    { id: "L", label: "Litros" },
    { id: "u", label: "Unidades" },
  ];

  const sizes = ["2", "4", "6", "8", "10", "12", "14", "16", "XS", "S", "M", "L", "XL", "XXL"];
  const adultsGender = [
    { id: "men", label: "Hombre" },
    { id: "women", label: "Mujer" },
    { id: "unisex", label: "Unisex" },
  ];
  const kidsGender = [
    { id: "kid_boy", label: "Niño" },
    { id: "kid_girl", label: "Niña" },
  ];

  return (
    <div className="w-full lg:w-72 space-y-6 bg-white/60 backdrop-blur-3xl p-6 rounded-3xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-24">
      <div className="flex items-center gap-2 mb-6 text-slate-800">
        <SlidersHorizontal className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-xl tracking-tight">Filtros</h3>
      </div>

      <div className="space-y-4">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          Categorías
        </h4>
        <div className="flex flex-col space-y-1 relative">
          {categories.map((cat) => {
            let isSelected = false;
            if (cat.id === "todos") {
              isSelected =
                pathname === "/" ||
                pathname === "/category/todos" ||
                pathname === "/category";
            } else {
              isSelected = pathname.includes(`/category/${cat.id}`);
            }

            const Icon = cat.icon;

            // Define custom colors for different categories to make it colorful
            const getColorConfig = (id: string) => {
              switch (id) {
                case "ofertas":
                  return "text-red-600 bg-red-100 border-red-200 group-hover:bg-red-500 group-hover:text-white";
                case "ropa":
                  return "text-rose-600 bg-rose-100 border-rose-200 group-hover:bg-rose-500 group-hover:text-white";
                case "cosmetica":
                  return "text-purple-600 bg-purple-100 border-purple-200 group-hover:bg-purple-500 group-hover:text-white";
                case "regalos":
                  return "text-amber-600 bg-amber-100 border-amber-200 group-hover:bg-amber-500 group-hover:text-white";
                case "impresiones":
                  return "text-cyan-600 bg-cyan-100 border-cyan-200 group-hover:bg-cyan-500 group-hover:text-white";
                default:
                  return "text-slate-600 bg-slate-100 border-slate-200 group-hover:bg-slate-800 group-hover:text-white";
              }
            };

            const colorConfig = getColorConfig(cat.id);

            return (
              <Link
                href={cat.path}
                key={cat.id}
                prefetch={true}
                className={`group flex items-center gap-3 w-full px-3 py-2.5 rounded-xl transition-all duration-300 ${
                  isSelected
                    ? "bg-slate-50 text-slate-900 font-semibold shadow-sm border border-slate-100 translate-x-1"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:translate-x-1"
                }`}
              >
                <div
                  className={`p-2 rounded-xl transition-all duration-300 shadow-sm ${
                    isSelected
                      ? "bg-primary text-white shadow-md shadow-primary/20 scale-110"
                      : `bg-white border ${colorConfig}`
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm">{cat.label}</span>
                {isSelected && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {isRopaCategory && (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
          {/* Gender */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Género (Adultos)
            </h4>
            <div className="flex flex-wrap gap-2">
              {adultsGender.map((g) => {
                const selected = currentGenders.includes(g.id);
                return (
                  <button
                    key={g.id}
                    onClick={() =>
                      handleFilterChange("gender", g.id, currentGenders)
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all border ${
                      selected
                        ? "bg-slate-800 border-slate-800 text-white shadow-md"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Género (Niños)
            </h4>
            <div className="flex flex-wrap gap-2">
              {kidsGender.map((g) => {
                const selected = currentGenders.includes(g.id);
                return (
                  <button
                    key={g.id}
                    onClick={() =>
                      handleFilterChange("gender", g.id, currentGenders)
                    }
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all border ${
                      selected
                        ? "bg-slate-800 border-slate-800 text-white shadow-md"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sizes */}
          <div className="space-y-3 pt-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Talles
            </h4>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => {
                const selected = currentSizes.includes(size);
                return (
                  <button
                    key={size}
                    onClick={() =>
                      handleFilterChange("sizes", size, currentSizes)
                    }
                    className={`w-10 h-10 flex items-center justify-center text-xs font-semibold rounded-xl transition-all border ${
                      selected
                        ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                        : "bg-white border-slate-200 text-slate-600 hover:border-primary hover:text-primary"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {(!isRopaCategory || isRopaCategory) && (
        <Separator className="bg-slate-200/60" />
      )}

      {/* Price Range */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Tag className="w-4 h-4" />
          Rango de Precio
        </h4>
        <RadioGroup
          value={currentPrice}
          className="space-y-3"
          onValueChange={handlePriceChange}
        >
          {/* Custom radio buttons to look nicer */}
          {[
            { id: "any", label: "Cualquier precio" },
            { id: "0-5000", label: "Hasta $5.000" },
            { id: "5000-15000", label: "$5.000 - $15.000" },
            { id: "15000-50000", label: "$15.000 - $50.000" },
            { id: "50000+", label: "Más de $50.000" },
          ].map((priceOption) => (
            <div
              key={priceOption.id}
              className="flex items-center space-x-3 group cursor-pointer"
              onClick={() => handlePriceChange(priceOption.id)}
            >
              <div
                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                  currentPrice === priceOption.id
                    ? "border-primary border-[6px]"
                    : "border-slate-300 group-hover:border-primary/50"
                }`}
              />
              <Label
                className={`text-sm cursor-pointer transition-colors ${
                  currentPrice === priceOption.id
                    ? "font-semibold text-slate-900"
                    : "text-slate-600 group-hover:text-slate-900"
                }`}
              >
                {priceOption.label}
              </Label>
              {/* Note: the actual RadioGroupItem is hidden but required for accessibility if we were using it purely, 
                  but here we are doing a custom UI with onClick on the wrapper */}
              <div className="hidden">
                <RadioGroupItem
                  value={priceOption.id}
                  id={`price-${priceOption.id}`}
                />
              </div>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );
};
