// SWR fetcher function
import { apiClient } from './client';

export const fetcher = async (url: string) => {
  const response = await apiClient.get(url);
  return response.data;
};

// Fetcher with params
export const fetcherWithParams = async (url: string, params?: any) => {
  const response = await apiClient.get(url, { params });
  return response.data;
};

