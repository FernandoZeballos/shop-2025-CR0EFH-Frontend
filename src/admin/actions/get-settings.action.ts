'use server';

import { mirianApi } from '@/api/mirian-api';

interface SettingsData {
  storeName?: string;
  storeDescription?: string;
  storePhone?: string;
  storeAddress?: string;
  homeProductsLimit?: string;
  [key: string]: string | undefined;
}

export const getSettingsAction = async (): Promise<SettingsData | null> => {
  try {
    const { data } = await mirianApi.get<SettingsData>('/settings');
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
