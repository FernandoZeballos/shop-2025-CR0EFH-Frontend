"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

interface ScanResponse {
  ok: boolean;
  data?: any;
  message?: string;
}

export const scanInvoiceImage = async (
  formData: FormData,
): Promise<ScanResponse> => {
  try {
    const file = formData.get("file");
    if (!file) return { ok: false, message: "No se subió ninguna imagen" };

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/inventory/scan-invoice`;
    
    // En Server Actions enviamos de nuevo el FormData directamente
    const res = await fetch(backendUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      const errorData = (await res.json()) as { message?: string };
      return { ok: false, message: errorData.message || "Error al escanear" };
    }

    const data = await res.json();
    return { ok: true, data };
  } catch (error: unknown) {
    return { ok: false, message: "Error de conexión con el servidor" };
  }
};

export const commitInvoiceToDatabase = async (
  payload: any,
): Promise<ScanResponse> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/inventory/commit-invoice`;

    const res = await fetch(backendUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = (await res.json()) as { message?: string };
      return { ok: false, message: errorData.message || "Error al guardar" };
    }

    const data = await res.json();
    revalidatePath("/admin/products");
    return { ok: true, data };
  } catch (error: unknown) {
    return { ok: false, message: "Fallo al confirmar y guardar el inventario" };
  }
};
