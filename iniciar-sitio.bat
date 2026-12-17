@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Instala Node.js desde https://nodejs.org & pause & exit /b)
start "" http://localhost:5500
node scripts\servidor.js
pause
