# 🚀 NPM Scripts Reference

## Backend Scripts
Located in: `backend/package.json`

```bash
# Start server in production mode
npm start

# Start server in development mode with auto-restart
npm run dev
```

## Frontend Scripts
Located in: `frontend/package.json`

```bash
# Start development server
npm start
# Opens browser at http://localhost:3000

# Create production build
npm run build
# Builds optimized app in build/ folder

# Run tests
npm test

# Eject from Create React App (irreversible!)
npm run eject
```

## Common Development Workflow

### First Time Setup
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Daily Development
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm start

# Terminal 3 - MongoDB (if not running as service)
mongod
```

### Testing API
```bash
cd backend
node test-api.js
```

### Production Build
```bash
cd frontend
npm run build

# Serve the build folder with a static server
# or deploy to hosting service
```

## PowerShell Quick Commands

```powershell
# Backend development
cd c:\Users\Student\Desktop\mernstack\book-inventory\backend; npm run dev

# Frontend development
cd c:\Users\Student\Desktop\mernstack\book-inventory\frontend; npm start

# Test API
cd c:\Users\Student\Desktop\mernstack\book-inventory\backend; node test-api.js

# Run the helper script
cd c:\Users\Student\Desktop\mernstack\book-inventory; .\start.ps1
```

## Troubleshooting

### Port Already in Use

**Backend (Port 5000):**
```bash
# Windows PowerShell
netstat -ano | findstr :5000
# Find the PID and kill it
taskkill /PID <PID> /F
```

**Frontend (Port 3000):**
The React app will automatically prompt to use another port.

### Clear Node Modules
```bash
# Backend
cd backend
Remove-Item -Recurse -Force node_modules
npm install

# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
```

### Clear MongoDB Data (Reset Database)
```bash
# Connect to MongoDB
mongo

# Switch to database
use book_inventory

# Drop all collections
db.books.drop()

# Exit
exit
```

## Environment Variables

### Backend `.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/book_inventory
```

To change the port, modify the PORT value and restart the server.

## Useful Commands

```bash
# Check Node version
node --version

# Check npm version
npm --version

# List installed packages
npm list --depth=0

# Check for outdated packages
npm outdated

# Update packages
npm update

# Install a new package
npm install <package-name>

# Uninstall a package
npm uninstall <package-name>
```

---

**Happy Developing! 🎉**
