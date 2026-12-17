import { useCallback, useEffect, useState } from 'react';
import { fetchSystemHealth } from '../api/healthApi.js';

export const useHealthStatus = () => {
  const [health, setHealth] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadHealth = useCallback(async (signal) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchSystemHealth({ verbose: true, signal });
      setHealth(data);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      setError(err instanceof Error ? err.message : 'Unable to reach backend API');
      setHealth(null);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadHealth(controller.signal);
    return () => controller.abort();
  }, [loadHealth]);

  return {
    health,
    isLoading,
    error,
    refresh: () => loadHealth(),
  };
};
