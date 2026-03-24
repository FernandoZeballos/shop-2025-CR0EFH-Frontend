"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardStatsAction } from "@/admin/actions/get-dashboard-stats.action";
import { AdminTitle } from "@/admin/components/AdminTitle";
import StatCard from "@/admin/components/StatCard";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  TrendingUp,
  ArrowUpRight,
  History,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export const DashBoardPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStatsAction,
    refetchInterval: 30000, // Actualizar cada 30 segundos
  });

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Sincronizando métricas...</p>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 text-center space-y-3">
          <AlertTriangle className="w-10 h-10 text-red-500 mx-auto" />
          <h2 className="text-xl font-black text-red-900 uppercase tracking-tight">Error de Conexión</h2>
          <p className="text-red-600 text-sm">No pudimos conectar con el servidor de análisis.</p>
        </div>
      </div>
    );
  }

  const salesDiff = data.stats.lastMonthSales > 0
      ? ((data.stats.sales - data.stats.lastMonthSales) / data.stats.lastMonthSales) * 100
      : 100;

  const mainStats = [
    {
      title: "Ingresos Totales",
      value: `$${Math.round(data.stats.sales).toLocaleString("es-AR")}`,
      change: `${salesDiff >= 0 ? "+" : ""}${salesDiff.toFixed(1)}% vs mes pasado`,
      changeType: salesDiff >= 0 ? ("positive" as const) : ("negative" as const),
      icon: DollarSign,
      color: "bg-blue-600",
      href: "/admin/orders",
    },
    {
      title: "Ganancia Real",
      value: `$${Math.round(data.stats.realProfit).toLocaleString("es-AR")}`,
      change: "Margen Neto Estimado",
      changeType: "positive" as const,
      icon: TrendingUp,
      color: "bg-emerald-600",
      href: "/admin/analytics",
    },
    {
      title: "Ventas (Órdenes)",
      value: data.stats.orders.toString(),
      change: "Histórico general",
      changeType: "positive" as const,
      icon: ShoppingCart,
      color: "bg-indigo-600",
      href: "/admin/orders",
    },
    {
      title: "Stock Global",
      value: data.stats.products.toString(),
      change: `${data.quickStats.lowStock} con stock bajo`,
      changeType: data.quickStats.lowStock > 0 ? "negative" as const : "positive" as const,
      icon: Package,
      color: "bg-slate-900",
      href: "/admin/products?stockFilter=inStock",
    },
  ];

  const topProductMaxSales = Math.max(...data.topProducts.map((p) => p.sales), 1);

  return (
    <div className="space-y-10 pb-20 animate-in fade-in duration-1000">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <AdminTitle title="Consola de Análisis" subtitle="Métricas financieras y operativas en tiempo real" />
        <div className="px-4 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-nowrap">Datos en Vivo</span>
        </div>
      </div>

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mainStats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Products & Categories */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Top Products Chart */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Productos Estrella</h2>
              </div>
              <Link href="/admin/products" className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest">Ver Catálogo</Link>
            </div>

            <div className="space-y-8">
              {data.topProducts.length === 0 ? (
                <div className="py-10 text-center text-slate-400 italic">No hay ventas registradas aún.</div>
              ) : (
                data.topProducts.map((product, index) => {
                  const percentage = Math.round((product.sales / topProductMaxSales) * 100);
                  return (
                    <div key={index} className="space-y-2 group cursor-default">
                      <div className="flex justify-between items-end">
                        <span className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{product.name}</span>
                        <span className="text-xs font-black text-slate-900 bg-slate-50 px-2 py-1 rounded-lg">{product.sales} vendidos</span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-inner">
                        <div
                          className="bg-indigo-600 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(79,70,229,0.4)]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Categories Grid */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <LayoutGrid className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Distribución del Catálogo</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.categoriesBreakdown.map((cat, i) => {
                const percentage = data.stats.products > 0 ? Math.round((cat.products / data.stats.products) * 100) : 0;
                const colors = ["text-blue-600", "text-emerald-600", "text-rose-600", "text-amber-600"];
                const color = colors[i % colors.length];
                
                return (
                  <div key={cat.name} className="p-5 bg-slate-50/50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 truncate">{cat.name}</p>
                    <div className="flex items-end gap-2">
                      <span className={cn("text-3xl font-black leading-none", color)}>{cat.products}</span>
                      <span className="text-[10px] font-bold text-slate-400 mb-1">{percentage}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Health & Recent Activity */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Health Check Card */}
          <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl shadow-blue-900/20 p-8 text-white">
            <h2 className="text-lg font-black uppercase tracking-tight mb-6 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" /> Salud del Negocio
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-bold">Órdenes Pendientes</span>
                </div>
                <span className="text-lg font-black">{data.quickStats.pendingOrders}</span>
              </div>
              
              <Link
                href="/admin/products?stockFilter=outOfStock"
                className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer hover:bg-rose-500/10",
                  data.quickStats.outOfStock > 0 ? "bg-rose-500/20 border-rose-500/50 hover:bg-rose-500/30" : "bg-white/5 border-white/10 opacity-50 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-bold">Sin Stock</span>
                </div>
                <span className="text-lg font-black text-rose-400">{data.quickStats.outOfStock}</span>
              </Link>

              <Link
                href="/admin/products?stockFilter=lowStock"
                className={cn(
                  "flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer hover:bg-amber-500/10",
                  data.quickStats.lowStock > 0 ? "bg-amber-500/20 border-amber-500/50 hover:bg-amber-500/30" : "bg-white/5 border-white/10 opacity-50 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-bold">Poco Stock</span>
                </div>
                <span className="text-lg font-black text-amber-400">{data.quickStats.lowStock}</span>
              </Link>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-bold">Órdenes Pagadas</span>
                </div>
                <span className="text-lg font-black">{data.stats.orders - data.quickStats.pendingOrders}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 p-8">
            <h2 className="text-lg font-black uppercase tracking-tight mb-6 flex items-center gap-2 text-slate-900">
              <History className="w-5 h-5 text-slate-400" /> Actividad Reciente
            </h2>
            <div className="space-y-4">
              {data.recentOrders.map((order, i) => (
                <Link
                  key={i}
                  href={`/admin/orders?search=${order.id}`}
                  className="group block p-4 rounded-2xl border border-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all"
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black text-slate-400">#{order.id.slice(0, 8)}</span>
                    <Badge className={cn(
                      "text-[8px] font-black uppercase",
                      order.status === "pagado" ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
                    )}>
                      {order.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-base font-black text-slate-900">${Math.round(order.total).toLocaleString()}</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
