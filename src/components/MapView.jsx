import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';
import { useGeoData } from '../hooks/useGeoData';
import { useZonasCriticas } from '../hooks/useZonasCriticas';
import { getSeverityLevel, getSeverityRadius, SEVERITY_LEVELS } from '../utils/severityUtils';
import 'leaflet/dist/leaflet.css';

// Componente de Leyenda
function MapLegend() {
  return (
    <div className="absolute bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 z-[1000]">
      <h3 className="font-bold text-sm mb-3 text-gray-800">Nivel de Gravedad</h3>
      <div className="space-y-2">
        {Object.values(SEVERITY_LEVELS).map((level) => (
          <div key={level.level} className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full border-2"
              style={{
                backgroundColor: level.color,
                borderColor: level.color,
                opacity: 0.6,
              }}
            />
            <span className="text-xs text-gray-700">{level.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MapView() {
  const { geoData } = useGeoData(true);
  const { zonas } = useZonasCriticas(true);

  const center = [
    parseFloat(import.meta.env.VITE_MAP_CENTER_LAT),
    parseFloat(import.meta.env.VITE_MAP_CENTER_LON)
  ];

  return (
    <div className="relative">
      <div className="h-[600px] rounded-lg overflow-hidden shadow-md">
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />

          {/* Reportes individuales con círculos de colores */}
          {geoData.map((point, idx) => {
            const severity = getSeverityLevel(point.categoria || point.tipoAviso);
            const radius = getSeverityRadius(severity);

            return (
              <Circle
                key={idx}
                center={[point.latitud, point.longitud]}
                radius={radius}
                pathOptions={{
                  color: severity.color,
                  fillColor: severity.color,
                  fillOpacity: 0.4,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="min-w-[200px]">
                    <div
                      className="font-bold text-sm mb-2 px-2 py-1 rounded"
                      style={{
                        backgroundColor: severity.bgColor,
                        color: severity.textColor,
                      }}
                    >
                      {severity.label}
                    </div>
                    <div className="space-y-1 text-sm">
                      <p>
                        <strong>Categoría:</strong> {point.categoria || point.tipoAviso || 'Sin categoría'}
                      </p>
                      {point.descripcion && (
                        <p>
                          <strong>Descripción:</strong>{' '}
                          {point.descripcion.length > 100
                            ? point.descripcion.substring(0, 100) + '...'
                            : point.descripcion}
                        </p>
                      )}
                      {point.fechaReporte && (
                        <p className="text-xs text-gray-500">
                          {new Date(point.fechaReporte).toLocaleString('es-CL')}
                        </p>
                      )}
                    </div>
                  </div>
                </Popup>
              </Circle>
            );
          })}

          {/* Zonas críticas (clusters) */}
          {zonas.map((zona) => (
            <Circle
              key={`cluster-${zona.clusterId}`}
              center={[zona.centroideLatitud, zona.centroideLongitud]}
              radius={zona.numReportes * 50}
              pathOptions={{
                color:
                  zona.nivelPeligrosidad === 'Alto'
                    ? '#dc2626'
                    : zona.nivelPeligrosidad === 'Medio'
                    ? '#f97316'
                    : '#eab308',
                fillColor:
                  zona.nivelPeligrosidad === 'Alto'
                    ? '#dc2626'
                    : zona.nivelPeligrosidad === 'Medio'
                    ? '#f97316'
                    : '#eab308',
                fillOpacity: 0.2,
                weight: 3,
                dashArray: '5, 5',
              }}
            >
              <Popup>
                <div className="min-w-[200px]">
                  <strong className="text-base">Zona Crítica #{zona.clusterId}</strong>
                  <div className="mt-2 space-y-1 text-sm">
                    <p>
                      <strong>Reportes:</strong> {zona.numReportes}
                    </p>
                    <p>
                      <strong>Peligrosidad:</strong>{' '}
                      <span
                        className="px-2 py-1 rounded text-xs font-medium"
                        style={{
                          backgroundColor:
                            zona.nivelPeligrosidad === 'Alto'
                              ? '#fee2e2'
                              : zona.nivelPeligrosidad === 'Medio'
                              ? '#ffedd5'
                              : '#fef9c3',
                          color:
                            zona.nivelPeligrosidad === 'Alto'
                              ? '#991b1b'
                              : zona.nivelPeligrosidad === 'Medio'
                              ? '#9a3412'
                              : '#854d0e',
                        }}
                      >
                        {zona.nivelPeligrosidad}
                      </span>
                    </p>
                    <p>
                      <strong>Categoría:</strong> {zona.categoriaDominante}
                    </p>
                  </div>
                </div>
              </Popup>
            </Circle>
          ))}
        </MapContainer>
      </div>

      {/* Leyenda */}
      <MapLegend />
    </div>
  );
}
