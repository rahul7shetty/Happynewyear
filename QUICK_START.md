# 🚀 Quick Start Guide - Run Server Continuously

## Start Server in Background (Recommended)

### Windows - Easy Method:
```powershell
.\start-server.bat
```

### Or use PowerShell:
```powershell
.\start-server.ps1
```

### Or manually:
```bash
# Install PM2 globally (one time)
npm install -g pm2

# Start server
npm run pm2:start
```

## View Live Logs (See All Captures)

```bash
npm run pm2:logs
```

This will show:
- All cookies in real-time
- Location data
- Browser info
- Photo captures

## Server Management

```bash
# Check if server is running
npm run pm2:status

# Stop server
npm run pm2:stop

# Restart server
npm run pm2:restart

# View logs
npm run pm2:logs
```

## How It Works

1. **Start server once** - It runs continuously in background
2. **Share the link** - `http://localhost:3000` (or your IP)
3. **Multiple people can open** - Server handles all automatically
4. **See captures in terminal** - Run `npm run pm2:logs` to view
5. **Photos auto-save** - Saved to `img/` folder and auto-open
6. **Cookies displayed** - All cookies shown in terminal with full values

## Access from Other Devices

1. Find your IP address:
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. Share this link:
   ```
   http://YOUR_IP:3000
   ```

3. Server will automatically capture everything!

## Stop Server

```bash
npm run pm2:stop
```

Or:
```bash
pm2 stop cookie-capture
```


