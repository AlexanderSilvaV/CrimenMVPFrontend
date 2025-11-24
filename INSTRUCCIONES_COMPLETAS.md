# Instrucciones Completas - Sistema de Reportes de Seguridad

Este documento te guiará para ejecutar tanto el backend Node.js como el frontend ASP.NET Core MVC.

## Arquitectura del Sistema

```
┌─────────────────────────────────────────┐
│   Frontend ASP.NET Core MVC             │
│   Puerto: 5000 (HTTP) / 5001 (HTTPS)    │
│   Tecnología: C# + Razor Views          │
└─────────────────┬───────────────────────┘
                  │ HTTP Requests
                  ↓
┌─────────────────────────────────────────┐
│   Backend API Node.js/Express           │
│   Puerto: 3001                          │
│   Tecnología: JavaScript + Express      │
└─────────────────┬───────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────┐
│   Almacenamiento                        │
│   src/data/reportes.json                │
└─────────────────────────────────────────┘
```

## Prerequisitos

- Node.js (v14 o superior)
- .NET 8.0 SDK
- npm

## Paso 1: Iniciar el Backend (Node.js/Express)

### Terminal 1 - Backend

```bash
# Navegar al directorio raíz del proyecto
cd /root/Crimen_MVP-Mvp

# Instalar dependencias (solo la primera vez)
npm install

# Iniciar el servidor backend
node server.js
```

**Salida esperada:**
```
🚀 Servidor corriendo en http://localhost:3001
📁 Archivo de datos: /root/Crimen_MVP-Mvp/src/data/reportes.json
```

**Verificar que funciona:**
```bash
# En otra terminal
curl http://localhost:3001/api/health
```

Deberías ver: `{"status":"ok","message":"API funcionando correctamente"}`

## Paso 2: Iniciar el Frontend MVC (.NET)

### Terminal 2 - Frontend MVC

```bash
# Navegar al directorio del proyecto MVC
cd /root/Crimen_MVP-Mvp/CrimenMVC

# Ejecutar la aplicación
dotnet run
```

**Salida esperada:**
```
Building...
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: http://localhost:5000
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: https://localhost:5001
```

## Paso 3: Acceder a la Aplicación

Abre tu navegador web en:

- **HTTP**: http://localhost:5000
- **HTTPS**: https://localhost:5001

Se abrirá la página de reportes directamente.

## Endpoints Disponibles

### Backend API (Puerto 3001)

- `GET /api/health` - Verificar estado de la API
- `GET /api/reportes` - Obtener todos los reportes
- `GET /api/reportes/:id` - Obtener un reporte específico
- `POST /api/reportes` - Crear un nuevo reporte
- `DELETE /api/reportes/:id` - Eliminar un reporte

### Frontend MVC (Puerto 5000/5001)

- `/Reportes` o `/` - Lista de reportes
- `/Reportes/Create` - Crear nuevo reporte
- `/Reportes/Details/:id` - Ver detalles de un reporte
- `/Reportes/Delete/:id` - Confirmar eliminación

## Uso de la Aplicación

### Crear un Reporte

1. Click en "Nuevo Reporte" en el menú superior
2. Selecciona el **Tipo de Aviso** del dropdown
3. Escribe una **Descripción** del incidente
4. Ingresa las **coordenadas** (Latitud/Longitud):
   - Ejemplo Viña del Mar: `-33.0245`, `-71.5520`
5. **Opcional**: Sube una foto (máx. 5MB)
6. Click en "Crear Reporte"

### Ver Reportes

La página principal muestra todos los reportes en tarjetas con:
- Foto (si existe)
- Tipo de aviso
- Descripción (truncada)
- Coordenadas
- Fecha y hora

### Ver Detalles

Click en "Ver" para ver:
- Información completa
- Foto en tamaño completo
- Mapa de Google Maps con la ubicación
- Botón para abrir en Google Maps

### Eliminar un Reporte

1. Click en "Eliminar" en la tarjeta
2. Revisa la información
3. Click en "Confirmar Eliminación"

## Comparación: Frontend React vs Frontend MVC

### Frontend React (Original)

**Puerto**: 5173 (Vite dev server)
**Características**:
- Interfaz SPA (Single Page Application)
- Mapa interactivo con Leaflet
- Selector de ubicación en mapa
- Mapa de calor (heatmap)
- Geolocalización del navegador

**Iniciar**:
```bash
cd /root/Crimen_MVP-Mvp
npm run dev
```

### Frontend MVC (.NET) - NUEVO

**Puerto**: 5000/5001
**Características**:
- Aplicación web tradicional MVC
- Vistas del lado del servidor (Razor)
- Bootstrap 5 UI
- Mapas de Google Maps (estáticos)
- Formularios con validación

**Iniciar**:
```bash
cd /root/Crimen_MVP-Mvp/CrimenMVC
dotnet run
```

## Estructura de Datos

### Report Model

```json
{
  "id": 1,
  "tipo_aviso": "Robo con violencia o intimidación",
  "descripcion": "Descripción del incidente",
  "latitud": -33.0245,
  "longitud": -71.5520,
  "fecha_reporte": "2025-01-15T10:30:00.000Z",
  "foto": "data:image/jpeg;base64,/9j/4AAQ..."
}
```

## Comandos Útiles

### Backend (Node.js)

```bash
# Ver el archivo de datos
cat src/data/reportes.json

# Verificar que el servidor esté corriendo
curl http://localhost:3001/api/health

# Ver todos los reportes
curl http://localhost:3001/api/reportes

# Detener el servidor
Ctrl+C
```

### Frontend MVC (.NET)

```bash
# Compilar el proyecto
dotnet build

# Ejecutar en modo de desarrollo
dotnet run

# Ejecutar en modo watch (recarga automática)
dotnet watch run

# Limpiar compilación
dotnet clean

# Detener el servidor
Ctrl+C
```

## Troubleshooting

### Error: "No se pudieron cargar los reportes"

**Causa**: El backend no está ejecutándose o no es accesible

**Solución**:
1. Verifica que el backend esté corriendo en la Terminal 1
2. Verifica que el puerto 3001 no esté en uso:
   ```bash
   lsof -i :3001
   ```
3. Verifica la URL en `CrimenMVC/appsettings.json`

### Error: "Address already in use"

**Backend (puerto 3001)**:
```bash
# Encontrar el proceso
lsof -i :3001

# Matar el proceso
kill -9 <PID>
```

**Frontend (puerto 5000/5001)**:
```bash
# Encontrar el proceso
lsof -i :5000

# Matar el proceso
kill -9 <PID>
```

### Error: "Failed to compile" en el Frontend MVC

```bash
# Limpiar y recompilar
cd CrimenMVC
dotnet clean
dotnet restore
dotnet build
```

### Error: CORS en el navegador

El backend tiene CORS habilitado para todos los orígenes. Si ves errores CORS, verifica:

1. Que el backend esté ejecutándose
2. Que la URL en `appsettings.json` sea correcta
3. Que no haya redirecciones HTTPS no manejadas

## Detener Todos los Servicios

Para detener todos los servicios, presiona `Ctrl+C` en cada terminal:

1. **Terminal 1** (Backend): Ctrl+C
2. **Terminal 2** (Frontend MVC): Ctrl+C
3. **Terminal 3** (Frontend React, si está corriendo): Ctrl+C

## Próximos Pasos

### Mejoras Sugeridas para el MVC

1. **Integrar Leaflet**: Usar mapas interactivos en lugar de Google Maps
2. **Editar reportes**: Agregar funcionalidad de edición
3. **Paginación**: Para manejar grandes cantidades de reportes
4. **Autenticación**: Agregar login de usuarios
5. **Búsqueda y filtros**: Filtrar por tipo, fecha, ubicación
6. **Exportación**: PDF, Excel
7. **Dashboard**: Estadísticas y gráficos
8. **Notificaciones**: Avisos en tiempo real

### Migración a PostgreSQL (Planeada)

El sistema está preparado para migrar de JSON a PostgreSQL:

1. Instalar PostgreSQL
2. Crear base de datos
3. Modificar `server.js` para usar pg/Sequelize
4. Migrar datos de `reportes.json` a PostgreSQL
5. Actualizar endpoints

## Contacto y Soporte

Si tienes problemas:

1. Revisa los logs en las terminales
2. Verifica los prerequisitos
3. Consulta la documentación en los README de cada proyecto

## Licencia

Proyecto MVP de demostración.
