"use client";

import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProductsAction } from "@/shop/actions/get-products.action";
import { ProductsGrid } from "@/shop/components/ProductsGrid";
import { CustomPagination } from "@/components/custom/CustomPagination";
import { Loader2, ArrowUpDown, FilterX } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  initialData: any;
  defaultLimit?: number;
}

export const PaginatedCatalog = ({ initialData, defaultLimit = 12 }: Props) => {
  const [page, setPage] = useState(1);
  const [limit] = useState(defaultLimit);
  const catalogRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, isPlaceholderData, isFetching } = useQuery({
    queryKey: ["home-catalog", { page, limit }],
    queryFn: () => getProductsAction({ 
      limit, 
      offset: (page - 1) * limit 
    }),
    placeholderData: (previousData) => previousData,
    initialData: page === 1 ? initialData : undefined,
    staleTime: 1000 * 60 * 5,
  });

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Scroll suave solo hasta el inicio del catálogo, no arriba de todo
    if (catalogRef.current) {
      catalogRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section 
      ref={catalogRef} 
      id="catalog" 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-28"
    >
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-black uppercase tracking-tight text-slate-900">Nuestro Catálogo</h2>
            {isFetching && <Loader2 className="w-5 h-5 animate-spin text-blue-600" />}
          </div>
          <p className="text-slate-500 font-medium italic">Calidad y amor en cada producto</p>
        </div>

        <div className="flex items-center gap-4 bg-slate-50 p-2 rounded-2xl border border-slate-100">
          <div className="px-4 py-2 bg-white rounded-xl shadow-sm text-[10px] font-black uppercase text-slate-900 border border-slate-100">
            Total: {data?.count || 0}
          </div>
        </div>
      </div>

      <div className={cn(
        "transition-opacity duration-300",
        isPlaceholderData ? "opacity-50" : "opacity-100"
      )}>
        <ProductsGrid products={data?.products || []} />
      </div>

      {data?.pages > 1 && (
        <div className="flex justify-center pt-10">
          <div className="flex items-center justify-center space-x-2">
            <button
              disabled={page === 1 || isFetching}
              onClick={() => handlePageChange(page - 1)}
              className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-xs font-black uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all"
            >
              Anteriores
            </button>

            <div className="flex gap-2">
              {Array.from({ length: data.pages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePageChange(idx + 1)}
                  className={cn(
                    "w-10 h-10 rounded-xl text-xs font-black transition-all",
                    page === idx + 1 
                      ? "bg-slate-900 text-white shadow-xl shadow-slate-200" 
                      : "bg-white border border-slate-200 text-slate-400 hover:border-slate-900 hover:text-slate-900"
                  )}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button
              disabled={page === data.pages || isFetching}
              onClick={() => handlePageChange(page + 1)}
              className="px-6 py-3 rounded-xl bg-white border border-slate-200 text-xs font-black uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all"
            >
              Siguientes
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
