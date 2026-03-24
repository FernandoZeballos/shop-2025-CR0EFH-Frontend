"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/shop/store/cart/cart.store";
import { useOffersStore } from "@/shop/store/offers/offers.store";
import { useAuthStore } from "@/auth/store/auth.store";
import { placeOrderAction } from "@/admin/actions/place-order.action";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShoppingCart, ArrowLeft, Loader2, MapPin } from "lucide-react";

// Sub-componentes
import { CheckoutOrderSummary } from "./components/CheckoutOrderSummary";
import { CheckoutPaymentMethods } from "./components/CheckoutPaymentMethods";

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useCartStore((state) => state.cart);
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const clearCart = useCartStore((state) => state.clearCart);
  const offers = useOffersStore((state) => state.offers);
  const { token, authStatus } = useAuthStore();

  const [isMounted, setIsMounted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("transferencia");
  const [isLoading, setIsLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [contactInfo, setContactInfo] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });

  useEffect(() => {
    setIsMounted(true);
    if (authStatus === "not-authenticated") {
      router.replace("/auth/login?redirectTo=/checkout");
    }
  }, [authStatus, router]);

  if (!isMounted || authStatus === "checking" || authStatus === "not-authenticated") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-medium">Cargando checkout...</p>
      </div>
    );
  }

  // Vista de éxito
  if (orderSuccess) {
    // Redirigimos usando un timeout o dejamos que el usuario haga click, pero para solucionar
    // el error, no podemos llamar router.push durante el renderizado.
    setTimeout(() => {
      router.push("/checkout/ticket/" + orderSuccess);
    }, 0);
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 animate-in fade-in">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-medium">Orden confirmada. Redirigiendo...</p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-md mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto ring-8 ring-slate-50/50">
            <ShoppingCart className="w-12 h-12 text-slate-300" />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Tu carrito está vacío</h1>
            <p className="text-slate-500 leading-relaxed">Agregá productos antes de continuar al pago para poder procesar tu orden.</p>
          </div>
          <Button onClick={() => router.push("/")} size="lg" className="w-full h-14 rounded-2xl shadow-xl">
            <ArrowLeft className="w-5 h-5 mr-2" /> Volver a la Tienda
          </Button>
        </div>
      </section>
    );
  }

  const handleConfirmOrder = async () => {
    if (!contactInfo.name.trim() || !contactInfo.phone.trim()) {
      setErrorMessage("Por favor completá tu nombre y teléfono.");
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const items = cart.map(item => ({ productId: item.id, quantity: Math.ceil(item.quantity) }));
      const order = await placeOrderAction(
        items, 
        paymentMethod, 
        token ?? undefined,
        {
          shippingAddress: contactInfo.address,
          contactPhone: contactInfo.phone,
          customerName: contactInfo.name,
          notes: contactInfo.notes,
        }
      );
      
      clearCart();
      
      if (paymentMethod === "mercadopago") {
        toast.info("Redirigiendo a Mercado Pago...", { duration: 5000 });
        // En un futuro acá iría: window.location.href = order.mercadopagoInitPoint;
      }
      
      setOrderSuccess(order.id);
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Error desconocido";
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-slate-50/50 min-h-screen">
      <div className="container mx-auto max-w-6xl px-4 lg:px-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-8 hover:bg-slate-200/50 text-slate-600 transition-all active:scale-95">
          <ArrowLeft className="w-4 h-4 mr-2" /> Regresar
        </Button>

        <header className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight mb-2">Finalizar Compra</h1>
          <p className="text-slate-500 font-medium">Completá tus datos para recibir tu pedido</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Columna Izquierda: Formulario + Pago */}
          <div className="lg:col-span-7 space-y-10">
            
            <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 tracking-tight">Datos de Entrega</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label htmlFor="name" className="text-sm font-bold text-slate-700">Nombre completo *</Label>
                  <Input id="name" placeholder="Ej: Maria García" className="h-12 rounded-xl" value={contactInfo.name} onChange={e => setContactInfo({...contactInfo, name: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <Label htmlFor="phone" className="text-sm font-bold text-slate-700">WhatsApp / Teléfono *</Label>
                  <Input id="phone" placeholder="Ej: 11 1234 5678" className="h-12 rounded-xl" value={contactInfo.phone} onChange={e => setContactInfo({...contactInfo, phone: e.target.value})} />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="address" className="text-sm font-bold text-slate-700">Dirección Exacta</Label>
                <Input id="address" placeholder="Calle, número, depto, barrio" className="h-12 rounded-xl" value={contactInfo.address} onChange={e => setContactInfo({...contactInfo, address: e.target.value})} />
              </div>

              <div className="space-y-3">
                <Label htmlFor="notes" className="text-sm font-bold text-slate-700">Anotaciones (opcional)</Label>
                <Input id="notes" placeholder="Ej: Portón blanco, timbre roto..." className="h-12 rounded-xl" value={contactInfo.notes} onChange={e => setContactInfo({...contactInfo, notes: e.target.value})} />
              </div>
            </div>

            <CheckoutPaymentMethods selectedMethod={paymentMethod} onSelect={setPaymentMethod} />
          </div>

          {/* Columna Derecha: Resumen de Orden */}
          <div className="lg:col-span-5">
            <CheckoutOrderSummary 
              cart={cart} offers={offers} totalPrice={totalPrice} 
              isLoading={isLoading} errorMessage={errorMessage}
              onConfirm={handleConfirmOrder} onClearCart={clearCart}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
