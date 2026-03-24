import { mirianApi } from "@/api/mirian-api";
import type { AuthResponse } from "../interface/auth.response";

export const registerAction = async (
  email: string,
  password: string,
  fullName: string,
): Promise<AuthResponse> => {
  try {
    const { data } = await mirianApi.post<AuthResponse>("/auth/register", {
      email,
      password,
      fullName,
    });
    return data;
  } catch (error) {
    console.log(error);
    throw new Error("No se pudo crear el usuario");
  }
};
