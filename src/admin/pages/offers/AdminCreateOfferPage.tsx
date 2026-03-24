"use client";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { useCreateOffer } from "@/admin/hooks/useAdminOffers";
import { OfferForm } from "./components/OfferForm";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, ArrowLeft, Lightbulb, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AdminCreateOfferPage = () => {
  const router = useRouter();
  const createMutation = useCreateOffer();

  const handleCreateOffer = async (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        toast.success("¡Campaña activada con éxito!", {
          description: "La promoción ya está lista para atraer clientes.",
          icon: <Rocket className="w-5 h-5 text-emerald-500" />
        });
        router.push("/admin/ofertas");
      },
      onError: (err: any) => {
        toast.error("Error al crear la oferta", {
          description: err.message || "Por favor revisa los datos ingresados."
        });
      }
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header con Botón Volver */}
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
            title="Diseñar Nueva Campaña" 
            subtitle="Crea promociones irresistibles para potenciar tu marca" 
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

      {/* Contenedor Principal con Estilo Exclusivo */}
      <div className="bg-white rounded-[3.5rem] shadow-[0_20px_70px_rgba(0,0,0,0.05)] border border-slate-50 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-4">
          
          {/* Sidebar de Instrucciones */}
          <div className="lg:col-span-1 bg-slate-900 p-10 text-white space-y-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tighter">Guía de Diseño</h3>
            </div>

            <div className="space-y-6">
              <Step number="01" title="Objetivo" desc="Define si buscas liquidar stock o lanzar un combo." />
              <Step number="02" title="Audiencia" desc="Selecciona los productos que tus clientes aman." />
              <Step number="03" title="Vigencia" desc="Establece el periodo de validez de la oferta." />
            </div>

            <div className="pt-10">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-400 mb-2">Exclusividad</p>
                <p className="text-sm text-white/60 leading-relaxed">Este diseño de campaña utiliza algoritmos de visualización avanzada en el home.</p>
              </div>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-3 p-10">
            <OfferForm onSubmit={handleCreateOffer} isPending={createMutation.isPending} />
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
