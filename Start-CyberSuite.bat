@echo off
title CyberSuite - Red & Blue Team Toolkit
color 0A
echo ========================================
echo   CyberSuite - Starting Servers...
echo ========================================
echo.

cd /d C:\Users\alank\.qclaw\workspace\CyberSuite\backend
start "CyberSuite Backend" cmd /k "py -m uvicorn main:app --reload --port 8000"

timeout /t 3 /nobreak

cd /d C:\Users\alank\.qclaw\workspace\CyberSuite\frontend
start "CyberSuite Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo   Servers Starting...
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:5173
echo ========================================
echo.
echo Open your browser to: http://localhost:5173
echo.
pause
