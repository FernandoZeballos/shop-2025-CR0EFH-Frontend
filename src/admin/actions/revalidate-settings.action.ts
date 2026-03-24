"use server";

import { revalidatePath } from "next/cache";

export const revalidateSettingsAction = async () => {
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings", "page");
  revalidatePath("/admin/dashboard", "page");
};
