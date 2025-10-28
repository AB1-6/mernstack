# Book Inventory MERN App - Quick Start Script
Write-Host "================================" -ForegroundColor Cyan
Write-Host "Book Inventory Management System" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit
}

# Check if MongoDB is running
Write-Host "Checking MongoDB connection..." -ForegroundColor Yellow
try {
    $mongoCheck = Test-NetConnection -ComputerName localhost -Port 27017 -WarningAction SilentlyContinue
    if ($mongoCheck.TcpTestSucceeded) {
        Write-Host "✓ MongoDB is running on port 27017" -ForegroundColor Green
    } else {
        Write-Host "✗ MongoDB is not running!" -ForegroundColor Red
        Write-Host "Please start MongoDB before running this application" -ForegroundColor Yellow
    }
} catch {
    Write-Host "⚠ Could not check MongoDB status" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Installation Steps:" -ForegroundColor Cyan
Write-Host "==================" -ForegroundColor Cyan
Write-Host ""

# Backend setup
Write-Host "1. Setting up Backend..." -ForegroundColor Yellow
Write-Host "   Location: backend\" -ForegroundColor Gray
Write-Host "   Run: cd backend && npm install" -ForegroundColor Gray
Write-Host ""

# Frontend setup
Write-Host "2. Setting up Frontend..." -ForegroundColor Yellow
Write-Host "   Location: frontend\" -ForegroundColor Gray
Write-Host "   Run: cd frontend && npm install" -ForegroundColor Gray
Write-Host ""

Write-Host "To Start the Application:" -ForegroundColor Cyan
Write-Host "========================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Terminal 1 - Backend:" -ForegroundColor Yellow
Write-Host "   cd backend" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White
Write-Host "   Server will run on: http://localhost:5000" -ForegroundColor Green
Write-Host ""

Write-Host "Terminal 2 - Frontend:" -ForegroundColor Yellow
Write-Host "   cd frontend" -ForegroundColor White
Write-Host "   npm start" -ForegroundColor White
Write-Host "   App will open on: http://localhost:3000" -ForegroundColor Green
Write-Host ""

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Ready to code! Happy developing!" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
