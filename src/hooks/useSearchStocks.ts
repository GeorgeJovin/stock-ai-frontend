import { useQuery } from '@tanstack/react-query';
import { searchStocks } from '@/services/search.service';
import type { StockQuote } from '@/types/stock';

export function useSearchStocks(query: string) {
  const queryResult = useQuery<StockQuote[]>({
    queryKey: ['stocks', 'search', query],
    queryFn: () => searchStocks(query || undefined),

    refetchInterval: 30_000,

    placeholderData: (previousData) => previousData,

    staleTime: 15_000,

    retry: 1,
  });

  return {
    ...queryResult,
    isDebouncing: false,
  };
}
