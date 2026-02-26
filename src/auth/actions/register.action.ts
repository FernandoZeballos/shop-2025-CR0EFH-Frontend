import { tesloApi } from "@/api/teslo-api";
import type { AuthResponse } from "../interface/auth.response";

export const registerAction = async (
  email: string,
  password: string,
  fullName: string,
): Promise<AuthResponse> => {
  try {
    const { data } = await tesloApi.post<AuthResponse>("/auth/register", {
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
