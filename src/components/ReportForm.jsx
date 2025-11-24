/**
 * Formulario para crear reportes ciudadanos
 */
import { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { useReports } from '../hooks/useReports';
import toast from 'react-hot-toast';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const CATEGORIAS = [
  'Robo con violencia o intimidación',
  'Robo por sorpresa',
  'Robo de vehículo',
  'Hurtos',
  'Robo en lugar habitado',
  'Robo con fuerza en lugar no habitado',
  'Robo de accesorios de vehículos',
  'Robo desde el interior de vehículos',
  'Robo de objetos de la vía pública',
  'Robo frustrado',
  'Desórdenes / Riñas',
  'Consumo de alcohol en la vía pública',
  'Comercio ambulante no autorizado',
  'Lesiones leves',
  'Otro',
];

// Componente para manejar clics en el mapa
function LocationMarker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>
        <div className="text-sm">
          <strong>Ubicación seleccionada</strong>
          <br />
          Lat: {position.lat.toFixed(4)}
          <br />
          Lng: {position.lng.toFixed(4)}
        </div>
      </Popup>
    </Marker>
  );
}

export default function ReportForm({ onSuccess }) {
  const { addReport } = useReports();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    tipo_aviso: '',
    descripcion: '',
    latitud: -33.0245,
    longitud: -71.5520,
  });

  const [errors, setErrors] = useState({});
  const [mapPosition, setMapPosition] = useState({ lat: -33.0245, lng: -71.5520 });

  // Función para actualizar la posición desde el mapa
  const updatePositionFromMap = (latlng) => {
    setMapPosition(latlng);
    setFormData((prev) => ({
      ...prev,
      latitud: latlng.lat,
      longitud: latlng.lng,
    }));
  };

  // Validación del formulario
  const validate = () => {
    const newErrors = {};

    if (!formData.tipo_aviso) {
      newErrors.tipo_aviso = 'La categoría es requerida';
    }

    if (!formData.descripcion || formData.descripcion.length < 10) {
      newErrors.descripcion = 'La descripción debe tener al menos 10 caracteres';
    }

    if (formData.descripcion && formData.descripcion.length > 1000) {
      newErrors.descripcion = 'La descripción no puede exceder 1000 caracteres';
    }

    if (!formData.latitud || formData.latitud < -90 || formData.latitud > 90) {
      newErrors.latitud = 'Latitud inválida (debe estar entre -90 y 90)';
    }

    if (!formData.longitud || formData.longitud < -180 || formData.longitud > 180) {
      newErrors.longitud = 'Longitud inválida (debe estar entre -180 y 180)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Por favor corrige los errores del formulario');
      return;
    }

    setLoading(true);

    try {
      const result = await addReport(formData);

      if (result.success) {
        // Reset form
        setFormData({
          tipo_aviso: '',
          descripcion: '',
          latitud: -33.0245,
          longitud: -71.5520,
        });
        setMapPosition({ lat: -33.0245, lng: -71.5520 });
        setErrors({});

        if (onSuccess) {
          onSuccess(result.data);
        }
      }
    } catch (error) {
      console.error('Error submitting report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = {
      ...formData,
      [name]: name === 'latitud' || name === 'longitud' ? parseFloat(value) : value,
    };
    setFormData(newFormData);

    // Actualizar posición del mapa si se cambian las coordenadas manualmente
    if (name === 'latitud' || name === 'longitud') {
      setMapPosition({
        lat: name === 'latitud' ? parseFloat(value) : formData.latitud,
        lng: name === 'longitud' ? parseFloat(value) : formData.longitud,
      });
    }

    // Limpiar error del campo
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Reportar Incidente</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Categoría */}
        <div>
          <label htmlFor="tipo_aviso" className="block text-sm font-medium text-gray-700 mb-1">
            Categoría *
          </label>
          <select
            id="tipo_aviso"
            name="tipo_aviso"
            value={formData.tipo_aviso}
            onChange={handleChange}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.tipo_aviso ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Selecciona una categoría</option>
            {CATEGORIAS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.tipo_aviso && (
            <p className="text-red-500 text-sm mt-1">{errors.tipo_aviso}</p>
          )}
        </div>

        {/* Descripción */}
        <div>
          <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">
            Descripción *
          </label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows={4}
            placeholder="Describe lo que sucedió..."
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.descripcion ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          <div className="flex justify-between items-center mt-1">
            {errors.descripcion ? (
              <p className="text-red-500 text-sm">{errors.descripcion}</p>
            ) : (
              <p className="text-gray-500 text-sm">Mínimo 10 caracteres</p>
            )}
            <p className="text-gray-400 text-sm">{formData.descripcion.length}/1000</p>
          </div>
        </div>

        {/* Mapa para seleccionar ubicación */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ubicación del Incidente *
            <span className="text-gray-500 font-normal ml-2">(Haz clic en el mapa para seleccionar)</span>
          </label>
          <div className="h-[400px] rounded-lg overflow-hidden border-2 border-gray-300">
            <MapContainer
              center={[mapPosition.lat, mapPosition.lng]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              />
              <LocationMarker position={mapPosition} setPosition={updatePositionFromMap} />
            </MapContainer>
          </div>
          <p className="text-gray-500 text-sm mt-1">
            Haz clic en el mapa para marcar la ubicación exacta del incidente
          </p>
        </div>

        {/* Coordenadas */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="latitud" className="block text-sm font-medium text-gray-700 mb-1">
              Latitud *
            </label>
            <input
              type="number"
              id="latitud"
              name="latitud"
              value={formData.latitud}
              onChange={handleChange}
              step="0.0001"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.latitud ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.latitud && <p className="text-red-500 text-sm mt-1">{errors.latitud}</p>}
          </div>

          <div>
            <label htmlFor="longitud" className="block text-sm font-medium text-gray-700 mb-1">
              Longitud *
            </label>
            <input
              type="number"
              id="longitud"
              name="longitud"
              value={formData.longitud}
              onChange={handleChange}
              step="0.0001"
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.longitud ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.longitud && <p className="text-red-500 text-sm mt-1">{errors.longitud}</p>}
          </div>
        </div>

        {/* Botón Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded-md text-white font-medium transition-colors ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
          }`}
        >
          {loading ? 'Enviando...' : 'Enviar Reporte'}
        </button>
      </form>
    </div>
  );
}
