/**
 * Hook para manejar reportes
 */
import { useState, useEffect, useCallback } from 'react';
import { getAllReports, createReport, deleteReport } from '../services/api';
import toast from 'react-hot-toast';

export const useReports = (autoRefresh = false, refreshInterval = 30000) => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch reportes
  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllReports();
      setReports(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Crear reporte
  const addReport = async (reportData) => {
    try {
      const newReport = await createReport(reportData);
      setReports((prev) => [newReport, ...prev]);
      toast.success('Reporte creado exitosamente');
      return { success: true, data: newReport };
    } catch (err) {
      toast.error(err.message || 'Error al crear reporte');
      return { success: false, error: err };
    }
  };

  // Eliminar reporte
  const removeReport = async (id) => {
    try {
      await deleteReport(id);
      setReports((prev) => prev.filter((r) => r.id !== id));
      toast.success('Reporte eliminado');
      return { success: true };
    } catch (err) {
      toast.error(err.message || 'Error al eliminar reporte');
      return { success: false, error: err };
    }
  };

  // Auto-refresh
  useEffect(() => {
    fetchReports();

    if (autoRefresh) {
      const interval = setInterval(fetchReports, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [autoRefresh, refreshInterval, fetchReports]);

  return {
    reports,
    loading,
    error,
    fetchReports,
    addReport,
    removeReport,
  };
};
