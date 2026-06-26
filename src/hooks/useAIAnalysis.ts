import { useState, useCallback, useRef, useEffect } from 'react';
import { parseSSEChunk } from '@/services/apiClient';
import { getAnalysisStreamUrl } from '@/services/analysis.service';
import { useAnalysisStore } from '@/store/analysis.store';
import type { Analysis, StreamingState } from '@/types/analysis';

export function useAIAnalysis(ticker: string) {
  const [streamingState, setStreamingState] = useState<StreamingState>('idle');
  const [streamedText, setStreamedText] = useState('');
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const xhrRef = useRef<XMLHttpRequest | null>(null);
  const processedLengthRef = useRef(0);

  const { getCachedAnalysis, setCachedAnalysis } = useAnalysisStore();

  useEffect(() => {
    const cached = getCachedAnalysis(ticker);
    if (cached) {
      setAnalysis({
        ...cached,
        isCached: true,
      });
      setStreamingState('complete');
    }
  }, [ticker, getCachedAnalysis]);

  const startAnalysis = useCallback(() => {
    setStreamingState('streaming');
    setStreamedText('');
    setAnalysis(null);
    setError(null);
    processedLengthRef.current = 0;

    const url = getAnalysisStreamUrl(ticker);
    const xhr = new XMLHttpRequest();
    xhrRef.current = xhr;

    xhr.open('GET', url);
    xhr.setRequestHeader('Accept', 'text/event-stream');

    xhr.onprogress = () => {
      const newData = xhr.responseText.substring(processedLengthRef.current);
      processedLengthRef.current = xhr.responseText.length;

      if (!newData) return;

      const events = parseSSEChunk(newData);

      for (const event of events) {
        switch (event.event) {
          case 'token': {
            try {
              const parsed = JSON.parse(event.data) as { content: string };
              setStreamedText((prev) => prev + parsed.content);
            } catch (err) {
              console.warn('Failed to parse token content:', err);
            }
            break;
          }
          case 'complete': {
            try {
              const result = JSON.parse(event.data) as Analysis;
              setAnalysis(result);
              setStreamingState('complete');
              setCachedAnalysis(ticker, result);
            } catch {
              setError('Failed to parse analysis result');
              setStreamingState('error');
            }
            break;
          }
          case 'error': {
            try {
              const err = JSON.parse(event.data) as { message: string };
              setError(err.message);
            } catch {
              setError('Analysis failed');
            }
            setStreamingState('error');
            break;
          }
        }
      }
    };

    xhr.onload = () => {
      if (streamingState === 'streaming') {
        const events = parseSSEChunk(xhr.responseText);
        for (const event of events) {
          if (event.event === 'complete') {
            try {
              const result = JSON.parse(event.data) as Analysis;
              setAnalysis(result);
              setStreamingState('complete');
              setCachedAnalysis(ticker, result);
            } catch (err) {
              console.warn('Failed to parse final analysis chunk:', err);
            }
          }
        }
      }
    };

    xhr.onerror = () => {
      setError('Connection failed. Please check your network.');
      setStreamingState('error');
    };

    xhr.ontimeout = () => {
      setError('Request timed out. Please try again.');
      setStreamingState('error');
    };

    xhr.timeout = 60_000;
    xhr.send();
  }, [ticker, setCachedAnalysis, streamingState]);

  useEffect(() => {
    return () => {
      if (xhrRef.current) {
        xhrRef.current.abort();
      }
    };
  }, []);

  return {
    streamingState,
    streamedText,
    analysis,
    error,
    startAnalysis,
  };
}
