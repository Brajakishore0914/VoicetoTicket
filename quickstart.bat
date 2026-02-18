@echo off
cls

echo.
echo ════════════════════════════════════════════════════
echo      🎤  VOICEFIX 360 - Enterprise Voice Support
echo ════════════════════════════════════════════════════
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    echo.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

REM Get Node version
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION% detected
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully
echo.

REM Start development server
echo 🚀 Starting development server...
echo.
echo ═════════════════════════════════════════════════════
echo The app will open at: http://localhost:5173
echo.
echo 📋 Tips:
echo   - Allow microphone access when prompted
echo   - Speak clearly for better language detection
echo   - Supported languages: Japanese, Odia, Hindi, English, Chinese, Spanish
echo   - All data is encrypted with AES-256-GCM
echo   - Type 'h + enter' in terminal for dev server help
echo ═════════════════════════════════════════════════════
echo.

call npm run dev

pause
