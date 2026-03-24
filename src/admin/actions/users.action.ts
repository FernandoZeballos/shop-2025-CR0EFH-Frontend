"use server";

import { mirianApi } from "@/api/mirian-api";
import { revalidatePath } from "next/cache";
import axios from "axios";

interface CreateUserParams {
  email: string;
  fullName: string;
  password?: string;
  roles?: string[];
}

export const toggleUserStatusAction = async (
  id: string,
  token: string | null,
) => {
  try {
    const { data } = await mirianApi.patch(
      `/auth/users/${id}/toggle-status`,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    revalidatePath("/admin/users");
    return { ok: true, data };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error(
        "toggleUserStatusAction error:",
        error.response?.data || error.message,
      );
    }
    return { ok: false, message: "Error al cambiar estado del usuario" };
  }
};

export const deleteUserAction = async (id: string, token: string | null) => {
  try {
    const { data } = await mirianApi.delete(`/auth/users/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    revalidatePath("/admin/users");
    return { ok: true, data };
  } catch (error: unknown) {
    if (axios.isAxiosError(error)) {
      console.error(
        "deleteUserAction error:",
        error.response?.data || error.message,
      );
    }
    return { ok: false, message: "Error al eliminar el usuario" };
  }
};

export const createUserAction = async (
  userData: CreateUserParams,
  token: string | null,
) => {
  try {
    const { data } = await mirianApi.post("/auth/users/admin", userData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    revalidatePath("/admin/users");
    return { ok: true, data };
  } catch (error: unknown) {
    let message = "Error al crear el usuario";

    if (axios.isAxiosError(error) && error.response?.data) {
      const apiMessage = error.response.data.message;
      message = Array.isArray(apiMessage)
        ? apiMessage.join(", ")
        : apiMessage || message;
    }

    return { ok: false, message };
  }
};
