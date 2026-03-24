"use client";

import { useEffect, useState } from "react";
import { AdminTitle } from "@/admin/components/AdminTitle";
import { Button } from "@/components/ui/button";
import {
  Package,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Download,
} from "lucide-react";
import {
  getInventoryReportAction,
  type InventoryReport,
} from "@/admin/actions/get-inventory-report.action";

const STATUS_STYLES: Record<string, string> = {
  CRITICAL: "bg-red-100 text-red-700",
  WARNING: "bg-yellow-100 text-yellow-700",
  OUT_OF_STOCK: "bg-gray-900 text-white",
};

const STATUS_LABELS: Record<string, string> = {
  CRITICAL: "CRÍTICO",
  WARNING: "BAJO",
  OUT_OF_STOCK: "SIN STOCK",
};

export default function AdminReportsPage() {
  const [report, setReport] = useState<InventoryReport | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReport();
  }, []);

  const loadReport = async () => {
    setLoading(true);
    const data = await getInventoryReportAction();
    setReport(data);
    setLoading(false);
  };

  if (loading) {
    return (
      <>
        <AdminTitle
          title="Inventario y Productos"
          subtitle="Visión general de stock, movimiento y salud del producto."
        />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
        </div>
      </>
    );
  }

  const kpis = report?.kpis || {
    totalSkus: 0,
    lowStockAlerts: 0,
    outOfStock: 0,
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <AdminTitle
          title="Inventario y Productos"
          subtitle="Visión general de stock, movimiento y salud del producto."
        />
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Exportar Reporte
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <KpiCard
          title="Total SKUs"
          value={kpis.totalSkus.toLocaleString()}
          icon={Package}
          iconColor="text-blue-600 bg-blue-100"
        />
        <KpiCard
          title="Alertas de Stock Bajo"
          value={kpis.lowStockAlerts.toString()}
          icon={AlertTriangle}
          iconColor="text-amber-600 bg-amber-100"
        />
        <KpiCard
          title="Sin Stock"
          value={kpis.outOfStock.toString()}
          icon={XCircle}
          iconColor="text-red-600 bg-red-100"
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
        {/* Low Stock Alerts Table - spans 3 columns */}
        <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Alertas Urgentes de Stock Bajo
            </h2>
          </div>

          {report?.urgentLowStock && report.urgentLowStock.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="text-xs text-gray-500 uppercase border-b">
                  <th className="pb-3 text-left font-medium">Producto</th>
                  <th className="pb-3 text-center font-medium">En Stock</th>
                  <th className="pb-3 text-center font-medium">Umbral</th>
                  <th className="pb-3 text-center font-medium">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {report.urgentLowStock.map((product) => (
                  <tr key={product.id} className="group">
                    <td className="py-4">
                      <p className="font-medium text-gray-900 text-sm">
                        {product.title}
                      </p>
                    </td>
                    <td className="py-4 text-center">
                      <span
                        className={`font-bold ${product.stock <= 0 ? "text-red-600" : product.stock <= product.threshold / 2 ? "text-red-500" : "text-amber-500"}`}
                      >
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-4 text-center text-gray-500">
                      {product.threshold}
                    </td>
                    <td className="py-4 text-center">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${STATUS_STYLES[product.status]}`}
                      >
                        {STATUS_LABELS[product.status]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-400 py-8">
              No hay alertas de stock bajo actualmente. ¡Excelente!
            </p>
          )}
        </div>

        {/* Product Performance - spans 2 columns */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">
            Rendimiento de Productos
          </h2>

          {report?.topPerformer && (
            <div className="mb-6">
              <p className="text-xs text-gray-500 uppercase font-medium mb-3">
                Top Performer
              </p>
              <div className="bg-gray-50 rounded-lg p-4 flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">
                    {report.topPerformer.title}
                  </p>
                  <p className="text-sm text-gray-500">
                    {report.topPerformer.sales} ventas este mes
                  </p>
                </div>
              </div>
            </div>
          )}

          {report?.slowMoving && report.slowMoving.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 uppercase font-medium mb-3">
                Movimiento Lento
              </p>
              <div className="space-y-3">
                {report.slowMoving.map((item, idx) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-gray-400 w-6">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span className="text-sm text-gray-700">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-red-500">
                      {item.sales} unid.
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function KpiCard({
  title,
  value,
  icon: Icon,
  iconColor,
  subtitle,
}: {
  title: string;
  value: string;
  icon: React.ElementType;
  iconColor: string;
  subtitle?: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`p-2.5 rounded-lg ${iconColor}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}
