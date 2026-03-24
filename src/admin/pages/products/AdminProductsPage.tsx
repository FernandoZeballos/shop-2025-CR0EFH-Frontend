"use client";

import { AdminTitle } from "@/admin/components/AdminTitle";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Button } from "@/components/ui/button";
import { PlusIcon, Trash2, AlertTriangle, Layers, Box, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useProducts } from "@/shop/hooks/useProducts";
import { getDashboardStatsAction } from "@/admin/actions/get-dashboard-stats.action";
import { deleteProductAction } from "@/admin/actions/delete-product.action";
import { AdminProductsTable } from "./components/AdminProductsTable";
import { CATEGORY_LABELS } from "@/interfaces/product.interface";
import { toast } from "sonner";
import { useState } from "react";

export const AdminProductsPage = () => {
  const queryClient = useQueryClient();
  const [isVacuuming, setIsVacuuming] = useState(false);
  const { data, isLoading } = useProducts();
  
  // Fetch ALL products (no pagination) for the vacuum logic
  const { data: allProductsData } = useQuery({
    queryKey: ['admin-all-products-for-vacuum'],
    queryFn: () => getProductsAction({ limit: 1000 })
  });

  const { data: statsData, isLoading: isLoadingStats } = useQuery({
    queryKey: ['admin-dashboard-stats'],
    queryFn: getDashboardStatsAction
  });

  const vacuumMutation = useMutation({
    mutationFn: async (productIds: string[]) => {
      setIsVacuuming(true);
      const toastId = toast.loading(`Ejecutando Vacuum: Limpiando ${productIds.length} productos...`);
      
      let deletedCount = 0;
      for (const id of productIds) {
        try {
          await deleteProductAction(id);
          deletedCount++;
        } catch (error) {
          console.error(`Error eliminando ${id}:`, error);
        }
      }
      
      toast.dismiss(toastId);
      return deletedCount;
    },
    onSuccess: (count) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['admin-all-products-for-vacuum'] });
      queryClient.invalidateQueries({ queryKey: ['admin-dashboard-stats'] });
      toast.success(`Base de datos optimizada: ${count} productos eliminados.`);
      setIsVacuuming(false);
    },
    onError: () => {
      toast.error("Ocurrió un error durante la limpieza.");
      setIsVacuuming(false);
    }
  });

  if (isLoading || isLoadingStats) {
    return <CustomFullScreenLoading />;
  }

  const products = data?.products || [];
  const allProducts = allProductsData?.products || [];
  const stats = statsData?.stats;
  const categories = statsData?.categoriesBreakdown || [];
  const quickStats = statsData?.quickStats;

  // Identify "garbage" across ALL products
  const zeroPriceProducts = allProducts.filter(p => p.price === 0);

  const handleVacuum = () => {
    if (zeroPriceProducts.length === 0) {
      toast.info("No se encontraron productos con precio $0 para limpiar.");
      return;
    }
    
    if (confirm(`¿Estás seguro de que querés ejecutar el VACUUM? Se eliminarán definitivamente los ${zeroPriceProducts.length} productos sin precio encontrados en toda la base de datos.`)) {
      vacuumMutation.mutate(zeroPriceProducts.map(p => p.id));
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <AdminTitle title="Gestión de Productos" subtitle="Controla tu inventario y catálogo" />
        <div className="flex gap-3 w-full md:w-auto">
          {zeroPriceProducts.length > 0 && (
            <Button 
              variant="outline" 
              onClick={handleVacuum}
              disabled={isVacuuming}
              className="text-amber-600 border-amber-200 bg-amber-50 hover:bg-amber-100 flex-1 md:flex-none relative overflow-hidden group"
            >
              {isVacuuming ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4 mr-2 group-hover:animate-pulse" />
              )}
              {isVacuuming ? "Limpiando..." : `Limpiar ${zeroPriceProducts.length} sin precio`}
            </Button>
          )}
          <Button asChild className="shadow-lg shadow-blue-500/20 flex-1 md:flex-none">
            <Link href="/admin/products/new">
              <PlusIcon className="w-4 h-4 mr-2" />
              Nuevo Producto
            </Link>
          </Button>
        </div>
      </div>

      {/* Product Statistics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Box size={18} />
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400">Total Productos</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{stats?.products || 0}</p>
          <p className="text-[10px] text-slate-500 font-medium mt-1 uppercase tracking-wider">Modelos registrados</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CheckCircle2 size={18} />
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400">Stock Disponible</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{stats?.products ? stats.products - (quickStats?.outOfStock || 0) : 0}</p>
          <p className="text-[10px] text-emerald-600 font-medium mt-1 uppercase tracking-wider">Items con existencia</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-amber-50 text-amber-600 rounded-lg">
              <AlertTriangle size={18} />
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400">Stock Crítico</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{quickStats?.lowStock || 0}</p>
          <p className="text-[10px] text-amber-600 font-medium mt-1 uppercase tracking-wider">Necesitan reposición</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
              <Trash2 size={18} />
            </div>
            <span className="text-[10px] font-black uppercase text-slate-400">Sin Existencia</span>
          </div>
          <p className="text-2xl font-black text-slate-900">{quickStats?.outOfStock || 0}</p>
          <p className="text-[10px] text-rose-600 font-medium mt-1 uppercase tracking-wider">Agotados totalmente</p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
        <div className="flex items-center gap-2 mb-4 px-2">
          <Layers size={14} className="text-slate-400" />
          <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">Distribución por Categoría</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <div key={cat.name} className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
              <span className="text-xs font-bold text-slate-700">
                {CATEGORY_LABELS[cat.name as keyof typeof CATEGORY_LABELS] || cat.name}
              </span>
              <span className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-black rounded-lg">
                {cat.products}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AdminProductsTable products={products} />

      <div className="flex justify-center pb-10">
        <CustomPagination totalPages={data?.pages || 0} />
      </div>
    </div>
  );
};
