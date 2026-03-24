"use client";

import { X, User, Users, Baby, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { UseFormRegister } from "react-hook-form";

interface Props {
  selectedCategory: string;
  selectedUnits: string[];
  availableUnits: string[];
  addUnit: (unit: string) => void;
  removeUnit: (unit: string) => void;
  selectedSizes: string[];
  availableSizes: string[];
  addSize: (size: string) => void;
  removeSize: (size: string) => void;
  register: UseFormRegister<any>;
  selectedGender?: string;
}

const genderOptions = [
  { id: "men", label: "Hombre", icon: User, color: "text-blue-600 bg-blue-50 border-blue-100", activeColor: "border-blue-600 ring-4 ring-blue-50 bg-blue-50" },
  { id: "women", label: "Mujer", icon: User, color: "text-pink-600 bg-pink-50 border-pink-100", activeColor: "border-pink-600 ring-4 ring-pink-50 bg-pink-50" },
  { id: "unisex", label: "Unisex", icon: Users, color: "text-purple-600 bg-purple-50 border-purple-100", activeColor: "border-purple-600 ring-4 ring-purple-50 bg-purple-50" },
  { id: "kid_boy", label: "Niño", icon: Baby, color: "text-sky-500 bg-sky-50 border-sky-100", activeColor: "border-sky-600 ring-4 ring-sky-50 bg-sky-50" },
  { id: "kid_girl", label: "Niña", icon: Baby, color: "text-rose-500 bg-rose-50 border-rose-100", activeColor: "border-rose-600 ring-4 ring-rose-50 bg-rose-50" },
];

export const ProductCategorySpecs = ({
  selectedCategory,
  selectedUnits,
  availableUnits,
  addUnit,
  removeUnit,
  selectedSizes,
  availableSizes,
  addSize,
  removeSize,
  register,
  selectedGender,
}: Props) => {
  const isRopa = selectedCategory === "ropa";

  return (
    <div className="space-y-6">
      {/* Sección de Género (Solo para Ropa) */}
      {isRopa && (
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center gap-2 mb-6">
            <Users className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-semibold text-slate-800">Público Objetivo</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {genderOptions.map((option) => {
              const Icon = option.icon;
              const isActive = selectedGender === option.id;
              
              return (
                <label
                  key={option.id}
                  className={cn(
                    "relative flex flex-col items-center justify-center p-4 border-2 rounded-2xl cursor-pointer transition-all hover:scale-105 active:scale-95 group",
                    isActive ? option.activeColor : "border-slate-100 bg-slate-50/50 hover:border-slate-200"
                  )}
                >
                  <input
                    type="radio"
                    value={option.id}
                    {...register("gender")}
                    className="absolute opacity-0"
                  />
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center mb-2 transition-all",
                    option.color,
                    isActive && "scale-110 shadow-inner"
                  )}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-widest transition-colors",
                    isActive ? "text-slate-900" : "text-slate-400 group-hover:text-slate-600"
                  )}>
                    {option.label}
                  </span>
                  
                  {isActive && (
                    <div className="absolute top-2 right-2 w-4 h-4 bg-white rounded-full flex items-center justify-center border border-slate-200 shadow-sm animate-in zoom-in duration-300">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                    </div>
                  )}
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Sección de Talles o Unidades */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-6">
          {isRopa ? "Talles Disponibles" : "Unidades / Medidas"}
        </h2>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(isRopa ? selectedSizes : selectedUnits).map((spec) => (
              <span
                key={spec}
                className={cn(
                  "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border transition-all",
                  isRopa
                    ? "bg-purple-100 text-purple-800 border-purple-200"
                    : "bg-blue-100 text-blue-800 border-blue-200"
                )}
              >
                {spec}
                <button
                  type="button"
                  onClick={() => (isRopa ? removeSize(spec) : removeUnit(spec))}
                  className="ml-2 hover:opacity-70 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
            {(isRopa ? availableSizes : availableUnits).map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => (isRopa ? addSize(spec) : addUnit(spec))}
                disabled={(isRopa ? selectedSizes : selectedUnits).includes(spec)}
                className={cn(
                  "px-3 py-1 rounded-full text-sm font-medium transition-all",
                  (isRopa ? selectedSizes : selectedUnits).includes(spec)
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                    : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                )}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
