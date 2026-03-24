"use client";

import { UseFormRegister, FieldErrors, UseFormWatch } from "react-hook-form";
import { cn } from "@/lib/utils";
import { DollarSign, TrendingUp, BarChart3, Info } from "lucide-react";
import { useMemo } from "react";

interface Props {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  selectedCategory: string;
  categories: { id: string; label: string }[];
  watch: UseFormWatch<any>;
}

export const ProductBasicInfo = ({ register, errors, selectedCategory, categories, watch }: Props) => {
  const price = watch("price") || 0;
  const costPrice = watch("costPrice") || 0;

  const financeStats = useMemo(() => {
    const profit = price - costPrice;
    const margin = costPrice > 0 ? (profit / costPrice) * 100 : 0;
    return {
      profit,
      margin: margin.toFixed(1),
      isLow: margin < 20,
      isGood: margin >= 40
    };
  }, [price, costPrice]);

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
          <Info className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Información General</h2>
      </div>
      
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Título del Producto</label>
          <input 
            {...register("title", { required: true })} 
            placeholder="Ej: Remera Algodón Premium"
            className={cn("w-full px-5 py-4 border-2 rounded-2xl text-lg font-bold transition-all outline-none focus:border-blue-500 bg-slate-50 focus:bg-white", { "border-red-500": errors.title, "border-slate-100": !errors.title })} 
          />
        </div>

        {/* Sección Financiera Profesional */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 relative">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest flex items-center gap-1.5">
              <DollarSign className="w-3 h-3" /> Costo Proveedor
            </label>
            <input 
              type="number" 
              {...register("costPrice", { required: true, min: 0, valueAsNumber: true })} 
              className="w-full px-5 py-3 border-2 border-slate-200 rounded-xl font-bold bg-white focus:border-slate-900 transition-all outline-none" 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-blue-600 tracking-widest flex items-center gap-1.5">
              <TrendingUp className="w-3 h-3" /> Precio Venta Público
            </label>
            <input 
              type="number" 
              {...register("price", { required: true, min: 1, valueAsNumber: true })} 
              className="w-full px-5 py-3 border-2 border-blue-100 rounded-xl font-black text-blue-600 bg-white focus:border-blue-500 transition-all outline-none ring-4 ring-blue-50" 
            />
          </div>

          <div className="col-span-2 flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 mt-2 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={cn("p-2 rounded-lg", financeStats.isGood ? "bg-emerald-100 text-emerald-600" : "bg-orange-100 text-orange-600")}>
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Ganancia Estimada</p>
                <p className="text-lg font-black text-slate-900 leading-none">${financeStats.profit.toLocaleString()}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Margen</p>
              <p className={cn("text-xl font-black leading-none", financeStats.isGood ? "text-emerald-500" : "text-orange-500")}>
                +{financeStats.margin}%
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Categoría Principal</label>
            <select 
              {...register("category", { required: true })} 
              className="w-full px-5 py-3 border-2 border-slate-100 rounded-xl font-bold bg-slate-50 outline-none focus:border-blue-500 transition-all cursor-pointer"
            >
              {categories.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Stock Actual</label>
            <input 
              type="number" 
              {...register("stock", { required: true, min: 0, valueAsNumber: true })} 
              className="w-full px-5 py-3 border-2 border-slate-100 rounded-xl font-bold bg-slate-50 outline-none focus:border-blue-500 transition-all" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-black uppercase text-slate-400 tracking-widest ml-1">Descripción del Catálogo</label>
          <textarea 
            {...register("description", { required: true })} 
            rows={3} 
            placeholder="Describe las características principales para tus clientes..."
            className="w-full px-5 py-4 border-2 border-slate-100 rounded-2xl font-medium transition-all outline-none focus:border-blue-500 bg-slate-50 focus:bg-white" 
          />
        </div>
      </div>
    </div>
  );
};
