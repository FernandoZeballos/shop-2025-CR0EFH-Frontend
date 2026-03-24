"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuthStore } from "@/auth/store/auth.store";
import { useQuery } from "@tanstack/react-query";
import { getOrderByIdAction } from "@/admin/actions/get-order-by-id.action";
import { CheckCircle, Clock, Building2, Banknote, Receipt, ArrowLeft, Loader2, AlertTriangle, Package2, Download, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function TicketPage() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;
  const { token, authStatus } = useAuthStore();
  
  useEffect(() => {
    if (authStatus === "not-authenticated") {
      router.replace("/auth/login");
    }
  }, [authStatus, router]);

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderByIdAction(orderId, token!),
    enabled: authStatus === "authenticated" && !!token,
    refetchInterval: 3000, // Consultar cada 3 segundos
  });

  // Guardar ID de la última orden para el botón flotante
  useEffect(() => {
    if (orderId) {
      localStorage.setItem("last_order_id", orderId);
    }
  }, [orderId]);

  if (authStatus === "checking" || (authStatus === "authenticated" && isLoading)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-slate-500 font-medium">Cargando tu ticket...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-2" />
        <h1 className="text-2xl font-bold text-slate-800">Orden no encontrada</h1>
        <p className="text-slate-500">No pudimos encontrar el detalle de esta orden.</p>
        <Button onClick={() => router.push("/")} className="mt-4">
          <ArrowLeft className="w-4 h-4 mr-2" /> Volver a la Tienda
        </Button>
      </div>
    );
  }

  const isPending = order.status === "pendiente";

  return (
    <section className="py-12 bg-slate-50 min-h-screen">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="flex justify-start mb-6 print:hidden">
          <Button variant="ghost" onClick={() => router.push("/")} className="text-slate-600">
            <ArrowLeft className="w-4 h-4 mr-2" /> Volver a la Tienda
          </Button>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative">
          
          {/* Cabecera del Vendedor / Ticket */}
          <div className="bg-slate-900 px-8 py-10 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-2">
              <Receipt className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight italic uppercase">¡Orden Generada!</h1>
            <p className="text-white/70 text-sm max-w-sm">
              Guardá esta pantalla o capturá este comprobante. Es tu garantía para el seguimiento o retiro del pedido.
            </p>
          </div>

          {/* Ticket Body */}
          <div className="p-8 sm:p-12 space-y-8">
            {/* Info y Estado */}
            <div className={`p-6 border-2 rounded-2xl flex flex-col sm:flex-row items-center gap-4 ${isPending ? "bg-amber-50 border-amber-200" : "bg-green-50 border-green-200"}`}>
              {isPending ? (
                <Clock className="w-10 h-10 text-amber-500 shrink-0" />
              ) : (
                <CheckCircle className="w-10 h-10 text-green-500 shrink-0" />
              )}
              <div className="flex-1 text-center sm:text-left">
                <h2 className={`text-lg font-bold ${isPending ? "text-amber-800" : "text-green-800"}`}>
                  {isPending ? "Tu compra está PENDIENTE de pago / validación" : "Pago Aprobado"}
                </h2>
                <p className={`text-sm ${isPending ? "text-amber-700/80" : "text-green-700/80"} mt-1`}>
                  Esta orden no será enviada o entregada hasta que un administrador valide el pago.
                </p>
              </div>
            </div>

            {/* Cancelación */}
            <div className="p-6 bg-red-50 border-2 border-red-100 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="font-black text-red-900 uppercase tracking-tighter italic">¿Necesitás cancelar?</h3>
              </div>
              <p className="text-sm text-red-800/80 leading-relaxed font-medium">
                Si cometiste un error o querés cancelar tu compra, por favor comunicate inmediatamente con nosotros al email <strong className="text-red-900">daki00two@gmail.com</strong> o vía WhatsApp al <strong className="text-red-900">1135956230</strong>.
              </p>
            </div>

            {/* Número Único Obligatorio */}
            <div className="text-center py-6 border-y border-dashed border-slate-300">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-2">ID ÚNICO DE COMPRA</p>
              <p className="text-2xl sm:text-3xl font-black text-primary tracking-tighter break-all">
                {order.id.split("-")[0].toUpperCase()}-{order.id.split("-")[1].toUpperCase()}
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Con este código verificaremos tu identidad y pedido.
              </p>
            </div>

            {/* Metodo de Pago Elegido */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900">Instrucciones de Pago</h3>
              {order.paymentMethod === "efectivo" ? (
                <div className="bg-slate-50 p-6 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    Pago en Efectivo (Presencial)
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Dirígete a nuestro establecimiento local presentándote con tu Nombre completo <strong>({order.user.fullName})</strong> y el ID único de compra mencionado arriba. Al abonar el total, nosotros actualizaremos el estado de tu orden para darte luz verde.
                  </p>
                </div>
              ) : (
                <div className="bg-slate-50 p-6 rounded-xl space-y-3">
                  <div className="flex items-center gap-2 font-bold text-slate-800">
                    <Building2 className="w-5 h-5 text-indigo-600" />
                    Transferencia Bancaria
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Realizá una transferencia o depósito por el total exacto a la siguiente cuenta y comunícate con nosotros vía WhatsApp adjuntándole este Ticket y el comprobante del banco:
                  </p>
                  <div className="bg-white p-4 rounded-lg border border-slate-200 text-sm space-y-1 mt-2">
                    <p><span className="font-semibold">CBU/CVU:</span> 014000000000000000000</p>
                    <p><span className="font-semibold">Alias:</span> TIENDA.MAMAS.ROPA</p>
                    <p><span className="font-semibold">Titular:</span> Empresa Ficticia S.A.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Listado de Productos Adquiridos */}
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Package2 className="w-5 h-5 text-slate-600" />
                Resumen de tu compra
              </h3>
              <div className="divide-y divide-slate-100 bg-white border border-slate-200 rounded-xl overflow-hidden">
                {order.items.map((item) => (
                  <div key={item.id} className="p-4 flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      {item.product.images?.[0]?.url ? (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-300">
                          <Package2 className="w-8 h-8" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-800 line-clamp-1">{item.product.title}</p>
                      <p className="text-sm text-slate-500">Cantidad: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-800">${(item.priceAtPurchase * item.quantity).toLocaleString()}</p>
                      <p className="text-xs text-slate-400">${item.priceAtPurchase.toLocaleString()} c/u</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resumen Rapido */}
            <div className="bg-slate-100 p-6 rounded-2xl flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-500 mb-1">Total a pagar:</p>
                <p className="text-3xl font-black text-slate-900">${order.total.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500 mb-1">Fecha:</p>
                <p className="font-semibold text-slate-700">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Acciones Finales */}
            <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row gap-4 print:hidden">
              <Button 
                onClick={() => window.print()}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-12"
              >
                <Download className="w-5 h-5 mr-2" />
                Descargar Comprobante / PDF
              </Button>
              <Button 
                variant="outline"
                onClick={() => router.push("/")}
                className="flex-1 border-2 border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl h-12"
              >
                <ShoppingBag className="w-5 h-5 mr-2" />
                Seguir Comprando
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
