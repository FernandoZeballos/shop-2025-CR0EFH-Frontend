"use client";

import { Star, ThumbsUp, CheckCircle2, MessageSquare, Award } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tags = ["Excelente calidad", "Super recomendado", "Gran ahorro", "Original", "Entrega rápida"];

export const OfferReviews = () => {
  return (
    <div className="mt-24 space-y-12 animate-in fade-in duration-1000">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-slate-100 pt-16">
        
        {/* Resumen de Calificación (ml style) */}
        <div className="lg:col-span-4 space-y-8">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Opiniones de la comunidad</h3>
            <div className="flex items-center gap-4">
              <span className="text-6xl font-black text-slate-900">4.8</span>
              <div className="flex flex-col">
                <div className="flex text-amber-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current opacity-50" />
                </div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Basado en 124 compras</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 bg-slate-50 p-6 rounded-[2rem] border border-slate-100 shadow-inner">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-blue-600" />
              <p className="text-xs font-black text-slate-700 uppercase tracking-widest">Grado de Conformidad</p>
            </div>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                  <span>Satisfacción General</span>
                  <span>98%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full w-[98%]" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase">
                  <span>Relación Precio/Calidad</span>
                  <span>100%</span>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full w-full" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comentarios y Tags */}
        <div className="lg:col-span-8 space-y-10">
          <div className="space-y-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <MessageSquare className="w-3 h-3" /> Etiquetas más usadas
            </p>
            <div className="flex flex-wrap gap-3">
              {tags.map(tag => (
                <Badge key={tag} variant="secondary" className="bg-white border-slate-200 hover:border-blue-400 cursor-pointer px-4 py-2 rounded-xl text-slate-600 font-bold transition-all hover:scale-105">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {[1, 2].map((i) => (
              <div key={i} className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-500 group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                  <span className="text-[10px] font-black text-slate-300 uppercase">Hace 2 días</span>
                </div>
                <p className="text-slate-700 font-medium leading-relaxed mb-6 group-hover:text-slate-900 transition-colors">
                  "Increíble oportunidad. Compré el pack de 3 remeras y la calidad es excelente. Me sorprendió lo rápido que llegó el pedido y lo bien presentado que estaba todo."
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter">
                    <CheckCircle2 className="w-3 h-3" /> Compra Protegida
                  </div>
                  <button className="flex items-center gap-1.5 text-slate-400 hover:text-slate-600 transition-colors text-[10px] font-bold uppercase tracking-tighter">
                    <ThumbsUp className="w-3 h-3" /> Útil
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
