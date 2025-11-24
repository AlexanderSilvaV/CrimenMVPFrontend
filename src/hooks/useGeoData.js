/**
 * Hook para manejar datos geográficos
 */
import { useState, useEffect, useCallback } from 'react';
import { getGeoData } from '../services/api';

export const useGeoData = (autoRefresh = false, refreshInterval = 30000) => {
  const [geoData, setGeoData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch geo data
  const fetchGeoData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getGeoData();
      setGeoData(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching geo data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-refresh
  useEffect(() => {
    fetchGeoData();

    if (autoRefresh) {
      const interval = setInterval(fetchGeoData, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchGeoData]);

  return {
    geoData,
    loading,
    error,
    fetchGeoData,
  };
};
