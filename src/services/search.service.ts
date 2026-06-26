import { apiClient } from './apiClient';
import type { StockQuote } from '@/types/stock';

export async function searchStocks(query?: string): Promise<StockQuote[]> {
  const params = query ? { q: query } : {};
  const response = await apiClient.get<{ stocks: StockQuote[] }>('/api/stocks', { params });
  return response.data.stocks;
}
