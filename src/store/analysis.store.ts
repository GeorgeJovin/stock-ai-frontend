import { create } from 'zustand';
import type { Analysis } from '@/types/analysis';

interface AnalysisState {
  analysisCache: Map<string, Analysis>;
  setCachedAnalysis: (ticker: string, analysis: Analysis) => void;
  getCachedAnalysis: (ticker: string) => Analysis | undefined;
  clearAnalysisCache: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  analysisCache: new Map(),
  setCachedAnalysis: (ticker, analysis) => {
    const cache = new Map(get().analysisCache);
    cache.set(ticker, analysis);
    set({ analysisCache: cache });
  },
  getCachedAnalysis: (ticker) => {
    return get().analysisCache.get(ticker);
  },
  clearAnalysisCache: () => {
    set({ analysisCache: new Map() });
  },
}));
