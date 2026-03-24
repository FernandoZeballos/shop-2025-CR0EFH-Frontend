"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { X, Save, ImagePlus, TrendingUp, DollarSign, Smartphone, CheckCircle2, ArrowUpRight, Tags, Ruler, User2, Weight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScannedProduct } from "@/admin/interfaces/scanner.schema";
import { cn } from "@/lib/utils";
import { CameraModal } from "@/components/custom/CameraModal";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

interface Props {
  product: ScannedProduct;
  onUpdate: (updated: ScannedProduct) => void;
  onSaveIndividual: (product: ScannedProduct) => void;
  isSaving: boolean;
}

const categories = [
  { id: "ropa", label: "Ropa e Indumentaria" },
  { id: "cosmetica", label: "Cosmética" },
  { id: "regalos", label: "Regalos Personalizados" },
  { id: "impresiones", label: "Impresiones y Librería" },
];

const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const availableUnits = [
  { id: "u", label: "Unidades (u)" },
  { id: "kg", label: "Kilogramos (kg)" },
  { id: "g", label: "Gramos (g)" },
  { id: "L", label: "Litros (L)" },
];

export const DraftProductEditor = ({ product, onUpdate, onSaveIndividual, isSaving }: Props) => {
  const [dragActive, setDragActive] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  const stats = useMemo(() => {
    if (!product) return { profit: 0, margin: "0", isGoodMargin: false, isLowMargin: false };

    const cost = Number(product.costPrice) || 0;
    const retail = Number(product.retailPrice) || 0;
    const profit = retail - cost;
    const margin = cost > 0 ? (profit / cost) * 100 : 0;
    
    return {
      profit: profit > 0 ? profit : 0,
      margin: margin.toFixed(1),
      isGoodMargin: margin >= 35,
      isLowMargin: margin < 20,
    };
  }, [product?.costPrice, product?.retailPrice]);

  if (!product) return null;

  const toggleSize = (size: string) => {
    const current = product.sizes || [];
    const updated = current.includes(size) ? current.filter(s => s !== size) : [...current, size];
    onUpdate({ ...product, sizes: updated });
  };

  const handleCapture = (file: File) => {
    onUpdate({ ...product, files: [...(product.files || []), file] });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      onUpdate({ ...product, files: [...(product.files || []), ...newFiles] });
    }
  };

  return (
    <div className="bg-white h-full rounded-[2.5rem] border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-700 ease-out">
      {/* Banner de Rentabilidad */}
      <div className={cn(
        "p-8 pb-12 transition-colors duration-500",
        stats.isGoodMargin ? "bg-emerald-600" : stats.isLowMargin ? "bg-rose-600" : "bg-slate-900"
      )}>
        <div className="flex justify-between items-start text-white">
          <div className="space-y-2">
            <div className="flex items-center gap-2 opacity-80">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Panel de Verificación</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight leading-none">
              {product.title || "Nuevo Producto"}
            </h2>
            <Badge className="bg-white/20 hover:bg-white/30 border-none text-white font-bold px-3 py-1 rounded-lg">
              {stats.isGoodMargin ? "Rentabilidad Alta" : "Revisar Margen"}
            </Badge>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-[2rem] p-6 border border-white/10 flex flex-col items-end min-w-[140px]">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Margen Real</span>
            <div className="flex items-center gap-1">
              <span className="text-3xl font-black">+{stats.margin}%</span>
              <ArrowUpRight className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Cuerpo del Editor */}
      <div className="flex-1 overflow-y-auto -mt-8 bg-white rounded-t-[2.5rem] p-8 space-y-10 custom-scrollbar">
        
        {/* Card de Precios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50 p-8 rounded-[2rem] border border-slate-100 relative">
          <div className="space-y-3">
            <Label className="text-xs font-black uppercase text-slate-500 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300" /> Costo Directo
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400">$</span>
              <Input 
                type="number" 
                value={product.costPrice ?? 0} 
                onChange={e => onUpdate({...product, costPrice: Number(e.target.value)})} 
                className="h-14 pl-10 font-black text-lg rounded-2xl bg-white" 
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-xs font-black uppercase text-blue-600 flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Precio de Venta
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-blue-300">$</span>
              <Input 
                type="number" 
                value={product.retailPrice ?? 0} 
                onChange={e => onUpdate({...product, retailPrice: Number(e.target.value)})} 
                className="h-14 pl-10 font-black text-lg rounded-2xl bg-white ring-4 ring-blue-50/50 focus:ring-blue-100" 
              />
            </div>
          </div>
        </div>

        {/* Información Básica y Categoría */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <Label className="text-xs font-black uppercase text-slate-400 tracking-wider">Nombre del Producto</Label>
            <Input 
              value={product.title ?? ""} 
              onChange={e => onUpdate({...product, title: e.target.value})} 
              className="h-14 text-lg font-bold rounded-2xl"
            />
          </div>
          
          <div className="space-y-3">
            <Label className="text-xs font-black uppercase text-slate-400 tracking-wider flex items-center gap-2">
              <Tags className="w-3 h-3" /> Categoría
            </Label>
            <Select 
              value={product.category} 
              onValueChange={(val) => onUpdate({...product, category: val})}
            >
              <SelectTrigger className="h-14 rounded-2xl border-slate-200 bg-white font-bold">
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent className="rounded-2xl shadow-2xl">
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Especificaciones Dinámicas (Talles/Género o Unidades) */}
        <div className="p-8 bg-blue-50/30 rounded-[2rem] border border-blue-100 space-y-6">
          <div className="flex items-center gap-2 text-blue-600 mb-2">
            <Tags className="w-4 h-4" />
            <span className="text-[10px] font-black uppercase tracking-widest">Especificaciones</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {product.category === "ropa" ? (
              <>
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase text-slate-500 flex items-center gap-2">
                    <Ruler className="w-3 h-3" /> Talles Disponibles
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map(size => (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-xs font-black transition-all border-2",
                          product.sizes?.includes(size) 
                            ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200" 
                            : "bg-white border-slate-200 text-slate-400 hover:border-blue-200"
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <Label className="text-xs font-black uppercase text-slate-500 flex items-center gap-2">
                    <User2 className="w-3 h-3" /> Género
                  </Label>
                  <Select value={product.gender} onValueChange={(val) => onUpdate({...product, gender: val})}>
                    <SelectTrigger className="h-12 rounded-xl bg-white">
                      <SelectValue placeholder="Género" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="unisex">Unisex</SelectItem>
                      <SelectItem value="men">Hombre</SelectItem>
                      <SelectItem value="women">Mujer</SelectItem>
                      <SelectItem value="kid_boy">Niño</SelectItem>
                      <SelectItem value="kid_girl">Niña</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            ) : (
              <div className="space-y-4 col-span-2">
                <Label className="text-xs font-black uppercase text-slate-500 flex items-center gap-2">
                  <Weight className="w-3 h-3" /> Unidad de Venta
                </Label>
                <div className="flex flex-wrap gap-3">
                  {availableUnits.map(unit => (
                    <button
                      key={unit.id}
                      onClick={() => onUpdate({...product, units: [unit.id]})}
                      className={cn(
                        "px-6 py-3 rounded-2xl text-xs font-black transition-all border-2",
                        product.units?.includes(unit.id) 
                          ? "bg-slate-900 border-slate-900 text-white shadow-xl shadow-slate-200" 
                          : "bg-white border-slate-100 text-slate-400 hover:border-slate-300"
                      )}
                    >
                      {unit.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Galería Visual */}
        <div className="space-y-6">
          <Label className="text-xs font-black uppercase text-slate-400 tracking-wider">Galería de Fotos</Label>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <div 
                className={cn(
                  "border-2 border-dashed rounded-[2rem] p-10 text-center transition-all h-full flex flex-col items-center justify-center cursor-pointer",
                  dragActive ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-slate-50"
                )}
                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => { e.preventDefault(); setDragActive(false); if (e.dataTransfer.files) handleFileChange({ target: { files: e.dataTransfer.files } } as any); }}
              >
                <input type="file" multiple accept="image/*" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
                <ImagePlus className="h-6 w-6 text-blue-500 mb-2" />
                <span className="text-[10px] font-black text-slate-500 uppercase">Subir Fotos</span>
              </div>
            </div>
            <Button onClick={() => setIsCameraOpen(true)} variant="outline" className="h-auto aspect-square w-32 rounded-[2rem] flex flex-col gap-2 bg-white">
              <Smartphone className="w-6 h-6 text-blue-600" />
              <span className="text-[10px] font-black uppercase">Cámara</span>
            </Button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {product.files?.map((file, idx) => (
              <div key={idx} className="relative aspect-square rounded-2xl overflow-hidden border group shadow-md">
                <Image src={URL.createObjectURL(file)} alt="Preview" fill className="object-cover group-hover:scale-110 transition-transform" />
                <button onClick={() => {
                  const nf = [...(product.files || [])];
                  nf.splice(idx, 1);
                  onUpdate({...product, files: nf});
                }} className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Acciones */}
      <div className="p-8 border-t border-slate-100 bg-white flex gap-4">
        <Button onClick={() => onSaveIndividual(product)} disabled={isSaving} className="flex-1 h-16 rounded-[1.5rem] text-xl font-black shadow-2xl shadow-blue-500/40 bg-blue-600 hover:bg-blue-700">
          {isSaving ? "GUARDANDO..." : "CONFIRMAR INGRESO"}
          <Save className="w-6 h-6 ml-3" />
        </Button>
      </div>

      <CameraModal isOpen={isCameraOpen} onClose={() => setIsCameraOpen(false)} onCapture={handleCapture} />
    </div>
  );
};
