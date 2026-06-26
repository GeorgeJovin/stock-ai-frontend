import { useQuery } from '@tanstack/react-query';
import { getStockDetail } from '@/services/stock.service';
import type { StockDetail } from '@/types/stock';

export function useStockDetails(ticker: string) {
  return useQuery<StockDetail>({
    queryKey: ['stocks', 'detail', ticker],
    queryFn: () => getStockDetail(ticker),
    refetchInterval: 30_000,
    staleTime: 15_000,
    retry: 2,
  });
}
