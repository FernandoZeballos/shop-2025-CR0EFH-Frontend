"use client";

import { useForm } from "react-hook-form";
import {
  Percent,
  Calendar,
  Zap,
  X,
  Search,
  Sparkles,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAdminProducts } from "@/admin/hooks/useAdminProducts";
import { useState, useMemo, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useFormPersistence } from "@/utils/hooks/use-form-persistence";

interface OfferFormValues {
  title: string;
  description: string;
  discountPercentage: number;
  offerType: "discount" | "volume" | "bundle";
  buyQuantity?: number;
  payQuantity?: number;
  startDate?: string;
  endDate?: string;
  productIds: string[];
  exclusiveProductId?: string;
  isFeatured: boolean;
}

interface Props {
  onSubmit: (data: Record<string, unknown>) => void;
  isPending: boolean;
  initialData?: OfferFormValues;
}

const QUICK_CATEGORIES = [
  { id: "ropa", label: "Ropa" },
  { id: "cosmetica", label: "Cosmética" },
  { id: "regalos", label: "Regalos" },
  { id: "impresiones", label: "Impresiones" },
];

export const OfferForm = ({ onSubmit, isPending, initialData }: Props) => {
  const { data: productsData, isLoading: isLoadingProducts } =
    useAdminProducts(1000);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    initialData?.productIds || [],
  );
  const [giftProductId, setGiftProductId] = useState<string | null>(
    initialData?.exclusiveProductId || null,
  );

  const { register, handleSubmit, watch, setValue, reset } =
    useForm<OfferFormValues>({
      defaultValues: initialData || {
        offerType: "discount",
        discountPercentage: 0,
        productIds: [],
        isFeatured: false,
        startDate: format(new Date(), "yyyy-MM-dd"),
      },
    });

  const { clearStorage } = useFormPersistence({
    key: "form-offer-new",
    setValue,
    watch,
  });

  const offerType = watch("offerType");
  const isFeatured = watch("isFeatured");

  // Efecto para sincronizar datos de edición
  useEffect(() => {
    if (initialData) {
      reset(initialData);
      setSelectedProducts(initialData.productIds);
      if (initialData.exclusiveProductId) {
        setGiftProductId(initialData.exclusiveProductId);
      }
    }
  }, [initialData, reset]);

  // Sincronización para persistencia (solo en modo creación)
  const persistedProductIds = watch("productIds");
  useEffect(() => {
    if (
      !initialData &&
      persistedProductIds &&
      persistedProductIds.length !== selectedProducts.length
    ) {
      setSelectedProducts(persistedProductIds);
    }
  }, [persistedProductIds, initialData, selectedProducts.length]);

  const filteredProducts = useMemo(() => {
    if (!productsData?.products) return [];
    return productsData.products.filter((p) => {
      const titleMatch = p.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const categoryMatch =
        activeCategory === "all" ||
        p.category?.toLowerCase().includes(activeCategory.toLowerCase());
      return titleMatch && categoryMatch;
    });
  }, [productsData, searchTerm, activeCategory]);

  const groupedProducts = useMemo(() => {
    const groups: Record<string, typeof filteredProducts> = {};
    filteredProducts.forEach((p) => {
      const cat = p.category || "General";
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(p);
    });
    return groups;
  }, [filteredProducts]);

  const handleProductToggle = (productId: string) => {
    const updated = selectedProducts.includes(productId)
      ? selectedProducts.filter((id) => id !== productId)
      : [...selectedProducts, productId];

    setSelectedProducts(updated);
    setValue("productIds", updated);
  };

  const onSubmitFromForm = (data: OfferFormValues) => {
    const payload: Record<string, unknown> = {
      title: data.title,
      description: data.description || "",
      offerType: data.offerType,
      isFeatured: data.isFeatured,
      startDate: data.startDate
        ? new Date(data.startDate).toISOString()
        : undefined,
      endDate: data.endDate ? new Date(data.endDate).toISOString() : undefined,
      productIds: selectedProducts,
    };

    if (data.offerType === "discount") {
      payload.discountPercentage = Number(data.discountPercentage) || 0;
      payload.buyQuantity = null;
      payload.payQuantity = null;
    } else if (data.offerType === "volume") {
      payload.discountPercentage = 0;
      payload.buyQuantity = Number(data.buyQuantity) || 1;
      payload.payQuantity = Number(data.payQuantity) || 1;
    } else {
      payload.discountPercentage = 0;
      payload.exclusiveProductId = giftProductId;
    }

    onSubmit(payload);
    if (!initialData) clearStorage();
  };

  if (isLoadingProducts) {
    return (
      <div className="py-32 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
          Sincronizando Catálogo...
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmitFromForm)}
      className="space-y-8 pb-10 px-2 animate-in fade-in duration-500"
    >
      <div className="space-y-6">
        <div className="grid gap-6">
          <div className="grid gap-2">
            <Label className="text-[10px] font-black uppercase text-slate-400 tracking-widest ml-1">
              Título de la Campaña
            </Label>
            <Input
              {...register("title", { required: true })}
              placeholder="Ej: ESPECIAL FIN DE SEMANA"
              className="h-14 rounded-2xl border-slate-200 font-bold text-lg focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Inicio
              </label>
              <input
                type="date"
                {...register("startDate")}
                className="w-full px-5 py-3 border-2 border-slate-100 rounded-xl font-bold bg-slate-50 outline-none focus:border-blue-500 transition-all"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-[10px] font-black uppercase text-slate-400 ml-1 flex items-center gap-1">
                <Calendar className="w-3 h-3" /> Fin
              </label>
              <input
                type="date"
                {...register("endDate")}
                className="w-full px-5 py-3 border-2 border-slate-100 rounded-xl font-bold bg-slate-50 outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl shadow-slate-900/20">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-black uppercase tracking-widest text-blue-100">
              Beneficio
            </h3>
          </div>

          <Select
            onValueChange={(val: OfferFormValues["offerType"]) =>
              setValue("offerType", val)
            }
            value={offerType}
          >
            <SelectTrigger className="rounded-2xl h-14 bg-white/10 border-white/10 text-white font-bold">
              <SelectValue placeholder="Seleccioná la lógica" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl shadow-2xl">
              <SelectItem value="discount">🔥 Descuento Directo (%)</SelectItem>
              <SelectItem value="volume">
                📦 Promoción por Cantidad (3x2, 2x1...)
              </SelectItem>
              <SelectItem value="bundle">💎 Pack Especial (Regalo)</SelectItem>
            </SelectContent>
          </Select>

          {offerType === "discount" && (
            <div className="flex items-center gap-6 animate-in zoom-in duration-300">
              <div className="relative flex-1">
                <Percent className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-400" />
                <Input
                  type="number"
                  {...register("discountPercentage")}
                  className="h-20 pl-14 rounded-[1.5rem] font-black text-4xl bg-white/5 border-white/10 text-blue-400 focus:bg-white/10"
                />
              </div>
              <p className="text-xs font-bold text-white/40 leading-relaxed max-w-[150px]">
                Se aplicará el % sobre el precio de lista.
              </p>
            </div>
          )}

          {offerType === "volume" && (
            <div className="flex items-center justify-center gap-6 animate-in zoom-in duration-300">
              <div className="text-center space-y-2">
                <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">
                  Llevas
                </p>
                <Input
                  type="number"
                  {...register("buyQuantity")}
                  className="h-16 w-24 text-center rounded-2xl font-black text-2xl bg-white/5 border-white/10"
                />
              </div>
              <X className="w-8 h-8 text-white/20 mt-6" strokeWidth={3} />
              <div className="text-center space-y-2">
                <p className="text-[10px] font-black opacity-40 uppercase tracking-widest">
                  Pagas
                </p>
                <Input
                  type="number"
                  {...register("payQuantity")}
                  className="h-16 w-24 text-center rounded-2xl font-black text-2xl bg-blue-500 border-none shadow-lg shadow-blue-500/20"
                />
              </div>
            </div>
          )}

          {offerType === "bundle" && (
            <div className="space-y-4 animate-in zoom-in duration-300">
              <p className="text-xs font-bold text-white/60">
                Al comprar los productos elegidos abajo, regalar:
              </p>
              <Select
                onValueChange={(val) => setGiftProductId(val)}
                value={giftProductId || ""}
              >
                <SelectTrigger className="h-14 rounded-2xl bg-emerald-500 border-none text-white font-black shadow-lg shadow-emerald-500/20">
                  <SelectValue placeholder="Elegir producto de regalo" />
                </SelectTrigger>
                <SelectContent className="max-h-60 rounded-2xl">
                  {productsData?.products.map((p) => (
                    <SelectItem key={p.id} value={p.id}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div
            className={cn(
              "p-6 rounded-3xl border-2 transition-all duration-500",
              isFeatured
                ? "bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border-blue-500/50 shadow-lg shadow-blue-500/10"
                : "bg-white/5 border-white/5 hover:bg-white/10",
            )}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                    isFeatured
                      ? "bg-blue-500 text-white animate-pulse"
                      : "bg-white/10 text-white/40",
                  )}
                >
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-black uppercase tracking-tighter text-sm text-white">
                    Destacar en Portada
                  </p>
                  <p className="text-[10px] font-medium text-white/40">
                    Esta oferta será el Hero Banner del sitio.
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                {...register("isFeatured")}
                className="w-6 h-6 rounded-lg border-2 border-white/20 bg-transparent checked:bg-blue-500 transition-all cursor-pointer accent-blue-500"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
              Productos Vinculados
            </h3>
            <Badge className="bg-blue-50 text-blue-600 border-blue-100 font-black">
              {selectedProducts.length}
            </Badge>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Buscar productos para vincular..."
              className="pl-11 h-12 rounded-2xl border-slate-100 bg-slate-50/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-2 py-1">
            <button
              type="button"
              onClick={() => setActiveCategory("all")}
              className={cn(
                "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all border",
                activeCategory === "all"
                  ? "bg-slate-900 text-white border-slate-900 shadow-md"
                  : "bg-white text-slate-400 border-slate-100 hover:border-slate-200",
              )}
            >
              Todos
            </button>
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all border",
                  activeCategory === cat.id
                    ? "bg-blue-600 text-white border-blue-600 shadow-md"
                    : "bg-white text-slate-400 border-slate-100 hover:border-slate-200",
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="max-h-[400px] overflow-y-auto border border-slate-50 rounded-[2rem] p-4 bg-white space-y-6 custom-scrollbar shadow-inner">
            {Object.keys(groupedProducts).length === 0 ? (
              <div className="py-10 text-center text-slate-300 text-xs font-bold uppercase tracking-widest italic">
                No hay resultados
              </div>
            ) : (
              Object.entries(groupedProducts).map(([category, products]) => (
                <div key={category} className="space-y-3">
                  <div className="flex items-center gap-2 px-2">
                    <div className="w-1.5 h-4 bg-slate-900 rounded-full" />
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-900">
                      {category}
                    </h4>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleProductToggle(product.id)}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all border",
                          selectedProducts.includes(product.id)
                            ? "bg-blue-50 border-blue-200 shadow-md ring-2 ring-blue-50"
                            : "bg-white border-transparent hover:bg-slate-50",
                        )}
                      >
                        <div
                          className={cn(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                            selectedProducts.includes(product.id)
                              ? "bg-blue-600 border-blue-600 shadow-sm"
                              : "border-slate-200",
                          )}
                        >
                          {selectedProducts.includes(product.id) && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-bold text-slate-800 tracking-tight">
                            {product.title}
                          </p>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                            ${product.price}
                          </p>
                        </div>
                        {product.isOnOffer && (
                          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="pt-6">
        <Button
          disabled={isPending || selectedProducts.length === 0}
          className="w-full h-20 rounded-[2rem] font-black text-2xl bg-blue-600 shadow-2xl shadow-blue-500/40 hover:bg-blue-700 hover:-translate-y-1 transition-all"
        >
          {isPending ? <Loader2 className="w-6 h-6 animate-spin mr-3" /> : null}
          {initialData ? "GUARDAR CAMBIOS" : "ACTIVAR PROMOCIÓN"}
        </Button>
      </div>
    </form>
  );
};
