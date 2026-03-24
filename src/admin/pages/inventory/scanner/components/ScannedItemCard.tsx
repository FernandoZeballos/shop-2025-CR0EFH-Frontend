"use client";

import { Package, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScannedProduct } from "@/admin/interfaces/scanner.schema";

interface Props {
  product: ScannedProduct;
  isSelected: boolean;
  onSelect: () => void;
  isValid: boolean;
}

export const ScannedItemCard = ({ product, isSelected, onSelect, isValid }: Props) => {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "w-full text-left p-4 rounded-2xl border-2 transition-all duration-200 group relative overflow-hidden",
        isSelected 
          ? "bg-blue-50 border-blue-500 shadow-md ring-4 ring-blue-100/50" 
          : "bg-white border-slate-100 hover:border-slate-300"
      )}
    >
      <div className="flex items-start gap-4">
        <div className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors",
          isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
        )}>
          <Package className="w-6 h-6" />
        </div>
        
        <div className="flex-1 min-w-0 pr-6">
          <p className={cn(
            "font-bold truncate text-sm",
            isSelected ? "text-blue-900" : "text-slate-700"
          )}>
            {product.title}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs font-black text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase tracking-tighter">
              {product.quantity} un.
            </span>
            <span className="text-xs font-semibold text-slate-400">
              ${product.price} c/u
            </span>
          </div>
        </div>
      </div>

      <div className="absolute top-4 right-4">
        {isValid ? (
          <CheckCircle2 className="w-5 h-5 text-green-500" />
        ) : (
          <AlertCircle className="w-5 h-5 text-amber-500 animate-pulse" />
        )}
      </div>

      {isSelected && (
        <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-600 animate-in slide-in-from-left duration-300" />
      )}
    </button>
  );
};
