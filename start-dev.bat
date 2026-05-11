@echo off
setlocal

cd /d "%~dp0"

echo Starting ERPMarwee backend and frontend...
echo.

start "ERPMarwee Backend" cmd /k "cd /d %~dp0backend && npm run dev"
start "ERPMarwee Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo Backend:  http://localhost:3000/api/health
echo Frontend: http://localhost:4201
echo.
echo Close each opened terminal window to stop the services.

endlocal
