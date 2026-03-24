"use client";

import { CreditCard, Banknote, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  selectedMethod: string;
  onSelect: (id: string) => void;
}

const PAYMENT_METHODS = [
  {
    id: "transferencia",
    label: "Transferencia Bancaria",
    description: "Pagá desde tu banco enviando un comprobante",
    icon: Building2,
    color: "bg-green-50 border-green-200 hover:border-green-400",
    selectedColor: "bg-green-100 border-green-500 ring-4 ring-green-300/30",
  },
  {
    id: "efectivo",
    label: "Pago en Efectivo",
    description: "Pagá físicamente al confirmar tu compra",
    icon: Banknote,
    color: "bg-amber-50 border-amber-200 hover:border-amber-400",
    selectedColor: "bg-amber-100 border-amber-500 ring-4 ring-amber-300/30",
  },
];

export const CheckoutPaymentMethods = ({ selectedMethod, onSelect }: Props) => {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
          Método de Pago
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PAYMENT_METHODS.map((method) => {
          const isSelected = selectedMethod === method.id;
          const Icon = method.icon;

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onSelect(method.id)}
              className={cn(
                "flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 text-left relative overflow-hidden group",
                isSelected ? method.selectedColor : method.color
              )}
            >
              <div className={cn(
                "p-3 rounded-xl transition-all duration-300",
                isSelected ? "bg-white shadow-md scale-110" : "bg-white/70"
              )}>
                <Icon className={cn(
                  "w-6 h-6",
                  isSelected ? "text-primary" : "text-slate-600"
                )} />
              </div>
              <div className="flex-1">
                <p className={cn(
                  "font-bold text-base transition-colors",
                  isSelected ? "text-slate-900" : "text-slate-700"
                )}>
                  {method.label}
                </p>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {method.description}
                </p>
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedMethod === "transferencia" && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm space-y-3 animate-in slide-in-from-top-2">
          <p className="font-semibold text-slate-800">
            Datos para la Transferencia Bancaria:
          </p>
          <div className="space-y-1">
            <p><span className="font-medium text-slate-600">Banco:</span> Banco Provincia</p>
            <p><span className="font-medium text-slate-600">CVU / CBU:</span> 014000000000000000000</p>
            <p><span className="font-medium text-slate-600">Alias:</span> TIENDA.MAMAS.ROPA</p>
            <p><span className="font-medium text-slate-600">Titular:</span> Empresa Ficticia S.A.</p>
          </div>
          <p className="text-slate-500 text-xs pt-2">
            Importante: Al hacer click en &quot;Pagar Compra&quot;, enviaremos la solicitud de tu pedido. Te recordamos que la venta <strong>solo se confirmará y validará cuando un administrador verifique que la transferencia ingreso exitosamente a la cuenta</strong>. Por favor envianos el comprobante a nuestro WhatsApp una vez finalizado el proceso.
          </p>
        </div>
      )}

      {selectedMethod === "efectivo" && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-sm space-y-3 animate-in slide-in-from-top-2">
          <p className="font-semibold text-slate-800">
            Aviso sobre el Pago en Efectivo:
          </p>
          <p className="text-slate-600">
            Has seleccionado abonar tu pedido con dinero en efectivo en nuestra sucursal.
          </p>
          <p className="text-slate-500 text-xs">
            Importante: Al hacer click en &quot;Pagar Compra&quot;, la orden quedará en estado pendiente. <strong>Tu compra únicamente se dará por concluida cuando te acerques físicamente a abonar el pedido y nuestro administrador apruebe la operación desde nuestra plataforma</strong>. Acercate lo antes posible para evitar quedarte sin stock.
          </p>
        </div>
      )}
    </div>
  );
};
