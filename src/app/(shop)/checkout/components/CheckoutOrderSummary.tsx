"use client";

import { ShoppingCart, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/formatter";
import { getDiscountedPrice } from "@/shop/store/cart/cart.store";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cart: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  offers: any[];
  totalPrice: number;
  isLoading: boolean;
  errorMessage: string | null;
  onConfirm: () => void;
  onClearCart: () => void;
}

export const CheckoutOrderSummary = ({
  cart,
  offers,
  totalPrice,
  isLoading,
  errorMessage,
  onConfirm,
  onClearCart,
}: Props) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-24 space-y-6">
      <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
        <ShoppingCart className="w-6 h-6 text-primary" />
        Resumen
      </h2>

      <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        {cart.map((item, index) => {
          const key = `${item.id}-${item.selectedUnit || ''}-${item.selectedSize || ''}-${index}`;
          const formattedQty = Number.isInteger(item.quantity)
            ? item.quantity
            : item.quantity.toFixed(2);
          const { price: finalPrice, discount } = getDiscountedPrice(item, cart, offers);
          const subtotal = finalPrice * item.quantity;

          return (
            <div key={key} className="flex gap-4 py-4 group">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 shadow-sm transition-transform group-hover:scale-105">
                <img
                  src={item.images[0] || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="text-sm font-bold text-slate-800 truncate leading-tight mb-1">
                  {item.title}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {formattedQty} {item.selectedUnit}
                  </span>
                  <span className="text-xs text-slate-400">×</span>
                  <span className="text-xs font-semibold text-slate-600">
                    {formatCurrency(finalPrice)}
                  </span>
                  {discount > 0 && (
                    <span className="text-[10px] text-slate-400 line-through opacity-70">
                      {formatCurrency(item.price)}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-col justify-center text-right">
                <p className="text-sm font-bold text-slate-900">
                  {formatCurrency(subtotal)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-100 pt-6 space-y-3">
        <div className="flex justify-between text-sm text-slate-500 font-medium">
          <span>Subtotal productos</span>
          <span>{formatCurrency(totalPrice)}</span>
        </div>
        <div className="flex justify-between items-end pt-2">
          <span className="text-base font-semibold text-slate-700">Total Final</span>
          <span className="text-2xl font-black text-primary tracking-tight">
            {formatCurrency(totalPrice)}
          </span>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl animate-in fade-in zoom-in duration-200">
          <div className="flex items-start gap-3 text-red-700 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-semibold leading-relaxed">{errorMessage}</p>
              {errorMessage.includes("vacía tu carrito") && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={onClearCart}
                  className="w-full font-bold shadow-md active:scale-95 transition-transform"
                >
                  Vaciar Carrito para Reintentar
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="pt-2">
        <Button
          onClick={onConfirm}
          disabled={isLoading}
          size="lg"
          className="w-full h-14 text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98] transition-all"
        >
          {isLoading ? (
            <span className="flex items-center gap-3">
              <Loader2 className="w-6 h-6 animate-spin" />
              Procesando...
            </span>
          ) : (
            "Confirmar Compra"
          )}
        </Button>
      </div>

      <p className="text-[11px] text-center text-slate-400 font-medium leading-relaxed px-4">
        Al confirmar, aceptás los <span className="underline cursor-pointer">términos de servicio</span> y políticas de privacidad.
      </p>
    </div>
  );
};
