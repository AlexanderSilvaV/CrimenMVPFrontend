/**
 * Hook para manejar zonas críticas (clusters)
 */
import { useState, useEffect, useCallback } from 'react';
import { getZonasCriticas } from '../services/api';
import toast from 'react-hot-toast';

export const useZonasCriticas = (autoRefresh = true, refreshInterval = 60000) => {
  const [zonas, setZonas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Fetch zonas críticas
  const fetchZonas = useCallback(async (showNotification = false) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getZonasCriticas();
      setZonas(Array.isArray(data) ? data : []);
      setLastUpdate(new Date());

      if (showNotification) {
        toast.success('Zonas críticas actualizadas');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching zonas críticas:', err);

      if (showNotification) {
        toast.error('Error al actualizar zonas críticas');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-refresh
  useEffect(() => {
    fetchZonas();

    if (autoRefresh) {
      const interval = setInterval(() => fetchZonas(true), refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchZonas]);

  return {
    zonas,
    loading,
    error,
    lastUpdate,
    fetchZonas,
  };
};
