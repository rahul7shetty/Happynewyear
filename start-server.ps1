Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Cookie Capture Server" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if PM2 is installed
$pm2Installed = Get-Command pm2 -ErrorAction SilentlyContinue
if (-not $pm2Installed) {
    Write-Host "Installing PM2 globally..." -ForegroundColor Yellow
    npm install -g pm2
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    npm install
}

Write-Host ""
Write-Host "Starting server with PM2 (runs in background)..." -ForegroundColor Green
npm run pm2:start

Write-Host ""
Write-Host "Server is now running in the background!" -ForegroundColor Green
Write-Host ""
Write-Host "Useful commands:" -ForegroundColor Yellow
Write-Host "  npm run pm2:logs    - View live logs"
Write-Host "  npm run pm2:status  - Check server status"
Write-Host "  npm run pm2:stop    - Stop server"
Write-Host "  npm run pm2:restart - Restart server"
Write-Host ""
Write-Host "Press any key to view logs..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
npm run pm2:logs


