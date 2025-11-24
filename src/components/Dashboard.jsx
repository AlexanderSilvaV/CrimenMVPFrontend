import { useIndicadores } from '../hooks/useIndicadores';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export default function Dashboard() {
  const { indicadores, loading } = useIndicadores(true);

  if (loading || !indicadores) {
    return <div className="text-center py-8">Cargando indicadores...</div>;
  }

  const categoriasData = indicadores.categorias
    ? Object.entries(indicadores.categorias).map(([name, value]) => ({ name, value }))
    : [];

  const horariosData = indicadores.horarios
    ? Object.entries(indicadores.horarios).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Dashboard de Indicadores</h2>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm">Total Reportes</h3>
          <p className="text-3xl font-bold text-blue-600">{indicadores.totalReportes}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm">Densidad Promedio</h3>
          <p className="text-3xl font-bold text-green-600">{indicadores.densidadPromedio?.toFixed(2)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm">Zonas Críticas</h3>
          <p className="text-3xl font-bold text-red-600">{indicadores.cantidadZonasCriticas}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-gray-600 text-sm">Hora Crítica</h3>
          <p className="text-3xl font-bold text-orange-600">{indicadores.horaCritica}</p>
        </div>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Reportes por Categoría</h3>
          <BarChart width={400} height={300} data={categoriasData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" />
          </BarChart>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Distribución por Categoría</h3>
          <PieChart width={400} height={300}>
            <Pie data={categoriasData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
              {categoriasData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
}
