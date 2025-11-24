#!/bin/bash

# Script para iniciar el sistema completo (Backend + Frontend MVC)

echo "=========================================="
echo "Sistema de Reportes de Seguridad"
echo "Iniciando Backend y Frontend MVC"
echo "=========================================="
echo ""

# Verificar que node está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js no está instalado"
    exit 1
fi

# Verificar que dotnet está instalado
if ! command -v dotnet &> /dev/null; then
    echo "❌ Error: .NET SDK no está instalado"
    exit 1
fi

# Función para limpiar al salir
cleanup() {
    echo ""
    echo "🛑 Deteniendo servicios..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Servicios detenidos"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Iniciar el backend
echo "🚀 Iniciando Backend (Node.js) en puerto 3001..."
cd /root/Crimen_MVP-Mvp
node server.js &
BACKEND_PID=$!

# Esperar a que el backend esté listo
sleep 2

# Verificar que el backend está corriendo
if ! curl -s http://localhost:3001/api/health > /dev/null; then
    echo "❌ Error: El backend no se pudo iniciar correctamente"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo "✅ Backend iniciado correctamente (PID: $BACKEND_PID)"
echo ""

# Iniciar el frontend MVC
echo "🚀 Iniciando Frontend MVC (.NET) en puerto 5000/5001..."
cd /root/Crimen_MVP-Mvp/CrimenMVC
dotnet run &
FRONTEND_PID=$!

echo ""
echo "=========================================="
echo "✅ Sistema iniciado correctamente"
echo "=========================================="
echo ""
echo "📍 URLs disponibles:"
echo "   - Backend API:    http://localhost:3001"
echo "   - Frontend MVC:   http://localhost:5000"
echo "   - Frontend HTTPS: https://localhost:5001"
echo ""
echo "📝 Para detener los servicios, presiona Ctrl+C"
echo ""

# Esperar a que se detengan los procesos
wait
