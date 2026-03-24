"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PencilIcon, Trash2, Plus, Minus, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { quickUpdateProductStockAction } from "@/admin/actions/quick-update-product-stock.action";
import { deleteProductAction } from "@/admin/actions/delete-product.action";
import { revalidateAdminProducts } from "@/admin/actions/revalidate-products";

interface Props {
  productId: string;
  currentStock: number;
}

export const ProductQuickActions = ({ productId, currentStock }: Props) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleUpdateStock = async (amount: number) => {
    const newStock = currentStock + amount;
    if (newStock < 0) return; // Limitar a minimo 0

    setIsUpdating(true);
    try {
      await quickUpdateProductStockAction(productId, newStock);
      await revalidateAdminProducts(); // Forzar refetch del servidor
      toast.success("Stock actualizado correctamente", {
        description: `El nuevo stock es de ${newStock} unidades.`,
      });
    } catch {
      toast.error("Error al actualizar el stock");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer.")) {
      return;
    }

    setIsDeleting(true);
    try {
      await deleteProductAction(productId);
      await revalidateAdminProducts(); // Forzar refetch
      toast.success("Producto eliminado exitosamente");
    } catch {
      toast.error("Error al eliminar el producto");
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleUpdateStock(-1)}
        disabled={isUpdating || isDeleting || currentStock <= 0}
        title="Restar 1 al stock"
        className="text-amber-500 hover:text-amber-600 hover:bg-amber-50"
      >
        {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Minus className="w-4 h-4" />}
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => handleUpdateStock(1)}
        disabled={isUpdating || isDeleting}
        title="Sumar 1 al stock"
        className="text-emerald-500 hover:text-emerald-600 hover:bg-emerald-50"
      >
        {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
      </Button>

      <Link href={`/admin/products/${productId}`}>
        <Button variant="ghost" size="icon" disabled={isUpdating || isDeleting} title="Editar producto">
          <PencilIcon className="w-4 h-4 text-blue-500" />
        </Button>
      </Link>

      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        disabled={isUpdating || isDeleting}
        title="Eliminar producto"
        className="text-red-500 hover:text-red-600 hover:bg-red-50"
      >
        {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
      </Button>
    </div>
  );
};
