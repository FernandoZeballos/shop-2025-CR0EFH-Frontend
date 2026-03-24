"use client";

import { Tag, CheckCircle, AlertTriangle } from "lucide-react";
import { Offer } from "@/shop/interfaces/offer.schema";

interface Props {
  offers: Offer[];
}

export const OfferStats = ({ offers }: Props) => {
  const activeCount = offers.filter(o => o.active).length;
  const inactiveCount = offers.length - activeCount;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
          <Tag className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Total Ofertas</p>
          <p className="text-2xl font-black text-slate-900">{offers.length}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
          <CheckCircle className="w-6 h-6 text-green-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Ofertas Activas</p>
          <p className="text-2xl font-black text-green-600">{activeCount}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-500">Pausadas</p>
          <p className="text-2xl font-black text-amber-600">{inactiveCount}</p>
        </div>
      </div>
    </div>
  );
};
