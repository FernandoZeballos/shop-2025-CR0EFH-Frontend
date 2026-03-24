"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  Home,
  Users,
  Settings,
  ShoppingCart,
  Bell,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Package,
  Shirt,
  Sparkles,
  Gift,
  Printer,
  FileBarChart,
  Tag,
  ScanLine,
} from "lucide-react";
import { CustomLogo } from "@/components/custom/CustomLogo";
import { useAuthStore } from "@/auth/store/auth.store";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const PRODUCT_CATEGORIES = [
  { id: "all", label: "Todos", icon: Package, href: "/admin/products" },
  {
    id: "ropa",
    label: "Ropa / Indumentaria",
    icon: Shirt,
    href: "/admin/products?category=ropa",
  },
  {
    id: "cosmetica",
    label: "Cosmética",
    icon: Sparkles,
    href: "/admin/products?category=cosmetica",
  },
  {
    id: "regalos",
    label: "Regalos Personalizados",
    icon: Gift,
    href: "/admin/products?category=regalos",
  },
  {
    id: "impresiones",
    label: "Impresiones y Librería",
    icon: Printer,
    href: "/admin/products?category=impresiones",
  },
];

const MAIN_MENU_ITEMS = [
  { 
    id: "users",
    icon: Users, 
    label: "Usuarios", 
    href: "/admin/users",
    subItems: [
      { id: "all", label: "Todos", href: "/admin/users" },
      { id: "admin", label: "Administradores", href: "/admin/users?role=admin" },
      { id: "client", label: "Clientes", href: "/admin/users?role=user" },
    ]
  },
  { 
    id: "orders",
    icon: ShoppingCart, 
    label: "Órdenes", 
    href: "/admin/orders",
    subItems: [
      { id: "pendiente", label: "Pendientes", href: "/admin/orders?status=pendiente" },
      { id: "completado", label: "Completadas", href: "/admin/orders?status=completado" },
      { id: "cancelado", label: "Canceladas", href: "/admin/orders?status=cancelado" },
    ]
  },
  { 
    id: "scanner",
    icon: ScanLine, 
    label: "Escáner IA", 
    href: "/admin/inventory/scanner",
    subItems: [
      { id: "ai", label: "IA Potenciada", href: "/admin/inventory/scanner?mode=ai" },
      { id: "classic", label: "Modo Clásico", href: "/admin/inventory/scanner?mode=classic" },
    ]
  },
  { 
    id: "offers",
    icon: Tag, 
    label: "Ofertas", 
    href: "/admin/ofertas",
    subItems: [
      { id: "all", label: "Todas las Ofertas", href: "/admin/ofertas" },
      { id: "active", label: "Activas", href: "/admin/ofertas?status=active" },
      { id: "expired", label: "Vencidas", href: "/admin/ofertas?status=expired" },
    ]
  },
  { icon: FileBarChart, label: "Análisis", href: "/admin/analytics" },
  { icon: Bell, label: "Notificaciones", href: "/admin/notifications" },
  { icon: Settings, label: "Configuración", href: "/admin/settings" },
  { icon: HelpCircle, label: "Ayuda", href: "/admin/help" },
];

export const AdminSidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  onToggle,
}) => {
  const pathname = usePathname() || "";
  const searchParams = useSearchParams();
  const currentCategory = searchParams?.get("category") || null;
  const currentRole = searchParams?.get("role") || null;
  const currentStatus = searchParams?.get("status") || null;
  const currentMode = searchParams?.get("mode") || null;
  const currentOfferStatus = searchParams?.get("status") || null;
  
  const { user } = useAuthStore();
  const [productsOpen, setProductsOpen] = useState(
    pathname.includes("/admin/products"),
  );
  const [usersOpen, setUsersOpen] = useState(
    pathname.includes("/admin/users"),
  );
  const [ordersOpen, setOrdersOpen] = useState(
    pathname.includes("/admin/orders"),
  );
  const [scannerOpen, setScannerOpen] = useState(
    pathname.includes("/admin/inventory/scanner"),
  );
  const [offersOpen, setOffersOpen] = useState(
    pathname.includes("/admin/ofertas"),
  );

  const isActiveRoute = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return (
      pathname.startsWith(href.split("?")[0]) && pathname === href.split("?")[0]
    );
  };

  const isProductsSectionActive = pathname.includes("/admin/products");

  const isCategoryActive = (categoryHref: string) => {
    const url = new URL(categoryHref, "http://localhost");
    const categoryParam = url.searchParams.get("category");

    if (!categoryParam) {
      return pathname === "/admin/products" && !currentCategory;
    }

    return currentCategory === categoryParam;
  };

  const isSubItemActive = (subHref: string, itemId: string) => {
    const url = new URL(subHref, "http://localhost");
    const roleParam = url.searchParams.get("role");
    const statusParam = url.searchParams.get("status");
    const modeParam = url.searchParams.get("mode");

    if (itemId === "users") {
      if (!roleParam) return pathname === "/admin/users" && !currentRole;
      return currentRole === roleParam;
    }

    if (itemId === "orders") {
      if (!statusParam) return pathname === "/admin/orders" && !currentStatus;
      return currentStatus === statusParam;
    }

    if (itemId === "scanner") {
      if (!modeParam) return pathname === "/admin/inventory/scanner" && !currentMode;
      return currentMode === modeParam;
    }

    if (itemId === "offers") {
      const offerStatusParam = url.searchParams.get("status");
      if (!offerStatusParam) return pathname === "/admin/ofertas" && !currentOfferStatus;
      return currentOfferStatus === offerStatusParam;
    }

    return pathname === subHref;
  };

  return (
    <div
      className={cn(
        "bg-white border-r border-gray-200 transition-all duration-300 ease-in-out flex flex-col",
        isCollapsed ? "w-18" : "w-64",
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between h-18">
        {!isCollapsed && <CustomLogo />}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {/* Dashboard */}
          <li>
            <Link
              href="/admin"
              className={cn(
                "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                isActiveRoute("/admin")
                  ? "bg-rose-50 text-rose-600 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <Home size={20} className="shrink-0" />
              {!isCollapsed && <span className="font-medium">Dashboard</span>}
            </Link>
          </li>

          {/* Products with Dropdown */}
          <li>
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
                isProductsSectionActive
                  ? "bg-rose-50 text-rose-600 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
              )}
            >
              <div className="flex items-center space-x-3">
                <Package size={20} className="shrink-0" />
                {!isCollapsed && <span className="font-medium">Productos</span>}
              </div>
              {!isCollapsed && (
                <ChevronDown
                  size={16}
                  className={cn(
                    "transition-transform duration-200",
                    productsOpen && "rotate-180",
                  )}
                />
              )}
            </button>

            {/* Category Sub-menu */}
            {productsOpen && !isCollapsed && (
              <ul className="mt-1 ml-4 pl-4 border-l-2 border-gray-200 space-y-0.5">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const CatIcon = cat.icon;
                  return (
                    <li key={cat.id}>
                      <Link
                        href={cat.href}
                        className={cn(
                          "flex items-center space-x-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                          isCategoryActive(cat.href)
                            ? "bg-rose-50 text-rose-600 font-medium"
                            : "text-gray-500 hover:bg-gray-50 hover:text-gray-800",
                        )}
                      >
                        <CatIcon size={16} className="shrink-0" />
                        <span>{cat.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>

          {/* Separator */}
          <li className="py-2">
            <div className="border-t border-gray-200" />
          </li>

          {/* Rest of menu */}
          {MAIN_MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isItemActive = isActiveRoute(item.href) || (hasSubItems && pathname.startsWith(item.href));
            
            // Generate a simple toggle state mechanism inline or we can just use the state
            // Let's use individual state for these
            const isOpen = 
              item.id === "users" ? usersOpen : 
              item.id === "orders" ? ordersOpen : 
              item.id === "scanner" ? scannerOpen :
              item.id === "offers" ? offersOpen : false;

            const toggleOpen = () => {
              if (item.id === "users") setUsersOpen(!usersOpen);
              if (item.id === "orders") setOrdersOpen(!ordersOpen);
              if (item.id === "scanner") setScannerOpen(!scannerOpen);
              if (item.id === "offers") setOffersOpen(!offersOpen);
            };

            return (
              <li key={item.href}>
                {hasSubItems ? (
                  <>
                    <button
                      onClick={toggleOpen}
                      className={cn(
                        "w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-200",
                        isItemActive
                          ? "bg-rose-50 text-rose-600 font-medium"
                          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon size={20} className="shrink-0" />
                        {!isCollapsed && <span className="font-medium">{item.label}</span>}
                      </div>
                      {!isCollapsed && (
                        <ChevronDown
                          size={16}
                          className={cn(
                            "transition-transform duration-200",
                            isOpen && "rotate-180",
                          )}
                        />
                      )}
                    </button>
                    {isOpen && !isCollapsed && (
                      <ul className="mt-1 ml-4 pl-4 border-l-2 border-gray-200 space-y-0.5">
                        {item.subItems!.map((sub) => {
                          const isSubActive = isSubItemActive(sub.href, item.id!);

                          return (
                            <li key={sub.id}>
                              <Link
                                href={sub.href}
                                className={cn(
                                  "flex items-center space-x-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200",
                                  isSubActive
                                    ? "bg-rose-50 text-rose-600 font-medium"
                                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800",
                                )}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60 shrink-0" />
                                <span>{sub.label}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                      isActiveRoute(item.href)
                        ? "bg-rose-50 text-rose-600 font-medium"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    )}
                  >
                    <Icon size={20} className="shrink-0" />
                    {!isCollapsed && (
                      <span className="font-medium">{item.label}</span>
                    )}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-10 h-10 bg-linear-to-br from-rose-400 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user?.fullName?.substring(0, 2) || "AD"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user?.fullName || "Administrador"}
              </p>
              <p className="text-xs text-gray-500 truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
