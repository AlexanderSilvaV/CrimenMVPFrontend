/**
 * Servicio API centralizado para comunicarse con el backend .NET
 * NUNCA se comunica directamente con Python
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5029';
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 30000;

// Crear instancia de axios
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para logging (desarrollo)
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[API Response Error]', error.response?.status, error.message);
    return Promise.reject(error);
  }
);

// ============ ENDPOINTS PÚBLICOS ============

/**
 * Crear un nuevo reporte
 * POST /api/reportes
 */
export const createReport = async (reportData) => {
  try {
    const response = await apiClient.post('/api/reportes', reportData);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Obtener todos los reportes
 * GET /api/reportes
 */
export const getAllReports = async () => {
  try {
    const response = await apiClient.get('/api/reportes');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Obtener un reporte por ID
 * GET /api/reportes/:id
 */
export const getReportById = async (id) => {
  try {
    const response = await apiClient.get(`/api/reportes/${id}`);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Eliminar un reporte
 * DELETE /api/reportes/:id
 */
export const deleteReport = async (id) => {
  try {
    const response = await apiClient.delete(`/api/reportes/${id}`);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Obtener datos geográficos (solo lat/lon)
 * GET /api/reportes/geodata
 */
export const getGeoData = async () => {
  try {
    const response = await apiClient.get('/api/reportes/geodata');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Obtener zonas críticas (clusters procesados por Python via .NET)
 * GET /api/zonas-criticas
 */
export const getZonasCriticas = async () => {
  try {
    const response = await apiClient.get('/api/zonas-criticas');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Obtener indicadores y KPIs
 * GET /api/indicadores
 */
export const getIndicadores = async () => {
  try {
    const response = await apiClient.get('/api/indicadores');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// ============ ENDPOINT INTERNO (solo para administradores) ============

/**
 * Recalcular clusters (trigger para que .NET llame a Python)
 * POST /internal/ia/recalcular-clusters
 */
export const recalcularClusters = async () => {
  try {
    const response = await apiClient.post('/internal/ia/recalcular-clusters');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

/**
 * Health check
 * GET /api/health
 */
export const healthCheck = async () => {
  try {
    const response = await apiClient.get('/api/health');
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};

// ============ UTILIDADES ============

/**
 * Manejo de errores de API
 */
function handleApiError(error) {
  if (error.response) {
    // Error con respuesta del servidor
    return {
      message: error.response.data?.message || 'Error del servidor',
      status: error.response.status,
      data: error.response.data,
    };
  } else if (error.request) {
    // Error de red (no hay respuesta)
    return {
      message: 'No se pudo conectar con el servidor. Verifica que la API esté corriendo.',
      status: 0,
    };
  } else {
    // Otro tipo de error
    return {
      message: error.message || 'Error desconocido',
      status: -1,
    };
  }
}

export default apiClient;
