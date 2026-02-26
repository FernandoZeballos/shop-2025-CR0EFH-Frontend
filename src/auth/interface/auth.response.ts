import type { User } from "@/interfaces/user.interface";

// Login, Register, checkStatus
export interface AuthResponse {
  user: User;
  token: string;
}
