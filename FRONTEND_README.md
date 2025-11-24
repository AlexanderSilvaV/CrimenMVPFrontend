# Frontend React - Sistema de Reportes de Seguridad

Frontend desarrollado con React + Vite que se conecta **exclusivamente al backend .NET** en el puerto 5029.

## 🚀 Características Implementadas

✅ **ReportForm** - Formulario para crear reportes con validación
✅ **ReportList** - Lista de reportes con filtros
✅ **MapView** - Mapa interactivo con Leaflet mostrando reportes y zonas críticas
✅ **Dashboard** - KPIs y gráficos con Recharts
✅ **Auto-refresh** - Actualización automática de clusters e indicadores
✅ **Hooks personalizados** - Para consumir API .NET
✅ **Servicio API centralizado** - Con axios

## 📦 Instalación

```bash
cd /root/Crimen_MVP-Mvp
npm install
```

## ⚙️ Configuración

El archivo `.env` contiene:

```env
VITE_API_BASE_URL=http://localhost:5029
VITE_REFRESH_INTERVAL_CLUSTERS=60000
VITE_REFRESH_INTERVAL_INDICATORS=30000
VITE_MAP_CENTER_LAT=-33.0245
VITE_MAP_CENTER_LON=-71.5520
VITE_MAP_DEFAULT_ZOOM=13
```

## 🚀 Ejecución

```bash
npm run dev
```

La aplicación estará en **http://localhost:5173**

## 🏗️ Arquitectura

```
React (5173) → .NET API (5029) → Python (5050)
```

**IMPORTANTE**: El frontend NUNCA se comunica directamente con Python.

## 📁 Estructura

```
src/
├── services/
│   └── api.js              # Cliente axios para .NET
├── hooks/
│   ├── useReports.js       # Hook para reportes
│   ├── useZonasCriticas.js # Hook para clusters
│   ├── useIndicadores.js   # Hook para KPIs
│   └── useGeoData.js       # Hook para geodata
├── components/
│   ├── ReportForm.jsx      # Formulario
│   ├── ReportList.jsx      # Lista
│   ├── MapView.jsx         # Mapa
│   └── Dashboard.jsx       # Dashboard
└── App.jsx                 # Rutas
```

## 🔌 Endpoints Consumidos

Todos los endpoints son de la API .NET:

- `POST /api/reportes` - Crear reporte
- `GET /api/reportes` - Listar reportes  
- `GET /api/reportes/geodata` - Datos geográficos
- `GET /api/zonas-criticas` - Clusters procesados
- `GET /api/indicadores` - KPIs

## 🔄 Auto-Refresh

- **Zonas críticas**: Cada 60 segundos
- **Indicadores**: Cada 30 segundos
- Notificación toast cuando se actualizan

## 🗺️ Mapa

- **Leaflet** con OpenStreetMap
- Marcadores para reportes individuales
- Círculos para zonas críticas (clusters)
- Colores según peligrosidad: Alto (rojo), Medio (naranja), Bajo (amarillo)

## 📊 Dashboard

- KPIs: Total reportes, densidad, zonas críticas, hora crítica
- Gráfico de barras por categoría
- Gráfico de pastel de distribución
- Auto-refresh cada 30 segundos

## 🛠️ Build para Producción

```bash
npm run build
```

Archivos en `dist/`.

## ✅ TODO Completado

- [x] Servicios API centralizados
- [x] Hooks personalizados
- [x] ReportForm con validación
- [x] ReportList con filtros
- [x] MapView con Leaflet
- [x] ClustersLayer en el mapa
- [x] Dashboard con Recharts
- [x] Auto-refresh configurado
- [x] Notificaciones toast
- [x] Navegación con React Router
- [x] README completo
- [x] .env.example
