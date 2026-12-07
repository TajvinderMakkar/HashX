@echo off
echo ============================================
echo GPU Hasher ULTRA - Build Script
echo ============================================
echo.

REM Check if nvcc exists
where nvcc >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: nvcc not found!
    echo Please run this from "x64 Native Tools Command Prompt for VS 2022"
    pause
    exit /b 1
)

echo Building GpuHasher.exe...
echo.

REM Build command - adjust -arch based on your GPU
nvcc -O3 -arch=sm_75 main.cu -o GpuHasher.exe -Xcompiler "/EHsc /W0" -Xlinker /SUBSYSTEM:WINDOWS

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================
    echo BUILD SUCCESS!
    echo ============================================
    echo.
    echo Executable: GpuHasher.exe
    echo.
    echo Run GUI: GpuHasher.exe
    echo Run CLI: GpuHasher.exe -a sha256 file.txt
    echo.
    echo Adjust -arch flag if build fails:
    echo   RTX 40xx: -arch=sm_89
    echo   RTX 30xx: -arch=sm_86
    echo   RTX 20xx: -arch=sm_75
    echo   GTX 10xx: -arch=sm_61
    echo.
) else (
    echo.
    echo ============================================
    echo BUILD FAILED!
    echo ============================================
    echo.
    echo Check errors above.
    echo.
)

pause
