# MERN Book Inventory - Installation Guide

## Quick Setup Commands

### 1. Install Backend Dependencies
```powershell
cd backend
npm install
```

### 2. Install Frontend Dependencies
```powershell
cd frontend
npm install
```

### 3. Start MongoDB
Make sure MongoDB is running on your system. If not installed as a service:
```powershell
mongod
```

### 4. Run Backend (Terminal 1)
```powershell
cd backend
npm run dev
```
Backend runs on: http://localhost:5000

### 5. Run Frontend (Terminal 2)
```powershell
cd frontend
npm start
```
Frontend opens on: http://localhost:3000

## Troubleshooting

**If npm is not recognized:**
- Install Node.js from: https://nodejs.org/
- Restart your terminal after installation

**If MongoDB connection fails:**
- Ensure MongoDB is installed: https://www.mongodb.com/try/download/community
- Start MongoDB service or run `mongod` in a terminal

**If port 5000 or 3000 is already in use:**
- Backend: Change PORT in `.env` file
- Frontend: It will prompt to use a different port

## Test the API

Open browser or Postman:
```
GET http://localhost:5000/api/books
```

Should return:
```json
{
  "success": true,
  "count": 0,
  "data": []
}
```

Now you're ready to manage your book inventory! 📚
