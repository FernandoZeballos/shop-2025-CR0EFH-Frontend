"use client";

import { ShieldCheck, Truck, Clock, Heart, Headphones, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    title: "Envíos en el Día",
    description: "Recibí tu pedido hoy mismo en zonas seleccionadas. Rápido y seguro.",
    icon: Truck,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
  },
  {
    title: "Calidad Premium",
    description: "Productos seleccionados y testeados para garantizar tu satisfacción total.",
    icon: Star,
    color: "text-amber-500",
    bgColor: "bg-amber-50",
  },
  {
    title: "Pago Seguro",
    description: "Tus transacciones están protegidas. Aceptamos todas las tarjetas.",
    icon: ShieldCheck,
    color: "text-emerald-500",
    bgColor: "bg-emerald-50",
  },
  {
    title: "Hecho con Amor",
    description: "Cuidamos cada detalle del packaging para que tu regalo sea inolvidable.",
    icon: Heart,
    color: "text-rose-500",
    bgColor: "bg-rose-50",
  },
  {
    title: "Soporte 24/7",
    description: "Atención personalizada por WhatsApp para resolver todas tus dudas.",
    icon: Headphones,
    color: "text-indigo-500",
    bgColor: "bg-indigo-50",
  },
  {
    title: "Garantía Mirian",
    description: "Si no estás conforme con tu producto, te devolvemos el dinero.",
    icon: Clock,
    color: "text-slate-900",
    bgColor: "bg-slate-100",
  },
];

export const Features = () => {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decoración de fondo */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-600">¿Por qué elegirnos?</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none italic">
            La diferencia está en <span className="text-blue-600">los detalles</span>
          </h3>
          <p className="text-lg text-slate-500 font-medium italic">
            Trabajamos día a día para brindarte la mejor experiencia de compra online.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title}
                className="group p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500",
                  feature.bgColor,
                  feature.color
                )}>
                  <Icon className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-3">
                  {feature.title}
                </h4>
                <p className="text-slate-500 font-medium leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
