"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

interface Props {
  sectionId: string;
  triggerParam: string;
  triggerValue: string;
}

export const ScrollToSection = ({ sectionId, triggerParam, triggerValue }: Props) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const value = searchParams?.get(triggerParam);
    
    if (value === triggerValue) {
      const element = document.getElementById(sectionId);
      if (element) {
        // Un pequeño delay para asegurar que el contenido se haya renderizado
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          
          // Limpiar el parámetro de la URL para evitar scrolls infinitos en recargas
          const params = new URLSearchParams(searchParams?.toString());
          params.delete(triggerParam);
          const newUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
          router.replace(newUrl, { scroll: false });
        }, 100);
      }
    }
  }, [searchParams, triggerParam, triggerValue, sectionId, pathname, router]);

  return null;
};
