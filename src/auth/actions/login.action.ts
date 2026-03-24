import { mirianApi } from "@/api/mirian-api";
import type { AuthResponse } from "../interface/auth.response";

export const loginAction = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  const { data } = await mirianApi.post<AuthResponse>("/auth/login", {
    email,
    password,
  });

  return data;
};
