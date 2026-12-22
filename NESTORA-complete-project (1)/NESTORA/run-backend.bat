@echo off
cd /d "%~dp0nestora-backend"
where mvn >nul 2>nul
if errorlevel 1 (
  echo Apache Maven is required. Install Maven 3.9+ and add it to PATH.
  pause
  exit /b 1
)
mvn spring-boot:run
pause
