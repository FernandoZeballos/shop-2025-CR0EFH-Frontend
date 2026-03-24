"use client";

import { useEffect, useState } from "react";
import { OfferCard } from "./OfferCard";
import { useOffersStore } from "../store/offers/offers.store";
import type { OfferResponse } from "@/admin/actions/offers.actions";
import { Loader2 } from "lucide-react";

export const ActiveOffersGrid = () => {
  const { offers, loading, fetchOffers } = useOffersStore();

  useEffect(() => {
    fetchOffers();
  }, [fetchOffers]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <div className="text-center py-32">
        <h3 className="text-2xl font-semibold text-slate-800 mb-2">
          No hay ofertas activas
        </h3>
        <p className="text-slate-500">
          Vuelve más tarde para descubrir nuevas promociones especiales.
        </p>
      </div>
    );
  }

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-light mb-4">
            Ofertas y Combos Exclusivos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Aprovecha nuestros descuentos especiales por tiempo limitado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      </div>
    </section>
  );
};
