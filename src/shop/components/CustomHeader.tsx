"use client";

import { useRef, useEffect, useState, type KeyboardEvent } from "react";
import { Search, Shield, LogOut, LogIn, ShoppingCart, X, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  useParams,
  useSearchParams,
  useRouter,
  usePathname,
} from "next/navigation";
import { cn } from "@/lib/utils";
import { CustomLogo } from "@/components/custom/CustomLogo";
import { useAuthStore } from "@/auth/store/auth.store";
import { useOffersStore } from "@/shop/store/offers/offers.store";
import { useCartStore } from "@/shop/store/cart/cart.store";
import { useSearch } from "@/shop/hooks/useSearch";
import { formatCurrency } from "@/lib/formatter";
import type { Category } from "@/interfaces/product.interface";

const NAV_CATEGORIES: { id: Category; label: string }[] = [
  { id: "ropa", label: "Ropa" },
  { id: "cosmetica", label: "Cosmética" },
  { id: "regalos", label: "Regalos" },
  { id: "impresiones", label: "Impresiones" },
];

export const CustomHeader = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = useParams();

  const { authStatus, isAdmin, logout } = useAuthStore();
  const { offers, fetchOffers } = useOffersStore();
  const isOffersEnabled = offers.length > 0;

  const [isMounted, setIsMounted] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const totalPrice = useCartStore((state) => state.getTotalPrice());
  const setCartOpen = useCartStore((state) => state.setCartOpen);

  const categoryId = params?.categoryId as string | undefined;

  const [isClothingMenuOpen, setIsClothingMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(searchParams?.get("query") || "");
  const [showResults, setShowResults] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { data: searchResults, isLoading: isSearching } = useSearch(searchValue);

  useEffect(() => {
    setIsMounted(true);
    fetchOffers();
  }, [fetchOffers]);

  const handleSearch = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    executeSearch(searchValue);
  };

  const executeSearch = (value: string) => {
    setShowResults(false);
    const newSearchParams = new URLSearchParams(searchParams?.toString() || "");
    if (!value) {
      newSearchParams.delete("query");
    } else {
      newSearchParams.set("query", value);
    }
    
    if (pathname === "/") {
      newSearchParams.set("scrollTo", "catalog");
    }

    router.replace(`${pathname}?${newSearchParams.toString()}`);
  };

  const clearSearch = () => {
    setSearchValue("");
    if (inputRef.current) inputRef.current.value = "";
    executeSearch("");
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-2 lg:gap-4">
          
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <CustomLogo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 flex-1 justify-center px-2">
            <Link
              href="/"
              className={cn(
                "text-[11px] xl:text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-300",
                !categoryId && pathname === "/"
                  ? "bg-slate-900 text-white shadow-lg shadow-slate-200"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
              )}
            >
              Inicio
            </Link>

            {NAV_CATEGORIES.map((cat) => {
              const isRopa = cat.id === "ropa";
              const isSelected = categoryId === cat.id;

              return (
                <div
                  key={cat.id}
                  className="relative group"
                  onMouseEnter={() => isRopa && setIsClothingMenuOpen(true)}
                  onMouseLeave={() => isRopa && setIsClothingMenuOpen(false)}
                >
                  <Link
                    href={`/category/${cat.id}`}
                    className={cn(
                      "flex items-center gap-1 text-[11px] xl:text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-300 whitespace-nowrap",
                      isSelected
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-100"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900",
                    )}
                  >
                    {cat.label}
                  </Link>

                  {isRopa && (
                    <div className={cn(
                      "absolute top-full left-0 pt-2 transition-all duration-300 z-50",
                      isClothingMenuOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"
                    )}>
                      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 w-48 overflow-hidden flex flex-col">
                        <div className="px-4 py-1.5 mb-1 border-b border-slate-50">
                          <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest">Género</p>
                        </div>
                        {[
                          { id: "men", label: "Hombre" },
                          { id: "women", label: "Mujer" },
                          { id: "kid_boy", label: "Niño" },
                          { id: "kid_girl", label: "Niña" },
                          { id: "unisex", label: "Unisex" }
                        ].map((g) => (
                          <Link
                            key={g.id}
                            href={`/category/ropa?gender=${g.id}`}
                            className="px-4 py-2 hover:bg-blue-50 text-[11px] font-bold text-slate-600 hover:text-blue-700 transition-colors flex items-center justify-between group/item"
                            onClick={() => setIsClothingMenuOpen(false)}
                          >
                            {g.label}
                            <Sparkles className="w-2.5 h-3 opacity-0 group-hover/item:opacity-100 transition-opacity" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {isOffersEnabled && (
              <Link
                href="/category/ofertas"
                className={cn(
                  "text-[11px] xl:text-xs font-black uppercase tracking-widest flex items-center gap-1.5 px-4 py-2 rounded-xl transition-all duration-300",
                  categoryId === "ofertas"
                    ? "bg-red-600 text-white shadow-lg shadow-red-100"
                    : "text-red-500 hover:bg-red-50 hover:text-red-600",
                )}
              >
                <span className="animate-pulse">🔥</span> Ofertas
              </Link>
            )}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-2 xl:gap-4 shrink-0">
            
            {/* Real-time Search Bar */}
            <div className="hidden md:flex relative group">
              <div className="relative flex items-center">
                <Search className={cn(
                  "absolute left-3 w-3.5 h-3.5 transition-colors duration-300",
                  showResults ? "text-blue-600" : "text-slate-400"
                )} />
                <input
                  ref={inputRef}
                  value={searchValue}
                  onChange={(e) => {
                    setSearchValue(e.target.value);
                    setShowResults(true);
                  }}
                  onFocus={() => setShowResults(true)}
                  onBlur={() => setTimeout(() => setShowResults(false), 200)}
                  onKeyDown={handleSearch}
                  className="pl-9 pr-8 py-2.5 bg-slate-100/50 hover:bg-slate-100 dark:bg-slate-800 border-2 border-transparent rounded-2xl text-[11px] font-bold focus:bg-white focus:border-blue-600/20 focus:ring-8 focus:ring-blue-600/5 w-32 lg:w-48 xl:w-64 outline-none transition-all duration-300 placeholder:text-slate-400"
                  placeholder="Buscar..."
                />
                {searchValue && (
                  <button 
                    onClick={clearSearch}
                    className="absolute right-2.5 p-1 hover:bg-slate-200 rounded-full text-slate-400 transition-colors"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                )}
              </div>

              {/* Instant Search Results Dropdown */}
              {showResults && searchValue.length >= 2 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="p-3 border-b border-slate-50 flex items-center justify-between">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Sugerencias</span>
                    {isSearching && <Loader2 className="w-2.5 h-2.5 animate-spin text-blue-600" />}
                  </div>
                  
                  <div className="max-h-[300px] overflow-y-auto">
                    {searchResults?.products && searchResults.products.length > 0 ? (
                      searchResults.products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => {
                            router.push(`/category/${product.category}?query=${product.title}`);
                            setShowResults(false);
                          }}
                          className="w-full p-2.5 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50 last:border-0 text-left group/res"
                        >
                          <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                            <img src={product.images[0]} alt="" className="w-full h-full object-cover group-hover/res:scale-110 transition-transform duration-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-black text-slate-900 truncate uppercase">{product.title}</p>
                            <p className="text-[9px] font-bold text-blue-600">{formatCurrency(product.price)}</p>
                          </div>
                        </button>
                      ))
                    ) : !isSearching ? (
                      <div className="p-6 text-center">
                        <p className="text-[10px] font-bold text-slate-400 italic">Sin resultados</p>
                      </div>
                    ) : null}
                  </div>

                  {searchResults?.products && searchResults.products.length > 0 && (
                    <button 
                      onClick={() => executeSearch(searchValue)}
                      className="w-full p-3 bg-slate-50 hover:bg-blue-600 hover:text-white text-[9px] font-black uppercase tracking-widest text-slate-500 transition-all"
                    >
                      Ver todos
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Cart & Auth Actions */}
            <div className="flex items-center gap-1.5 xl:gap-2">
              <Button
                onClick={() => setCartOpen(true)}
                variant="ghost"
                className="relative h-10 px-3 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all group"
              >
                <ShoppingCart className="w-4 h-4 text-slate-600 group-hover:text-blue-600 transition-colors" />
                {isMounted && totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[9px] font-black text-white ring-2 ring-white">
                    {totalItems}
                  </span>
                )}
                <div className="hidden xl:flex flex-col items-start ml-2 leading-none border-l border-slate-100 pl-2">
                  <span className="text-[7px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Total</span>
                  <span className="text-[10px] font-black text-slate-900">
                    {isMounted ? formatCurrency(totalPrice) : formatCurrency(0)}
                  </span>
                </div>
              </Button>

              <div className="h-6 w-px bg-slate-100 mx-0.5 hidden sm:block" />

              {authStatus === "authenticated" ? (
                <div className="flex items-center gap-1.5">
                  {isAdmin() && (
                    <Link href="/admin">
                      <Button
                        size="sm"
                        className="hidden lg:flex h-10 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest text-[9px] rounded-2xl shadow-lg transition-all px-3"
                      >
                        <Shield className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
                        Admin
                      </Button>
                    </Link>
                  )}
                  <Button
                    onClick={logout}
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 rounded-2xl text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <Link href="/auth/login">
                  <Button
                    variant="outline"
                    className="h-10 px-4 rounded-2xl border-slate-200 font-black uppercase tracking-widest text-[9px] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all"
                  >
                    <LogIn className="w-3.5 h-3.5 mr-1.5" />
                    Entrar
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
