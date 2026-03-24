import axios from "axios";
import { useAuthStore } from "@/auth/store/auth.store";
import { toast } from "sonner";

export const mirianApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + "/api",
  adapter: "fetch",
});

// Interceptores
mirianApi.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

mirianApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Si estamos en el cliente, cerramos sesión y guardamos la ruta actual
      if (typeof window !== "undefined") {
        const { logout } = useAuthStore.getState();
        
        // Evitar múltiples toasts si hay varias peticiones fallando al mismo tiempo
        const lastToast = localStorage.getItem("lastAuthToast");
        const now = Date.now();
        if (!lastToast || now - Number(lastToast) > 5000) {
          toast.error("Sesión expirada", {
            description: "Por favor, vuelve a iniciar sesión para continuar.",
          });
          localStorage.setItem("lastAuthToast", now.toString());
        }

        // Guardar la ruta actual para volver después de loguearse
        const currentPath = window.location.pathname;
        if (!currentPath.includes("/auth/")) {
          localStorage.setItem("returnPath", currentPath);
        }
        
        logout();
      }
    }
    return Promise.reject(error);
  },
);
