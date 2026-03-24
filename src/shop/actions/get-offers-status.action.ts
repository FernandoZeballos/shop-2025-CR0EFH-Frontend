import { mirianApi } from "@/api/mirian-api";

interface OffersStatusResponse {
  isOffersEnabled: boolean;
}

export const getOffersStatusAction = async (): Promise<boolean> => {
  try {
    const { data } = await mirianApi.get<OffersStatusResponse>(
      "/offers/active-status",
    );
    return data.isOffersEnabled;
  } catch {
    return false;
  }
};
