import { mirianApi } from '@/api/mirian-api';
import { revalidateSettingsAction } from './revalidate-settings.action';

interface SettingsData {
  storeName?: string;
  storeDescription?: string;
  storePhone?: string;
  storeAddress?: string;
  homeProductsLimit?: string;
}

export const updateSettingsAction = async (settingsData: SettingsData): Promise<SettingsData | null> => {
  try {
    const { data } = await mirianApi.patch<SettingsData>('/settings', settingsData);
    await revalidateSettingsAction().catch(console.error);
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
