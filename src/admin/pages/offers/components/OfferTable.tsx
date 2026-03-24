"use client";

import { Trash2, Power, PowerOff, Gift, Package, Tag as TagIcon, Calendar, Clock, Image as ImageIcon, AlertCircle, Sparkles, Star, Pencil } from "lucide-react";
import { Offer } from "@/shop/interfaces/offer.schema";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { toast } from "sonner";

interface Props {
  offers: Offer[];
  onToggle: (id: string, active: boolean) => void;
  onDelete: (id: string) => void;
  onToggleFeatured?: (id: string, featured: boolean) => void;
  isMutating: boolean;
}

export const OfferTable = ({ offers, onToggle, onDelete, onToggleFeatured, isMutating }: Props) => {
  
  const getOfferStatus = (offer: Offer) => {
// ... (rest of getOfferStatus remains same)
    const now = new Date();
    const isExpired = offer.endDate && new Date(offer.endDate) < now;

    if (!offer.active) {
      return { 
        label: isExpired ? "VENCIDA (PAUSA)" : "PAUSADA", 
        color: "bg-slate-100 text-slate-500",
        isExpired 
      };
    }
    
    if (offer.startDate && new Date(offer.startDate) > now) 
      return { label: "PROGRAMADA", color: "bg-blue-100 text-blue-600", isExpired: false };
    
    if (isExpired) 
      return { label: "VENCIDA", color: "bg-rose-100 text-rose-600 border-rose-200", isExpired: true };
    
    return { label: "ACTIVA", color: "bg-emerald-100 text-emerald-600 shadow-sm shadow-emerald-100", isExpired: false };
  };

  const handleToggle = (offer: Offer) => {
    const status = getOfferStatus(offer);
    
    if (!offer.active && status.isExpired) {
      toast.warning("Campaña con fecha vencida", {
        description: "Para activar esta oferta, primero debes extender la fecha de finalización.",
        action: {
          label: "Editar Fecha",
          onClick: () => console.log("Redirigir a edición de fecha") // TODO: Implementar edición rápida
        }
      });
      return;
    }
    
    onToggle(offer.id, !offer.active);
  };

  const formatDateLabel = (dateStr?: string) => {
    if (!dateStr) return "Sin fecha";
    return format(new Date(dateStr), "dd/MM/yyyy", { locale: es });
  };

  return (
    <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden animate-in fade-in duration-700">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Campaña y Productos</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estrategia</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Beneficio</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Vigencia</th>
              <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Estado</th>
              <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Gestión</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {offers.map((offer) => {
              const status = getOfferStatus(offer);
              const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

              return (
                <tr key={offer.id} className="hover:bg-slate-50/30 transition-all group">
                  {/* Info Principal + Productos */}
                  <td className="px-8 py-6">
                    <div className="flex flex-col gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-black text-slate-900 leading-tight text-base uppercase tracking-tight">{offer.title}</p>
                          {offer.isFeatured && (
                            <span className="px-2 py-0.5 bg-blue-600 text-white text-[8px] font-black rounded-full animate-pulse flex items-center gap-1">
                              <Sparkles className="w-2 h-2" /> DESTACADA
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium">{offer.description || "Promoción estándar del catálogo"}</p>
                      </div>
                      
                      <div className="flex -space-x-3 hover:space-x-1 transition-all duration-300">
                        {offer.products?.slice(0, 4).map((prod, idx) => {
                          const imgSrc = prod.images?.[0]?.includes("http") 
                            ? prod.images[0] 
                            : `${baseUrl}/api/files/product/${prod.images?.[0]}`;
                          
                          return (
                            <div key={idx} className="relative w-8 h-8 rounded-full border-2 border-white overflow-hidden bg-slate-100 shadow-sm ring-1 ring-slate-100" title={prod.title}>
                              {prod.images?.[0] ? (
                                <Image src={imgSrc} alt="" fill className="object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-slate-50"><ImageIcon className="w-3 h-3 text-slate-300" /></div>
                              )}
                            </div>
                          );
                        })}
                        {offer.products && offer.products.length > 4 && (
                          <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[8px] font-black text-white shadow-sm ring-1 ring-slate-100">
                            +{offer.products.length - 4}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Tipo de Oferta */}
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2.5">
                      <div className={cn(
                        "p-2 rounded-xl",
                        offer.offerType === "bundle" ? "bg-indigo-50 text-indigo-600" :
                        offer.offerType === "volume" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"
                      )}>
                        {offer.offerType === "bundle" && <Gift className="w-4 h-4" />}
                        {offer.offerType === "volume" && <Package className="w-4 h-4" />}
                        {offer.offerType === "discount" && <TagIcon className="w-4 h-4" />}
                      </div>
                      <span className="text-xs font-black uppercase tracking-wider text-slate-600">
                        {offer.offerType === "discount" ? "Rebaja" : offer.offerType === "volume" ? "Volumen" : "Combo"}
                      </span>
                    </div>
                  </td>

                  {/* Beneficio Real */}
                  <td className="px-6 py-6">
                    <div className="flex flex-col">
                      <span className="font-black text-slate-900 text-lg">
                        {offer.offerType === "volume" 
                          ? `${offer.buyQuantity || 0}x${offer.payQuantity || 0}`
                          : offer.offerType === "bundle"
                            ? "REGALO"
                            : `${offer.discountPercentage || 0}%`}
                      </span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                        {offer.offerType === "bundle" ? "Con compra" : "Ahorro real"}
                      </span>
                    </div>
                  </td>

                  {/* Vigencia */}
                  <td className="px-6 py-6">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Calendar className="w-3 h-3 text-blue-400" />
                        <span className="text-[10px] font-bold">
                          {formatDateLabel(offer.startDate)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Clock className="w-3 h-3 text-amber-400" />
                        <span className="text-[10px] font-bold">
                          {formatDateLabel(offer.endDate)}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Estado Badge */}
                  <td className="px-6 py-6">
                    <span className={cn(
                      "px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest border",
                      status.color,
                      status.label === "ACTIVA" ? "border-emerald-200" : "border-transparent"
                    )}>
                      {status.label}
                    </span>
                  </td>

                  {/* Acciones de Gestión */}
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/admin/ofertas/${offer.id}`}
                        className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100 transition-all active:scale-90 shadow-sm inline-flex items-center justify-center"
                        title="Editar Oferta"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button 
                        onClick={() => onToggleFeatured && onToggleFeatured(offer.id, !offer.isFeatured)}
                        disabled={isMutating || !offer.active}
                        className={cn(
                          "p-2.5 rounded-xl transition-all active:scale-90 shadow-sm border",
                          offer.isFeatured 
                            ? "bg-blue-600 text-white border-blue-700" 
                            : "bg-white text-slate-400 border-slate-100 hover:bg-blue-50 hover:text-blue-600"
                        )}
                        title={offer.isFeatured ? "Quitar de Portada" : "Destacar en Portada"}
                      >
                        <Star className={cn("w-4 h-4", offer.isFeatured && "fill-current")} />
                      </button>
                      <button 
                        onClick={() => handleToggle(offer)}
                        disabled={isMutating}
                        className={cn(
                          "p-2.5 rounded-xl transition-all active:scale-90 shadow-sm border",
                          offer.active 
                            ? "bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100" 
                            : "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100"
                        )}
                        title={offer.active ? "Pausar Campaña" : "Reactivar Campaña"}
                      >
                        {offer.active ? <PowerOff className="w-4 h-4" /> : <Power className="w-4 h-4" />}
                      </button>
                      <button 
                        onClick={() => onDelete(offer.id)}
                        disabled={isMutating}
                        className="p-2.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 hover:bg-rose-100 transition-all active:scale-90 shadow-sm"
                        title="Eliminar Oferta"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
