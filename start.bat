@echo off
setlocal
cd /d "%~dp0"

title PHILPZO Website - Local Development Server

echo ==================================================
echo   PHILPZO - THINK BEYOND. CREATE BEYOND.
echo   Starting local development server...
echo ==================================================
echo.

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Please install Node.js from https://nodejs.org/ and try again.
  pause
  exit /b 1
)

if not exist "node_modules\" (
  echo Installing project dependencies...
  if exist "D:\" (
    set "npm_config_cache=D:\.npm-cache"
  )
  call npm install
  if errorlevel 1 (
    echo [ERROR] Failed to install dependencies.
    pause
    exit /b 1
  )
  echo.
)

echo Opening PHILPZO website in your default browser...
echo Press Ctrl+C in this window to stop the server.
echo.

call npm run dev -- --open

if errorlevel 1 (
  echo.
  echo [ERROR] Development server exited with an error.
  pause
  exit /b 1
)

endlocal
