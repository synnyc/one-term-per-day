@echo off
setlocal

cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    python "%~dp0generate_infographic.py"
) else (
    py -3 "%~dp0generate_infographic.py"
)

if errorlevel 1 (
    echo.
    echo Generation failed or was cancelled.
    pause
    exit /b 1
)
exit /b 0
