@echo off
title HASH:X - Cryptographic Workstation
echo.
echo ========================================
echo   HASH:X - Cryptographic Workstation
echo   GPU-Accelerated Hashing Desktop App
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] Checking GPU support...
echo.

echo [2/2] Launching HASH:X...
echo.

npm start

if errorlevel 1 (
    echo.
    echo ERROR: Failed to start HASH:X
    echo Please ensure Node.js and npm are installed
    pause
)
