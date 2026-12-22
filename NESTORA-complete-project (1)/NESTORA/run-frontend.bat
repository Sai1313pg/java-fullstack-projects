@echo off
cd /d "%~dp0nestora-frontend"
if not exist node_modules call npm.cmd install
npm.cmd run dev
pause
