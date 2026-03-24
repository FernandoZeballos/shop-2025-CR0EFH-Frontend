import { mirianApi } from "@/api/mirian-api";

export interface DashboardStatsResponse {
  stats: {
    products: number;
    users: number;
    sales: number;
    lastMonthSales: number;
    orders: number;
    realProfit: number;
  };
  quickStats: {
    pendingOrders: number;
    outOfStock: number;
    lowStock: number;
  };
  recentOrders: Array<{
    id: string;
    status: string;
    total: number;
    createdAt: string;
  }>;
  categoriesBreakdown: Array<{
    name: string;
    products: number;
  }>;
  topProducts: Array<{
    name: string;
    sales: number;
  }>;
  monthlySales: Array<{
    month: string;
    total: number;
  }>;
}

export const getDashboardStatsAction =
  async (): Promise<DashboardStatsResponse> => {
    try {
      const { data } = await mirianApi.get<DashboardStatsResponse>(
        "/admin-stats/dashboard",
      );
      return data;
    } catch {
      throw new Error("No se pudieron cargar las estadisticas");
    }
  };
