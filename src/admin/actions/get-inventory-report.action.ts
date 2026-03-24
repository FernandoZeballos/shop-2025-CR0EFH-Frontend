import { mirianApi } from "@/api/mirian-api";

export interface InventoryReport {
  kpis: {
    totalSkus: number;
    lowStockAlerts: number;
    outOfStock: number;
    returnRate: number;
  };
  urgentLowStock: {
    id: string;
    title: string;
    stock: number;
    threshold: number;
    status: "CRITICAL" | "WARNING" | "OUT_OF_STOCK";
  }[];
  topPerformer: {
    id: string;
    title: string;
    sales: number;
  } | null;
  slowMoving: {
    id: string;
    title: string;
    stock: number;
    sales: number;
  }[];
  returnReasons: {
    reason: string;
    percentage: number;
  }[];
}

export const getInventoryReportAction =
  async (): Promise<InventoryReport | null> => {
    try {
      const { data } = await mirianApi.get<InventoryReport>(
        "/admin-stats/inventory",
      );
      return data;
    } catch {
      return null;
    }
  };
