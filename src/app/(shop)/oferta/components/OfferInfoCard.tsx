"use client";

import { Tag } from "lucide-react";
import { Offer } from "@/shop/interfaces/offer.schema";

interface Props {
  offer: Offer;
}

export const OfferInfoCard = ({ offer }: Props) => {
  const isBundle = offer.offerType === "bundle";
  const isVolume = offer.offerType === "volume";

  return (
    <div className="flex flex-col items-center mb-12 text-center max-w-2xl mx-auto bg-white p-8 rounded-3xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-2">
        <Tag className="w-5 h-5 text-primary" />
        Productos incluidos en esta promoción
      </h2>
      
      {isBundle && offer.exclusiveProduct ? (
        <p className="text-slate-600 text-lg">
          Llevá los productos de la lista y obtené{" "}
          <strong className="text-primary">{offer.exclusiveProduct.title}</strong>{" "}
          {offer.discountPercentage === 100 ? (
            <strong className="text-red-500">TOTALMENTE GRATIS (De Regalo)</strong>
          ) : (
            <>
              con un{" "}
              <strong className="text-red-500">{offer.discountPercentage}% de descuento</strong>
            </>
          )}
          .
        </p>
      ) : isBundle ? (
        <p className="text-slate-600 text-lg">
          Aprovechá este combo y obtené un{" "}
          <strong className="text-red-500">{offer.discountPercentage}% de descuento</strong> al
          combinarlos en tu carrito.
        </p>
      ) : isVolume ? (
        <p className="text-slate-600 text-lg">
          Disfrutá del beneficio por cantidad: llevá{" "}
          <strong className="text-primary">{offer.buyQuantity}</strong> y pagá solo{" "}
          <strong className="text-primary">{offer.payQuantity}</strong>.
        </p>
      ) : (
        <p className="text-slate-600 text-lg">
          Todos estos artículos tienen un{" "}
          <strong className="text-red-500">{offer.discountPercentage}% de descuento directo</strong>{" "}
          ya aplicado.
        </p>
      )}
    </div>
  );
};
