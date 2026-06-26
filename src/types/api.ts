export interface SSEEvent {
  event: string;
  data: string;
}

export interface ApiErrorResponse {
  message: string;
  status: number;
}

export interface StocksResponse {
  stocks: import('./stock').StockQuote[];
}

export interface StockDetailResponse {
  stock: import('./stock').StockDetail;
}
