"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { updateOrderStatusAction } from "@/admin/actions/update-order-status.action";
import { deleteOrderAction } from "@/admin/actions/delete-order.action";
import { useQueryClient } from "@tanstack/react-query";

interface OrderActionsProps {
  orderId: string;
  currentStatus: string;
}

export const OrderActions = ({ orderId, currentStatus }: OrderActionsProps) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const queryClient = useQueryClient();

  const handleUpdateStatus = async (newStatus: string) => {
    setIsUpdating(true);
    try {
      const success = await updateOrderStatusAction(orderId, newStatus);
      if (success) {
        toast.success(`Orden actualizada a ${newStatus}`);
        queryClient.invalidateQueries({ queryKey: ["admin_orders"] });
        queryClient.invalidateQueries({ queryKey: ["admin-dashboard-stats"] });
      } else {
        toast.error("Error al actualizar la orden");
      }
    } catch {
      toast.error("Error al actualizar la orden");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este reporte de compra?")) return;
    setIsUpdating(true);
    try {
      const success = await deleteOrderAction(orderId);
      if (success) {
        toast.success("Orden eliminada correctamente");
        queryClient.invalidateQueries({ queryKey: ["admin_orders"] });
      } else {
        toast.error("Error al eliminar la orden");
      }
    } catch {
      toast.error("Error al eliminar la orden");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {currentStatus === "pendiente" && (
        <>
          <Button
            size="sm"
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
            disabled={isUpdating}
            onClick={() => handleUpdateStatus("completado")}
          >
            {isUpdating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <CheckCircle className="w-4 h-4 mr-2" />}
            Aprobar Pago
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
            disabled={isUpdating}
            onClick={() => handleUpdateStatus("cancelado")}
            title="Rechazar y cancelar compra"
          >
            <XCircle className="w-4 h-4" />
          </Button>
        </>
      )}
      {currentStatus !== "pendiente" && (
        <Button
          size="sm"
          variant="outline"
          className="bg-slate-50 text-slate-500 border-slate-200 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
          disabled={isUpdating}
          onClick={handleDelete}
          title="Eliminar Reporte"
        >
          {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </Button>
      )}
    </div>
  );
};
