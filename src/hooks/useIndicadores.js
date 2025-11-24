/**
 * Hook para manejar indicadores y KPIs
 */
import { useState, useEffect, useCallback } from 'react';
import { getIndicadores } from '../services/api';

export const useIndicadores = (autoRefresh = true, refreshInterval = 30000) => {
  const [indicadores, setIndicadores] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch indicadores
  const fetchIndicadores = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getIndicadores();
      setIndicadores(data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching indicadores:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-refresh
  useEffect(() => {
    fetchIndicadores();

    if (autoRefresh) {
      const interval = setInterval(fetchIndicadores, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchIndicadores]);

  return {
    indicadores,
    loading,
    error,
    fetchIndicadores,
  };
};
