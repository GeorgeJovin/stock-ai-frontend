import { apiClient } from './apiClient';
import type { StockDetail } from '@/types/stock';

export async function getStockDetail(ticker: string): Promise<StockDetail> {
  const response = await apiClient.get<{ stock: StockDetail }>(`/api/stocks/${ticker}`);
  return response.data.stock;
}
