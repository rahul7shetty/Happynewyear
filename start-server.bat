@echo off
echo ========================================
echo Starting Cookie Capture Server
echo ========================================
echo.

REM Check if PM2 is installed
where pm2 >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo Installing PM2 globally...
    call npm install -g pm2
)

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo.
echo Starting server with PM2 (runs in background)...
call npm run pm2:start

echo.
echo Server is now running in the background!
echo.
echo Useful commands:
echo   npm run pm2:logs    - View live logs
echo   npm run pm2:status   - Check server status
echo   npm run pm2:stop    - Stop server
echo   npm run pm2:restart - Restart server
echo.
echo Press any key to view logs...
pause >nul
call npm run pm2:logs


