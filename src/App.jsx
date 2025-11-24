import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ReportForm from './components/ReportForm';
import ReportList from './components/ReportList';
import MapView from './components/MapView';
import Dashboard from './components/Dashboard';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Toaster position="top-right" />

        {/* Navigation */}
        <nav className="bg-white shadow-md">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-blue-600">Sistema de Reportes de Seguridad</h1>
              <div className="space-x-4">
                <Link to="/" className="text-gray-700 hover:text-blue-600">Inicio</Link>
                <Link to="/reportar" className="text-gray-700 hover:text-blue-600">Reportar</Link>
                <Link to="/reportes" className="text-gray-700 hover:text-blue-600">Reportes</Link>
                <Link to="/mapa" className="text-gray-700 hover:text-blue-600">Mapa</Link>
                <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/reportar" element={<ReportForm />} />
            <Route path="/reportes" element={<ReportList />} />
            <Route path="/mapa" element={<MapView />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;

