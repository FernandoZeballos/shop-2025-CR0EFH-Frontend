"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/auth/store/auth.store";
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading";

export const AdminGuard = ({ children }: { children: React.ReactNode }) => {
  const { authStatus, checkAuthStatus, isAdmin } = useAuthStore();
  const router = useRouter();
  const hasChecked = useRef(false);

  useEffect(() => {
    // Solo verificamos con el servidor si el estado es 'checking' 
    // o si es la primera vez que entramos al layout administrativo
    if (authStatus === "checking" || !hasChecked.current) {
      checkAuthStatus().finally(() => {
        hasChecked.current = true;
      });
    }
  }, [authStatus, checkAuthStatus]);

  useEffect(() => {
    if (authStatus === "not-authenticated") {
      router.replace("/auth/login");
    } else if (authStatus === "authenticated" && !isAdmin()) {
      router.replace("/");
    }
  }, [authStatus, isAdmin, router]);

  // Si ya estamos autenticados, mostramos el contenido inmediatamente
  // Esto hace que la navegación entre páginas hijas sea instantánea
  if (authStatus === "authenticated" && isAdmin()) {
    return <>{children}</>;
  }

  // Solo mostramos loading si realmente estamos en el proceso inicial
  return <CustomFullScreenLoading />;
};
