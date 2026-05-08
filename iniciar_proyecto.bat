@echo off
:: Usar pushd en lugar de cd /d para soportar rutas de red (UNC) en escuelas/oficinas
pushd "%~dp0"
title StepUp English - Inicio Rapido

echo ===================================================
echo   Iniciando StepUp English en modo Local Host...
echo ===================================================
echo.
echo Preparando entorno para evitar bloqueos de seguridad...
echo.

if not exist "server.ps1" (
    echo [ERROR] Falta el archivo server.ps1. ¿Descomprimiste todos los archivos?
    pause
    exit
)

:: Ejecuta el servidor PowerShell nativo
echo [OK] Levantando servidor...
powershell -NoProfile -ExecutionPolicy Bypass -File "server.ps1"

echo.
echo El servidor se detuvo o hubo un error inesperado.
pause
