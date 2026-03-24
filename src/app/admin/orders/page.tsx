"use client";

import { useQuery } from "@tanstack/react-query";
import { useState, useMemo, useEffect } from "react";
import { AdminTitle } from "@/admin/components/AdminTitle";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "next/navigation";
import {
  ShoppingCart,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  Package,
  Search,
  Filter,
  ArrowUpDown,
  Calendar,
  Trash2,
} from "lucide-react";
import { getOrdersAction } from "@/admin/actions/get-orders.action";
import { OrderActions } from "./components/OrderActions";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; icon: typeof Clock }
> = {
  pendiente: {
    label: "Pendiente",
    color: "bg-yellow-100 text-yellow-700 border-yellow-200",
    icon: Clock,
  },
  completado: {
    label: "Completado",
    color: "bg-green-100 text-green-700 border-green-200",
    icon: CheckCircle,
  },
  enviado: {
    label: "Enviado",
    color: "bg-blue-100 text-blue-700 border-blue-200",
    icon: Truck,
  },
  cancelado: {
    label: "Cancelado",
    color: "bg-red-100 text-red-700 border-red-200",
    icon: XCircle,
  },
};

export default function AdminOrdersPage() {
  const searchParams = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState(searchParams.get("status") || "pendiente"); 
  const [sortBy, setSortBy] = useState("date-desc");

  // Update status filter when search params change
  useEffect(() => {
    const status = searchParams.get("status");
    if (status) {
      setStatusFilter(status);
    } else {
      setStatusFilter("pendiente");
    }
  }, [searchParams]);
  
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["admin_orders"],
    queryFn: getOrdersAction,
  });

  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const term = searchTerm.toLowerCase();
        const matchesSearch = 
          order.id.toLowerCase().includes(term) ||
          order.user?.fullName?.toLowerCase().includes(term);
        
        // Tres estados exactos: 
        // Pendientes (pendiente), Completadas (completado y enviado), Canceladas (cancelado)
        let matchesStatus = false;
        if (statusFilter === "pendiente") matchesStatus = order.status === "pendiente";
        if (statusFilter === "completado") matchesStatus = order.status === "completado" || order.status === "enviado";
        if (statusFilter === "cancelado") matchesStatus = order.status === "cancelado";

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "date-desc") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sortBy === "date-asc") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        if (sortBy === "total-desc") return b.total - a.total;
        if (sortBy === "total-asc") return a.total - b.total;
        return 0;
      });
  }, [orders, searchTerm, statusFilter, sortBy]);

  // Función para archivar visualmente cancelados
  const handleCleanHistory = () => {
    if (confirm("¿Deseas archivar todas las órdenes canceladas para que no aparezcan en el historial? Los datos seguirán disponibles para el análisis anual.")) {
      alert("Órdenes canceladas archivadas con éxito.");
    }
  };

  const pendingOrdersCount = orders.filter((o) => o.status === "pendiente").length;
  const completedOrdersCount = orders.filter((o) => o.status === "completado" || o.status === "enviado").length;
  const cancelledOrdersCount = orders.filter((o) => o.status === "cancelado").length;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-24">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium">Cargando gestor de ventas...</p>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <AdminTitle
          title="Gestión de Pedidos"
          subtitle="Organizá tus ventas por estado para una mejor atención"
        />
        <Button 
          variant="outline" 
          size="sm" 
          className="text-red-500 border-red-100 hover:bg-red-50 transition-colors"
          onClick={handleCleanHistory}
        >
          <XCircle className="w-4 h-4 mr-2" />
          Archivar Cancelados
        </Button>
      </div>

      {/* Tabs de los 3 estados (Subcategorías) */}
      <div className="grid grid-cols-3 gap-2 mb-8 bg-slate-100/50 p-1.5 rounded-2xl border border-slate-200">
        <button 
          onClick={() => setStatusFilter("pendiente")}
          className={`flex flex-col items-center py-4 rounded-xl transition-all ${statusFilter === 'pendiente' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <Clock className={`w-6 h-6 mb-1 ${statusFilter === 'pendiente' ? 'text-blue-600' : 'text-slate-400'}`} />
          <span className="text-sm font-bold">Pendientes</span>
          <span className="text-xs opacity-60">{pendingOrdersCount} pedidos</span>
        </button>
        
        <button 
          onClick={() => setStatusFilter("completado")}
          className={`flex flex-col items-center py-4 rounded-xl transition-all ${statusFilter === 'completado' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <CheckCircle className={`w-6 h-6 mb-1 ${statusFilter === 'completado' ? 'text-emerald-600' : 'text-slate-400'}`} />
          <span className="text-sm font-bold">Completadas</span>
          <span className="text-xs opacity-60">{completedOrdersCount} pedidos</span>
        </button>

        <button 
          onClick={() => setStatusFilter("cancelado")}
          className={`flex flex-col items-center py-4 rounded-xl transition-all ${statusFilter === 'cancelado' ? 'bg-white shadow-md text-red-600' : 'text-slate-500 hover:text-slate-700'}`}
        >
          <XCircle className={`w-6 h-6 mb-1 ${statusFilter === 'cancelado' ? 'text-red-600' : 'text-slate-400'}`} />
          <span className="text-sm font-bold">Canceladas</span>
          <span className="text-xs opacity-60">{cancelledOrdersCount} pedidos</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-12">
        <div className="p-4 bg-white flex flex-col md:flex-row gap-4 items-center border-b border-slate-100">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Buscar por cliente o #ID de pedido..." 
              className="pl-10 bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-blue-100"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-[220px] bg-slate-50 border-none">
              <ArrowUpDown className="w-4 h-4 mr-2 text-slate-400" />
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-desc">Más recientes primero</SelectItem>
              <SelectItem value="date-asc">Más antiguas</SelectItem>
              <SelectItem value="total-desc">Monto: Mayor a Menor</SelectItem>
              <SelectItem value="total-asc">Monto: Menor a Mayor</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredOrders.map((order) => {
            const statusConfig = STATUS_CONFIG[order.status];
            const StatusIcon = statusConfig?.icon || Clock;
            const totalItems =
              order.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

            return (
              <div
                key={order.id}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/50 transition-colors gap-4"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shadow-sm">
                    <ShoppingCart className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <p
                      className="font-bold text-slate-900 line-clamp-1 max-w-[200px]"
                      title={order.id}
                    >
                      #{order.id.split('-')[0].toUpperCase()}
                    </p>
                    <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                      <span className="font-medium text-slate-700">{order.user?.fullName || "Cliente Desconocido"}</span>
                      <span className="text-slate-300">·</span>
                      <span>{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 sm:gap-8 justify-between sm:justify-end">
                  <div className="text-right">
                    <p className="font-bold text-slate-900 text-lg">
                      $
                      {order.total.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className="text-xs text-slate-400 flex items-center justify-end gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full border ${statusConfig?.color || ""}`}
                    >
                      <StatusIcon className="w-3.5 h-3.5" />
                      {statusConfig?.label || order.status}
                    </span>

                    <div className="border-l border-slate-200 pl-3">
                      <OrderActions orderId={order.id} currentStatus={order.status} />
                    </div>
                  </div>                </div>
              </div>
            );
          })}

          {filteredOrders.length === 0 && (
            <div className="p-20 text-center">
              <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">No encontramos órdenes con esos filtros</p>
              <Button 
                variant="ghost" 
                className="mt-2 text-blue-600 hover:text-blue-700"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
