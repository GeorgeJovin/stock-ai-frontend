export interface Analysis {
  id: string;
  ticker: string;
  bullCase: string;
  bearCase: string;
  verdict: string;
  createdAt: string;
  updatedAt: string;
  isCached: boolean;
}

export type StreamingState = 'idle' | 'streaming' | 'complete' | 'error';
