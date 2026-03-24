"use client";

import { cn } from "@/lib/utils";

interface Props {
  title: string;
  categoryId: string;
}

export const CategoryHeader = ({ title, categoryId }: Props) => {
  const isOfertas = categoryId === "ofertas";

  return (
    <header className={cn(
      "py-16 px-4 lg:px-8 mb-8 overflow-hidden relative",
      isOfertas ? "bg-red-50" : "bg-slate-50"
    )}>
      {isOfertas && (
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      )}
      <div className="container mx-auto relative z-10">
        <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 capitalize mb-4">
          {title}
        </h1>
        <p className="text-slate-500 text-lg lg:text-xl font-medium max-w-2xl leading-relaxed">
          {isOfertas
            ? "Agrupamos las mejores promociones y combos exclusivos para vos. Llevá más pagando menos."
            : `Explorá nuestra selección premium de ${title.toLowerCase()} y encontrá lo que necesitás.`}
        </p>
      </div>
    </header>
  );
};
