"use client";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { useAdminOffer, useUpdateOffer } from "@/admin/hooks/useAdminOffers";
import { OfferForm } from "./components/OfferForm";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, ArrowLeft, Lightbulb, Rocket, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useMemo } from "react";

export const AdminEditOfferPage = ({ id }: { id: string }) => {
  const router = useRouter();
  const { data: offerData, isLoading } = useAdminOffer(id);
  const updateMutation = useUpdateOffer();

  const handleUpdateOffer = async (data: unknown) => {
    updateMutation.mutate({ id, payload: data }, {
      onSuccess: () => {
        toast.success("¡Campaña actualizada con éxito!", {
          description: "Los cambios han sido guardados.",
          icon: <Rocket className="w-5 h-5 text-emerald-500" />
        });
        router.push("/admin/ofertas");
      },
      onError: (err: unknown) => {
        const errorMessage = (err instanceof Error) 
          ? err.message 
          : "Por favor revisa los datos ingresados.";

        toast.error("Error al actualizar la oferta", {
          description: errorMessage
        });
      }
    });
  };

  const initialData = useMemo(() => {
    if (!offerData) return undefined;
    
    return {
      title: offerData.title,
      description: offerData.description || "",
      offerType: offerData.offerType,
      discountPercentage: offerData.discountPercentage || 0,
      buyQuantity: offerData.buyQuantity || undefined,
      payQuantity: offerData.payQuantity || undefined,
      startDate: offerData.startDate ? format(new Date(offerData.startDate), "yyyy-MM-dd") : "",
      endDate: offerData.endDate ? format(new Date(offerData.endDate), "yyyy-MM-dd") : "",
      productIds: offerData.products ? offerData.products.map(p => p.id) : [],
      exclusiveProductId: offerData.exclusiveProductId || offerData.exclusiveProduct?.id || undefined,
      isFeatured: offerData.isFeatured || false,
    };
  }, [offerData]);

  if (isLoading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Cargando promoción...</p>
      </div>
    );
  }

  if (!offerData) {
    return (
      <div className="py-32 flex flex-col items-center justify-center gap-4">
        <p className="text-xl font-black text-slate-400 uppercase tracking-widest">Oferta no encontrada</p>
        <Button onClick={() => router.push("/admin/ofertas")}>Volver</Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <Button 
            variant="ghost" 
            onClick={() => router.back()}
            className="group mb-2 hover:bg-slate-100 rounded-xl"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Volver al Monitor
          </Button>
          <AdminTitle 
            title="Editar Campaña" 
            subtitle="Modifica los detalles de esta promoción" 
          />
        </div>

        <div className="bg-amber-50 border border-amber-100 p-4 rounded-3xl flex items-center gap-4 max-w-sm">
          <div className="p-2 bg-amber-500 text-white rounded-2xl">
            <Lightbulb className="w-5 h-5" />
          </div>
          <p className="text-xs font-medium text-amber-900 leading-relaxed">
            <span className="font-black uppercase block mb-1">Tip de Ventas:</span>
            Las ofertas con <span className="font-bold underline">fecha de fin</span> crean sentido de urgencia en tus clientes.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[3.5rem] shadow-[0_20px_70px_rgba(0,0,0,0.05)] border border-slate-50 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-4">
          <div className="lg:col-span-1 bg-slate-900 p-10 text-white space-y-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tighter">Edición</h3>
            </div>

            <div className="space-y-6">
              <Step number="01" title="Objetivo" desc="Ajusta el tipo de beneficio." />
              <Step number="02" title="Audiencia" desc="Modifica los productos seleccionados." />
              <Step number="03" title="Vigencia" desc="Extiende o acorta el periodo de validez." />
            </div>

            <div className="pt-10">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2">Exclusividad</p>
                <p className="text-sm text-white/60 leading-relaxed">Mantén las ofertas relevantes y atractivas para destacar.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 p-10">
            <OfferForm onSubmit={handleUpdateOffer} isPending={updateMutation.isPending} initialData={initialData} />
          </div>
        </div>
      </div>
    </div>
  );
};

const Step = ({ number, title, desc }: { number: string; title: string; desc: string }) => (
  <div className="flex gap-4">
    <span className="text-lg font-black text-blue-500/50">{number}</span>
    <div className="space-y-1">
      <p className="text-sm font-black uppercase tracking-widest">{title}</p>
      <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
    </div>
  </div>
);
