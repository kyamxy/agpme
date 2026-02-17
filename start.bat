@echo off
echo ========================================
echo    Demarrage ProjectHub...
echo ========================================

set DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine

echo [1/3] Demarrage PostgreSQL + Redis...
cd /d %USERPROFILE%\Documents\projet-management-saas
docker-compose up -d postgres redis
timeout /t 5 /nobreak > nul

echo [2/3] Demarrage Backend...
start "ProjectHub - Backend" cmd /k "set DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine && cd /d %USERPROFILE%\Documents\projet-management-saas\backend && npm run start:dev"
timeout /t 10 /nobreak > nul

echo [3/3] Demarrage Frontend...
start "ProjectHub - Frontend" cmd /k "cd /d %USERPROFILE%\Documents\projet-management-saas\frontend && npm run dev"

echo ========================================
echo    Ouvrez http://localhost:3000
echo ========================================
timeout /t 3 /nobreak > nul
start http://localhost:3000
