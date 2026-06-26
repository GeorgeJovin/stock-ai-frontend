import { API_BASE_URL } from '@/config/api';

export function getAnalysisStreamUrl(ticker: string): string {
  return `${API_BASE_URL}/api/stocks/${ticker}/analysis`;
}
