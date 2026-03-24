"use server";

import { mirianApi } from "@/api/mirian-api";

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "success" | "warning" | "alert" | "info";
  read: boolean;
}

export const getNotificationsAction = async (): Promise<Notification[]> => {
  try {
    const { data } = await mirianApi.get<Notification[]>(
      "/admin-stats/notifications",
    );
    return data;
  } catch {
    return [];
  }
};
