"use client";

import React, { useMemo, cloneElement } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "@/shop/actions/get-products.action";
import { getDashboardStatsAction } from "@/admin/actions/get-dashboard-stats.action";
import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";
import { 
  TrendingUp, 
  BadgeDollarSign, 
  Package,
  TrendingDown,
  Zap,
  LayoutDashboard,
  Target,
  ArrowUpRight,
  ShieldAlert,
  Calendar,
  Box,
} from "lucide-react";
import { currencyFormatter } from "@/lib/currency-formatter";
import { cn } from "@/lib/utils";
import Link from "next/link";

export const AnalyticsPage = () => {
  // Obtenemos productos para inversión y categorías
  const { data: productsData, isLoading: isLoadingProducts } = useQuery({
    queryKey: ['admin-analytics-products'],
    queryFn: () => getProductsAction({ limit: 1000 })
  });

  // Obtenemos estadísticas reales de ventas y mensualidades
  const { data: dashboardData, isLoading: isLoadingStats } = useQuery({
    queryKey: ['admin-dashboard-stats'],
    queryFn: getDashboardStatsAction
  });

  const processedData = useMemo(() => {
    if (!productsData || !dashboardData) return null;

    let totalInversion = 0;
    let totalVentaEstimada = 0;
    let totalItems = 0;
    const categorized: Record<string, any[]> = {};

    productsData.products.forEach(p => {
      const pCost = (p.costPrice || 0) * p.stock;
      const pRetail = (p.price || 0) * p.stock;
      
      totalInversion += pCost;
      totalVentaEstimada += pRetail;
      totalItems += p.stock;
      
      const cat = p.category || "Sin Categoría";
      if (!categorized[cat]) categorized[cat] = [];
      categorized[cat].push(p);
    });

    const gananciaPotencial = totalVentaEstimada - totalInversion;
    const margenReal = totalInversion > 0 ? (gananciaPotencial / totalInversion) * 100 : 0;

    return { 
      totalInversion,
      totalVentaEstimada,
      totalItems,
      gananciaPotencial,
      margenReal,
      categorized,
      monthlySales: dashboardData.monthlySales,
      stats: dashboardData.stats,
      quickStats: dashboardData.quickStats
    };
  }, [productsData, dashboardData]);

  if (isLoadingProducts || isLoadingStats) return <CustomFullScreenLoading />;
  if (!processedData) return null;

  // Calculamos el valor máximo para normalizar el eje Y entre 0 y 1
  const maxSalesValue = Math.max(...processedData.monthlySales.map(m => m.total), 1);

  return (
    <div className="space-y-8 pb-20 px-4 lg:px-8 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 text-white">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <AdminTitle 
            title="Command Center" 
            subtitle="Análisis profesional de rentabilidad y rendimiento mensual" 
          />
        </div>
        <div className="bg-blue-50 border border-blue-100 px-4 py-2 rounded-2xl flex items-center gap-2 self-start md:self-auto">
          <Calendar className="w-4 h-4 text-blue-600" />
          <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">Periodo: Últimos 12 Meses</span>
        </div>
      </header>

      {/* GRÁFICO DE ANÁLISIS PROFESIONAL */}
      <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="mb-8">
          <h2 className="font-black text-xl tracking-tight text-slate-900 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" /> Rendimiento de Ventas Mensuales
          </h2>
          <p className="text-slate-500 text-xs font-medium">Visualización de tendencia real basada en órdenes completadas</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-end">
          {/* Contenedor del Gráfico */}
          <div className="flex-1 w-full space-y-4">
            <div className="h-64 w-full flex items-end relative border-l border-b border-slate-200 pb-2 pl-2 group">
              {/* Grid de Eje Y */}
              <div className="absolute left-[-45px] h-full flex flex-col justify-between text-[10px] font-bold text-slate-400 text-right w-10">
                <span>{currencyFormatter(maxSalesValue)}</span>
                <span>{currencyFormatter(maxSalesValue / 2)}</span>
                <span>$0</span>
              </div>
              
              <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Líneas de guía horizontales */}
                <line x1="0" y1="0" x2="100" y2="0" stroke="#f1f5f9" strokeWidth="1" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#f1f5f9" strokeWidth="1" />

                {/* Línea de tendencia conectada a datos reales */}
                <path 
                  d={`M ${processedData.monthlySales.map((m, i) => {
                    const totalMonths = processedData.monthlySales.length;
                    const x = totalMonths > 1 ? (i / (totalMonths - 1)) * 100 : 50;
                    const y = 100 - (m.total / maxSalesValue) * 100;
                    return `${x} ${y}`;
                  }).join(' L ')}`} 
                  fill="none" 
                  stroke="url(#chartGrad)" 
                  strokeWidth="4" 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="drop-shadow-[0_4px_10px_rgba(59,130,246,0.3)]"
                />
                
                {/* Área bajo la curva */}
                <path 
                  d={`M 0 100 L ${processedData.monthlySales.map((m, i) => {
                    const totalMonths = processedData.monthlySales.length;
                    const x = totalMonths > 1 ? (i / (totalMonths - 1)) * 100 : 50;
                    const y = 100 - (m.total / maxSalesValue) * 100;
                    return `${x} ${y}`;
                  }).join(' L ')} L 100 100 Z`}
                  fill="url(#areaGrad)"
                  opacity="0.15"
                />

                {/* Puntos en la línea */}
                {processedData.monthlySales.map((m, i) => {
                   const totalMonths = processedData.monthlySales.length;
                   const x = totalMonths > 1 ? (i / (totalMonths - 1)) * 100 : 50;
                   const y = 100 - (m.total / maxSalesValue) * 100;
                   return (
                     <circle 
                        key={i} 
                        cx={x} 
                        cy={y} 
                        r="3" 
                        fill={i === totalMonths - 1 ? "#3b82f6" : "#cbd5e1"} 
                        className="transition-all hover:r-5 cursor-help"
                     />
                   );
                })}

                <defs>
                  <linearGradient id="chartGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 1 }} />
                  </linearGradient>
                  <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0 }} />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            
            {/* Eje X - Meses */}
            <div className="flex justify-between w-full text-[10px] font-black text-slate-400 uppercase tracking-tighter px-2">
              {processedData.monthlySales.map((m, i) => (
                <span key={i} className={i === processedData.monthlySales.length - 1 ? "text-blue-600 font-black" : ""}>
                  {m.month}
                </span>
              ))}
            </div>
          </div>

          {/* Resumen Lateral de Ventas */}
          <div className="w-full lg:w-64 grid grid-cols-1 gap-4">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
              <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Ventas Históricas</p>
              <p className="font-black text-2xl text-slate-900 tracking-tighter">{currencyFormatter(processedData.stats.sales)}</p>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-1">
                <TrendingUp className="w-3 h-3" /> Total Acumulado
              </div>
            </div>
            <div className="bg-blue-50/50 rounded-2xl p-5 border border-blue-100/50">
              <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Este Mes</p>
              <p className="font-black text-2xl text-blue-900 tracking-tighter">
                {currencyFormatter(processedData.monthlySales[processedData.monthlySales.length - 1]?.total || 0)}
              </p>
              <p className="text-[9px] text-blue-600 font-medium mt-1 italic">Rendimiento: {( (processedData.monthlySales[processedData.monthlySales.length - 1]?.total / maxSalesValue) * 100 ).toFixed(0)}% del máximo</p>
            </div>
          </div>
        </div>
      </section>

      {/* MÉTRICAS DE CAPITAL Y RETORNO (Limpieza UX) */}
      <section className="space-y-4">
        <h3 className="font-black text-xs uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2 px-2">
          <Target className="w-4 h-4" /> Salud Financiera Actual
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard icon={<BadgeDollarSign />} label="Inversión en Stock" value={currencyFormatter(processedData.totalInversion)} color="blue" subtitle="Capital inmovilizado" />
          <MetricCard icon={<TrendingUp />} label="Venta Estimada" value={currencyFormatter(processedData.totalVentaEstimada)} color="emerald" subtitle="Retorno total si vendés todo" />
          <MetricCard icon={<Zap />} label="Ganancia Limpia" value={currencyFormatter(processedData.gananciaPotencial)} color="purple" subtitle={`Margen proyectado: ${processedData.margenReal.toFixed(0)}%`} />
          <MetricCard icon={<Box />} label="Inventario" value={`${processedData.totalItems} unidades`} color="slate" subtitle={`${processedData.quickStats.products} SKU registrados`} />
        </div>
      </section>

      {/* ACTIONABLE INSIGHTS (CONECTADOS) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerta de Ganancia Real */}
        <div className="bg-emerald-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-emerald-900/10 flex flex-col gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-white/10 rotate-12 transition-transform group-hover:scale-110">
            <BadgeDollarSign size={120} />
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md">
              <TrendingUp className="w-7 h-7" />
            </div>
            <div>
              <h4 className="font-black text-xl tracking-tight">Ganancia Real Cobrada</h4>
              <p className="text-emerald-100/70 text-sm font-medium">Ya ganaste {currencyFormatter(processedData.stats.realProfit)} de ventas entregadas.</p>
            </div>
          </div>
          <div className="flex gap-3 relative z-10">
            <Link href="/admin/orders?status=completado" className="flex-1">
              <button className="w-full bg-white text-emerald-900 text-[10px] font-black uppercase tracking-widest py-4 rounded-2xl shadow-lg hover:bg-emerald-50 transition-colors">Analizar Historial</button>
            </Link>
          </div>
        </div>

        {/* Alerta de Riesgo de Stock */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl flex flex-col gap-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 text-white/5 -rotate-12 transition-transform group-hover:scale-110">
            <ShieldAlert size={120} />
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
              <Package className="w-7 h-7 text-rose-500" />
            </div>
            <div>
              <h4 className="font-black text-xl tracking-tight">Riesgo de Quiebre</h4>
              <p className="text-slate-400 text-sm font-medium">Tenés {processedData.quickStats.lowStock} productos con stock crítico.</p>
            </div>
          </div>
          <div className="flex gap-3 relative z-10">
            <Link href="/admin/products?stockFilter=lowStock" className="flex-1">
              <button className="w-full bg-rose-600 text-white text-[10px] font-black uppercase tracking-widest py-4 rounded-2xl shadow-lg shadow-rose-900/20 hover:bg-rose-700 transition-colors">Reponer Ahora</button>
            </Link>
          </div>
        </div>
      </section>

      {/* RENDIMIENTO POR CATEGORÍA (CONECTADO) */}
      <section className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden mb-12">
        <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <h3 className="font-black text-base text-slate-800 flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-slate-400" /> Rendimiento por Categoría
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em]">Categoría</th>
                <th className="px-8 py-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em] text-right">Inversión Stock</th>
                <th className="px-8 py-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em] text-right">Ganancia Est.</th>
                <th className="px-8 py-4 font-black text-[10px] text-slate-400 uppercase tracking-[0.2em] text-right">Rentabilidad</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {Object.entries(processedData.categorized).map(([cat, prods]) => {
                const inv = prods.reduce((acc, p) => acc + (p.costPrice * p.stock), 0);
                const retail = prods.reduce((acc, p) => acc + (p.price * p.stock), 0);
                const profit = retail - inv;
                const margin = inv > 0 ? ((profit / inv) * 100).toFixed(0) : 0;

                return (
                  <tr key={cat} className="hover:bg-slate-50/50 transition-all group">
                    <td className="px-8 py-5 font-bold text-slate-700 flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform" />
                      {cat}
                    </td>
                    <td className="px-8 py-5 font-bold text-slate-500 text-right">{currencyFormatter(inv)}</td>
                    <td className="px-8 py-5 font-black text-blue-600 text-right">{currencyFormatter(profit)}</td>
                    <td className="px-8 py-5 text-right">
                       <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded-full border border-emerald-100">
                         +{margin}% <ArrowUpRight className="w-3 h-3" />
                       </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

interface MetricCardProps {
  icon: React.ReactElement;
  label: string;
  value: string;
  color: 'blue' | 'emerald' | 'purple' | 'slate';
  subtitle: string;
}

const MetricCard = ({ icon, label, value, color, subtitle }: MetricCardProps) => {
  const colorConfigs = {
    blue: { border: "border-blue-500", text: "text-blue-600", bg: "bg-blue-50" },
    emerald: { border: "border-emerald-500", text: "text-emerald-600", bg: "bg-emerald-50" },
    purple: { border: "border-purple-500", text: "text-purple-600", bg: "bg-purple-50" },
    slate: { border: "border-slate-400", text: "text-slate-600", bg: "bg-slate-50" }
  };

  const config = colorConfigs[color];

  return (
    <div className={cn("bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 border-l-4 transition-all hover:shadow-md", config.border)}>
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("p-2.5 rounded-xl", config.bg)}>
          {cloneElement(icon, { size: 18, className: config.text } as any)}
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{label}</span>
      </div>
      <p className="text-xl font-black text-slate-900 tracking-tight">{value}</p>
      <p className="text-[10px] text-slate-400 font-medium mt-1 italic">{subtitle}</p>
    </div>
  );
};
