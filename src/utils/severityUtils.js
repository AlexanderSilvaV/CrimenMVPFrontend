/**
 * Utilidades para clasificación de gravedad de delitos
 */

export const SEVERITY_LEVELS = {
  SAFE: {
    level: 0,
    label: 'Zona Segura',
    color: '#22c55e', // Verde
    bgColor: '#dcfce7',
    textColor: '#166534',
  },
  LOW: {
    level: 1,
    label: 'Delitos Menores',
    color: '#eab308', // Amarillo
    bgColor: '#fef9c3',
    textColor: '#854d0e',
  },
  MEDIUM: {
    level: 2,
    label: 'Delitos Graves',
    color: '#f97316', // Naranja
    bgColor: '#ffedd5',
    textColor: '#9a3412',
  },
  HIGH: {
    level: 3,
    label: 'Delitos Muy Graves',
    color: '#ef4444', // Rojo
    bgColor: '#fee2e2',
    textColor: '#991b1b',
  },
};

// Clasificación de delitos por gravedad
const SEVERITY_MAPPING = {
  // Zona Segura (Verde)
  'Consumo de alcohol en la vía pública': SEVERITY_LEVELS.SAFE,
  'Comercio ambulante no autorizado': SEVERITY_LEVELS.SAFE,
  'Desórdenes / Riñas': SEVERITY_LEVELS.SAFE,

  // Delitos Menores (Amarillo)
  'Hurtos': SEVERITY_LEVELS.LOW,
  'Robo frustrado': SEVERITY_LEVELS.LOW,
  'Robo de objetos de la vía pública': SEVERITY_LEVELS.LOW,

  // Delitos Graves (Naranja)
  'Robo por sorpresa': SEVERITY_LEVELS.MEDIUM,
  'Robo de accesorios de vehículos': SEVERITY_LEVELS.MEDIUM,
  'Robo desde el interior de vehículos': SEVERITY_LEVELS.MEDIUM,
  'Robo con fuerza en lugar no habitado': SEVERITY_LEVELS.MEDIUM,
  'Lesiones leves': SEVERITY_LEVELS.MEDIUM,

  // Delitos Muy Graves (Rojo)
  'Robo con violencia o intimidación': SEVERITY_LEVELS.HIGH,
  'Robo de vehículo': SEVERITY_LEVELS.HIGH,
  'Robo en lugar habitado': SEVERITY_LEVELS.HIGH,
};

/**
 * Obtiene el nivel de gravedad de un delito
 * @param {string} categoria - Categoría del delito
 * @returns {object} - Nivel de gravedad
 */
export const getSeverityLevel = (categoria) => {
  if (!categoria) return SEVERITY_LEVELS.SAFE;

  // Buscar en el mapping (case insensitive)
  const key = Object.keys(SEVERITY_MAPPING).find(
    k => k.toLowerCase() === categoria.toLowerCase()
  );

  return SEVERITY_MAPPING[key] || SEVERITY_LEVELS.LOW;
};

/**
 * Obtiene el color para un delito
 * @param {string} categoria - Categoría del delito
 * @returns {string} - Color hexadecimal
 */
export const getSeverityColor = (categoria) => {
  return getSeverityLevel(categoria).color;
};

/**
 * Obtiene el radio del círculo basado en la gravedad
 * @param {object} severityLevel - Nivel de gravedad
 * @returns {number} - Radio en metros
 */
export const getSeverityRadius = (severityLevel) => {
  const baseRadius = {
    0: 80,   // Verde - Zona segura
    1: 120,  // Amarillo - Delitos menores
    2: 160,  // Naranja - Delitos graves
    3: 200,  // Rojo - Delitos muy graves
  };

  return baseRadius[severityLevel.level] || 100;
};
