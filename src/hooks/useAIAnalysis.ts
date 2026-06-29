import { useState, useCallback, useRef, useEffect } from 'react';
import { parseSSEChunk } from '@/services/apiClient';
import { getAnalysisStreamUrl } from '@/services/analysis.service';
import { useAnalysisStore } from '@/store/analysis.store';
import type { Analysis, StreamingState } from '@/types/analysis';
import { logger } from '@/utils/helper';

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

    let buffer = '';

    xhr.open('GET', url);
    xhr.setRequestHeader('Accept', 'text/event-stream');

    xhr.onprogress = () => {
      const responseText = xhr.responseText;
      const newData = responseText.substring(buffer.length);
      if (!newData) return;

      buffer = responseText;

      let lastBoundaryIndex = responseText.lastIndexOf('\n\n');
      let boundaryLength = 2;

      const crlfIndex = responseText.lastIndexOf('\r\n\r\n');
      if (crlfIndex > lastBoundaryIndex) {
        lastBoundaryIndex = crlfIndex;
        boundaryLength = 4;
      }

      if (
        lastBoundaryIndex === -1 ||
        lastBoundaryIndex + boundaryLength <= processedLengthRef.current
      ) {
        return;
      }

      const completeText = responseText.substring(
        processedLengthRef.current,
        lastBoundaryIndex + boundaryLength,
      );
      processedLengthRef.current = lastBoundaryIndex + boundaryLength;

      const events = parseSSEChunk(completeText);

      for (const event of events) {
        switch (event.event) {
          case 'token': {
            try {
              const parsed = JSON.parse(event.data) as { content: string };
              setStreamedText((prev) => prev + parsed.content);
            } catch (err) {
              logger.warn('Failed to parse token content:', err);
            }
            break;
          }
          case 'complete': {
            try {
              const result = JSON.parse(event.data) as Analysis;
              setAnalysis(result);
              setStreamingState('complete');
              setCachedAnalysis(ticker, result);
            } catch (err) {
              logger.error('Failed to parse complete event data:', event.data, err);
              setError('Failed to parse analysis result');
              setStreamingState('error');
            }
            break;
          }
          case 'error': {
            try {
              const err = JSON.parse(event.data) as { message: string };
              setError(err.message);
            } catch (err) {
              logger.error('Failed to parse error event data:', event.data, err);
              setError('Analysis failed');
            }
            setStreamingState('error');
            break;
          }
        }
      }
    };

    xhr.onload = () => {
      const responseText = xhr.responseText;
      const remainingText = responseText.substring(processedLengthRef.current);
      if (remainingText) {
        const events = parseSSEChunk(remainingText);
        for (const event of events) {
          if (event.event === 'complete') {
            try {
              const result = JSON.parse(event.data) as Analysis;
              setAnalysis(result);
              setStreamingState('complete');
              setCachedAnalysis(ticker, result);
            } catch (err) {
              logger.error('Failed to parse final analysis chunk in onload:', event.data, err);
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
  }, [ticker, setCachedAnalysis]);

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
