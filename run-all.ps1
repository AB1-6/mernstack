# Runs both backend (5000) and frontend (3000) reliably on Windows
# - Frees ports 5000 and 3000 if occupied
# - Starts backend with nodemon and frontend with npm start
# - Opens http://localhost:3000 in default browser

param(
  [switch]$NoOpenBrowser
)

function Stop-Port($port) {
  try {
    $conns = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Where-Object { $_.State -eq 'Listen' -or $_.State -eq 'Established' }
    if ($conns) {
      $pids = $conns | Select-Object -ExpandProperty OwningProcess -Unique
      foreach ($pid in $pids) {
        try {
          Write-Host "Killing process on port $port (PID $pid)..." -ForegroundColor Yellow
          Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
        } catch {}
      }
    }
  } catch {}
}

Write-Host "=== Book Inventory: run-all.ps1 ===" -ForegroundColor Cyan

# Ensure we run from project root
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

# Free ports if in use
Stop-Port 5000
Stop-Port 3000

# Paths
$backend = Join-Path $scriptDir 'backend'
$frontend = Join-Path $scriptDir 'frontend'

# Start backend in new PowerShell window
Write-Host "Starting backend (port 5000)..." -ForegroundColor Green
$backendCmd = "cd `"$backend`"; npm.cmd run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd | Out-Null

# Start frontend in new CMD window (npm.ps1 policy safe)
Write-Host "Starting frontend (port 3000)..." -ForegroundColor Green
$frontendCmd = "cd /d `"$frontend`" && npm start"
Start-Process cmd.exe -ArgumentList "/k", $frontendCmd | Out-Null

# Give dev server a few seconds to boot
Start-Sleep -Seconds 5

if (-not $NoOpenBrowser) {
  Write-Host "Opening http://localhost:3000 ..." -ForegroundColor Cyan
  Start-Process "http://localhost:3000"
}

Write-Host "Both servers launched. Backend: http://localhost:5000, Frontend: http://localhost:3000" -ForegroundColor Cyan
