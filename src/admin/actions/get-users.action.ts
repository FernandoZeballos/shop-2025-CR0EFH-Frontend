import { mirianApi } from "@/api/mirian-api";
import type { User } from "@/interfaces/user.interface";

export const getUsersAction = async (): Promise<User[]> => {
  try {
    const { data } = await mirianApi.get<User[]>("/auth/users");
    return data;
  } catch {
    throw new Error("No se pudieron cargar los usuarios");
  }
};
