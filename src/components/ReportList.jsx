import { useState } from 'react';
import { useReports } from '../hooks/useReports';
import { format } from 'date-fns';
import { getSeverityLevel } from '../utils/severityUtils';

export default function ReportList() {
  const { reports, loading, removeReport } = useReports(true);
  const [filter, setFilter] = useState('');

  const filteredReports = reports.filter((r) =>
    r.tipo_aviso?.toLowerCase().includes(filter.toLowerCase()) ||
    r.descripcion?.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <div className="text-center py-8">Cargando...</div>;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-4">Reportes</h2>
      <input
        type="text"
        placeholder="Filtrar por categoría o descripción..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full px-3 py-2 border rounded-md mb-4"
      />
      <div className="space-y-3">
        {filteredReports.map((report) => {
          const severity = getSeverityLevel(report.tipoAviso || report.tipo_aviso);

          return (
            <div
              key={report.id}
              className="border-l-4 border rounded-lg p-4 hover:bg-gray-50 transition-colors"
              style={{ borderLeftColor: severity.color }}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-lg">{report.tipoAviso || report.tipo_aviso}</h3>
                    <span
                      className="px-2 py-1 rounded text-xs font-medium"
                      style={{
                        backgroundColor: severity.bgColor,
                        color: severity.textColor,
                      }}
                    >
                      {severity.label}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{report.descripcion}</p>
                  <div className="flex gap-4 text-xs text-gray-500">
                    {report.fechaReporte && (
                      <span>📅 {format(new Date(report.fechaReporte), 'dd/MM/yyyy HH:mm')}</span>
                    )}
                    {report.latitud && report.longitud && (
                      <span>📍 {report.latitud.toFixed(4)}, {report.longitud.toFixed(4)}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeReport(report.id)}
                  className="text-red-600 hover:text-red-800 text-sm px-3 py-1 rounded hover:bg-red-50 transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
