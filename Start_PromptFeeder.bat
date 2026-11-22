@echo off
title PromptFeeder AI - Web App Launcher
echo ========================================================
echo   Starting PromptFeeder AI Web Application...
echo ========================================================
echo.

cd /d "%~dp0"
python run_app.py

if errorlevel 1 (
    echo.
    echo Trying npm preview fallback...
    npm run preview -- --open --port 5173
)

pause
