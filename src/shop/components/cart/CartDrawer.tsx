"use client";

import { useCartStore, getDiscountedPrice } from "@/shop/store/cart/cart.store";
import { useOffersStore } from "@/shop/store/offers/offers.store";
import { formatCurrency } from "@/lib/formatter";
import { ShoppingCart, X, Plus, Minus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer = ({ isOpen, onClose, onCheckout }: Props) => {
  const cart = useCartStore((state) => state.cart);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const updateQuantity = useCartStore((state) => state.updateProductQuantity);
  const removeProduct = useCartStore((state) => state.removeProduct);
  const offers = useOffersStore((state) => state.offers);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/40 z-100 transition-opacity"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-101 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">Tu Carrito ({totalItems})</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="rounded-full"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 space-y-4">
              <ShoppingCart className="w-16 h-16 opacity-20" />
              <p>Tu carrito está vacío</p>
              <Button variant="outline" onClick={onClose}>
                Seguir Comprando
              </Button>
            </div>
          ) : (
            cart.map((item) => {
              const key = `${item.id}-${item.selectedUnit}-${item.offerId || "none"}`;
              const isDecimal = ["kg", "L"].includes(item.selectedUnit);
              const step = isDecimal ? 0.5 : 1;
              const { price: finalPrice, discount } = getDiscountedPrice(
                item,
                cart,
                offers,
              );

              // Buscar si es parte de una oferta para mostrar label
              const offer = item.offerId ? offers.find(o => o.id === item.offerId) : null;

              const handleDecrease = () => {
                if (item.quantity <= step) removeProduct(item);
                else updateQuantity(item, item.quantity - step);
              };

              const handleIncrease = () => {
                updateQuantity(item, item.quantity + step);
              };

              // Ensure quantity looks good, e.g. "1.5 kg" vs "2 u"
              const formattedQty = Number.isInteger(item.quantity)
                ? item.quantity
                : item.quantity.toFixed(2);

              return (
                <div
                  key={key}
                  className={cn(
                    "flex gap-4 p-3 bg-slate-50 rounded-xl border border-slate-100 relative group transition-all",
                    item.offerId && "border-blue-200 bg-blue-50/30"
                  )}
                >
                  {item.offerId && (
                    <div className="absolute -top-2 left-3 px-2 py-0.5 bg-blue-600 text-[8px] text-white font-black uppercase tracking-tighter rounded-full z-10 shadow-sm">
                      {offer?.title || "Pack Oferta"}
                    </div>
                  )}

                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-white shrink-0 border border-slate-200">
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col gap-1 pr-6">
                    <p className="font-semibold text-sm leading-tight text-slate-800 line-clamp-2">
                      {item.title}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-primary">
                        {formatCurrency(finalPrice)}{" "}
                        <span className="text-xs text-slate-500 font-normal">
                          / {item.selectedUnit}
                        </span>
                      </p>
                      {(discount > 0 || (offer && offer.discountPercentage && offer.discountPercentage > 0)) && (
                        <span className="text-xs text-slate-400 line-through">
                          {formatCurrency(item.price)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 mt-auto pt-2">
                      <div className="flex items-center bg-white rounded-md border border-slate-200 overflow-hidden">
                        <button
                          onClick={handleDecrease}
                          className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-red-500 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-12 text-center text-sm font-semibold">
                          {formattedQty}
                        </span>
                        <button
                          onClick={handleIncrease}
                          className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-blue-500 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeProduct(item)}
                      className="absolute top-3 right-3 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t bg-slate-50 p-6 space-y-4">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total Estimado</span>
              <span className="text-primary text-xl">
                {formatCurrency(totalPrice)}
              </span>
            </div>
            <Button
              onClick={onCheckout}
              className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base shadow-lg rounded-xl font-semibold"
            >
              Pagar / Abonar compra
            </Button>
          </div>
        )}
      </div>
    </>
  );
};
