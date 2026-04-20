@echo off
setlocal
cd /d "%~dp0"

where py >nul 2>nul
if %errorlevel%==0 (
    py "%~dp0generate_infographic.py"
) else (
    python "%~dp0generate_infographic.py"
)

if errorlevel 1 (
    echo.
    echo 图示生成失败。
    pause
)
