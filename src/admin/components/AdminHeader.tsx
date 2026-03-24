"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, Settings } from "lucide-react";
import { useAuthStore } from "@/auth/store/auth.store";
import { NotificationBell } from "./NotificationBell";

export const AdminHeader: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { user } = useAuthStore();

  const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    const query = inputRef.current?.value;
    if (!query) {
      router.push("/admin/products");
      return;
    }
    router.push(`/admin/products?query=${query}`);
  };

  const userInitials = user?.fullName?.substring(0, 2)?.toUpperCase() || "AD";

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 h-18 sticky top-0 z-20">
      <div className="flex items-center justify-between">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative group">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors"
              size={18}
            />
            <input
              ref={inputRef}
              onKeyDown={handleSearch}
              type="text"
              placeholder="Buscar productos por nombre o talle..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm outline-none"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Real-time Notifications Bell */}
          <NotificationBell />

          <Link
            href="/admin/settings"
            className="p-2 text-gray-500 hover:bg-slate-100 rounded-full transition-colors"
            title="Configuración"
          >
            <Settings size={20} />
          </Link>

          <div className="h-8 w-[1px] bg-slate-200 mx-2" />

          <div className="flex items-center gap-3 pl-2">
            <div className="flex flex-col items-end hidden md:flex">
              <span className="text-xs font-black text-slate-900 leading-none">{user?.fullName}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Administrador</span>
            </div>
            <div className="w-9 h-9 bg-slate-900 rounded-full flex items-center justify-center text-white font-bold text-[10px] cursor-pointer hover:shadow-lg transition-all border-2 border-white ring-1 ring-slate-200">
              {userInitials}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
