"use client";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { useAdminOffers, useDeleteOffer, useToggleOfferStatus, useToggleOfferFeatured } from "@/admin/hooks/useAdminOffers";
import { OfferStats } from "./components/OfferStats";
import { OfferTable } from "./components/OfferTable";
import { Loader2, Plus, Tag, Sparkles, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { toast } from "sonner";

export const AdminOffersPage = () => {
  const { data: offers, isLoading } = useAdminOffers();
  const searchParams = useSearchParams();
  const router = useRouter();
  const statusFilter = searchParams.get("status") || "all";
  
  const deleteMutation = useDeleteOffer();
  const toggleMutation = useToggleOfferStatus();
  const featuredMutation = useToggleOfferFeatured();

  const filteredOffers = useMemo(() => {
    const all = offers || [];
    if (statusFilter === "active") {
      return all.filter(o => o.isActive || o.active);
    }
    if (statusFilter === "expired") {
      return all.filter(o => !(o.isActive || o.active));
    }
    return all;
  }, [offers, statusFilter]);

  if (isLoading) {
// ... existing loading code
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 animate-pulse">
        <div className="w-24 h-24 bg-blue-50 rounded-[2.5rem] flex items-center justify-center shadow-inner">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-slate-900 font-black uppercase text-xs tracking-[0.4em]">Sincronizando Campañas</p>
          <p className="text-slate-400 text-[10px] font-medium uppercase tracking-widest">Conectando con el motor de marketing...</p>
        </div>
      </div>
    );
  }

  const allOffers = offers || [];

  const setStatus = (status: string) => {
    if (status === "all") {
      router.push("/admin/ofertas");
    } else {
      router.push(`/admin/ofertas?status=${status}`);
    }
  };

  return (
    <div className="space-y-12 pb-20 px-4 lg:px-8 animate-in fade-in duration-1000">
      
      {/* Hero Section / Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)]">
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full w-fit">
            <Sparkles className="w-3 h-3" />
            <span className="text-[9px] font-black uppercase tracking-widest">Marketing Hub</span>
          </div>
          <AdminTitle 
            title="Estrategia de Ofertas" 
            subtitle="Diseña campañas de alto impacto para convertir visitantes en clientes fieles." 
          />
        </div>
        
        <Button asChild className="h-20 px-12 rounded-[2rem] shadow-2xl shadow-blue-500/40 bg-slate-900 hover:bg-blue-600 transition-all hover:-translate-y-2 active:scale-95 group overflow-hidden relative">
          <Link href="/admin/ofertas/nueva">
            <div className="relative z-10 flex items-center gap-3">
              <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
              <span className="text-lg font-black uppercase tracking-tighter">Nueva Campaña</span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </Button>
      </div>

      <OfferStats offers={allOffers} />

      {/* Main Content Area */}
      <div className="grid grid-cols-1 gap-10">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-3 h-10 bg-slate-900 rounded-full" />
              <div className="space-y-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Monitor de Rendimiento</h2>
                <p className="text-xs font-medium text-slate-400">Gestiona la visibilidad y el ciclo de vida de tus promociones.</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
              <div 
                onClick={() => setStatus("all")}
                className={`px-4 py-2 rounded-xl shadow-sm text-[10px] font-black uppercase cursor-pointer transition-all ${statusFilter === 'all' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Todas
              </div>
              <div 
                onClick={() => setStatus("active")}
                className={`px-4 py-2 rounded-xl shadow-sm text-[10px] font-black uppercase cursor-pointer transition-all ${statusFilter === 'active' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Activas
              </div>
              <div 
                onClick={() => setStatus("expired")}
                className={`px-4 py-2 rounded-xl shadow-sm text-[10px] font-black uppercase cursor-pointer transition-all ${statusFilter === 'expired' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Vencidas
              </div>
            </div>
          </div>
          
          <OfferTable 
            offers={filteredOffers} 
            onDelete={(id) => deleteMutation.mutate(id)}
            onToggle={(id, active) => toggleMutation.mutate({ id, active })}
            onToggleFeatured={(id, featured) => featuredMutation.mutate({ id, featured })}
            isMutating={deleteMutation.isPending || toggleMutation.isPending || featuredMutation.isPending}
          />
        </div>
      </div>

      {allOffers.length === 0 && (
        <div className="py-40 text-center bg-white rounded-[4rem] border-2 border-dashed border-slate-100 shadow-inner space-y-8 animate-in zoom-in duration-1000">
          <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-sm">
            <Rocket className="w-12 h-12 text-slate-200" />
          </div>
          <div className="space-y-3">
            <p className="text-2xl font-black text-slate-300 uppercase tracking-[0.2em]">Tu catálogo está en silencio</p>
            <p className="text-sm text-slate-400 font-medium max-w-sm mx-auto leading-relaxed">Las ofertas son el motor de crecimiento. Crea tu primera campaña hoy y empieza a vender más.</p>
          </div>
          <Button asChild variant="outline" className="h-14 px-8 rounded-2xl border-2 border-slate-900 text-slate-900 font-black hover:bg-slate-900 hover:text-white transition-all">
            <Link href="/admin/ofertas/nueva">CREAR MI PRIMERA OFERTA</Link>
          </Button>
        </div>
      )}
    </div>
  );
};
