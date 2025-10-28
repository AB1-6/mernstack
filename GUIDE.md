# 🎓 Complete Setup & Usage Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Configuration](#configuration)
4. [Running the Application](#running-the-application)
5. [Using the Application](#using-the-application)
6. [API Documentation](#api-documentation)
7. [Troubleshooting](#troubleshooting)

---

## 🔧 Prerequisites

Before starting, ensure you have installed:

### Required Software
1. **Node.js** (v14 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version`
   
2. **MongoDB** (v4.4 or higher)
   - Download: https://www.mongodb.com/try/download/community
   - Verify: `mongod --version`

3. **npm** (comes with Node.js)
   - Verify: `npm --version`

### Optional Tools
- **Postman** - For API testing
- **MongoDB Compass** - For database visualization
- **Git** - For version control

---

## 📦 Installation

### Step 1: Navigate to Project Directory
```powershell
cd c:\Users\Student\Desktop\mernstack\book-inventory
```

### Step 2: Install Backend Dependencies
```powershell
cd backend
npm install
```

**Dependencies installed:**
- express (v4.18.2)
- mongoose (v8.0.0)
- cors (v2.8.5)
- dotenv (v16.3.1)
- nodemon (v3.0.1) - Dev dependency

### Step 3: Install Frontend Dependencies
```powershell
cd ..\frontend
npm install
```

**Dependencies installed:**
- react (v18.2.0)
- @mui/material (v5.14.18)
- axios (v1.6.2)
- react-toastify (v9.1.3)
- And more...

---

## ⚙️ Configuration

### Backend Configuration

**File:** `backend/.env`
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/book_inventory
```

**To change port:**
1. Edit `PORT` value in `.env`
2. Restart backend server

**To change database:**
1. Edit `MONGO_URI` in `.env`
2. Format: `mongodb://host:port/database_name`

### Frontend Configuration

**File:** `frontend/package.json`
```json
"proxy": "http://localhost:5000"
```

**To change API URL:**
1. Edit `API_URL` in `src/api/api.js`
2. Or edit proxy in `package.json`

---

## 🚀 Running the Application

### Method 1: Manual Start (Recommended for Development)

#### Terminal 1 - MongoDB
```powershell
# Start MongoDB
mongod
```
Keep this terminal running.

#### Terminal 2 - Backend
```powershell
cd c:\Users\Student\Desktop\mernstack\book-inventory\backend
npm run dev
```
Backend runs on: **http://localhost:5000**

Output should show:
```
Server running on port 5000
MongoDB Connected: 127.0.0.1
```

#### Terminal 3 - Frontend
```powershell
cd c:\Users\Student\Desktop\mernstack\book-inventory\frontend
npm start
```
Frontend runs on: **http://localhost:3000**

Browser opens automatically.

### Method 2: Using PowerShell Script

```powershell
cd c:\Users\Student\Desktop\mernstack\book-inventory
.\start.ps1
```
This shows setup instructions and checks.

---

## 📱 Using the Application

### 1. Adding a Book

1. Fill in the form at the top:
   - **Title**: Book name (required)
   - **Author**: Author name (required)
   - **Genre**: Category (required)
   - **Price**: Price in dollars (required)
   - **Stock**: Quantity available (optional, default: 0)
   - **Year**: Published year (optional)

2. Click **"Add Book"** button

3. See success notification

4. Book appears at top of list

**Example:**
```
Title: The Hobbit
Author: J.R.R. Tolkien
Genre: Fantasy
Price: 16.99
Stock: 30
Year: 1937
```

### 2. Searching for Books

1. Use the search bar above the table

2. Type to filter by:
   - Book title
   - Author name
   - Genre

3. Results update in real-time

4. Shows count: "Book Inventory (X books)"

### 3. Viewing Statistics

Dashboard shows:
- 📚 **Total Books** - Count of all books
- ⚠️ **Out of Stock** - Books with 0 stock (red)
- 💰 **Total Value** - Sum of (price × stock)

### 4. Editing a Book

1. Click **pencil icon** (✏️) on any book row

2. Edit fields in the modal

3. Click **"Save Changes"**

4. See success notification

5. Table updates automatically

### 5. Deleting a Book

1. Click **trash icon** (🗑️) on any book row

2. Review book details in confirmation

3. Click **"Delete Book"**

4. See success notification

5. Book removed from table

### 6. Using Pagination

- Bottom of table shows page controls
- Change rows per page: 5, 10, 25, or 50
- Navigate: ◀ Previous | Next ▶
- Shows: "1-10 of 50"

### 7. Dark Mode Toggle

- Switch in top-right corner
- 🌙 Dark mode - Dark background
- ☀️ Light mode - Light background
- Applies to entire app

### 8. Stock Status Indicators

Books show color-coded stock chips:
- 🟢 **Green** - Stock > 10 (Good)
- 🟡 **Yellow** - Stock 1-9 (Low)
- 🔴 **Red** - Stock = 0 (Out of Stock)

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api/books
```

### Endpoints

#### 1. Get All Books
```http
GET /api/books
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "6501234567890",
      "title": "The Hobbit",
      "author": "J.R.R. Tolkien",
      "genre": "Fantasy",
      "price": 16.99,
      "stock": 30,
      "publishedYear": 1937,
      "createdAt": "2024-10-28T10:00:00.000Z"
    }
  ]
}
```

#### 2. Get Single Book
```http
GET /api/books/:id
```

**Response:**
```json
{
  "success": true,
  "data": { /* book object */ }
}
```

#### 3. Create Book
```http
POST /api/books
Content-Type: application/json

{
  "title": "New Book",
  "author": "Author Name",
  "genre": "Genre",
  "price": 19.99,
  "stock": 10,
  "publishedYear": 2024
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book added successfully",
  "data": { /* created book */ }
}
```

#### 4. Update Book
```http
PUT /api/books/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "price": 24.99
}
```

**Response:**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": { /* updated book */ }
}
```

#### 5. Delete Book
```http
DELETE /api/books/:id
```

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {}
}
```

### Error Responses

**400 Bad Request:**
```json
{
  "success": false,
  "message": "Please provide all required fields",
  "error": "Validation error"
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Book not found"
}
```

**500 Server Error:**
```json
{
  "success": false,
  "message": "Server Error",
  "error": "Error message"
}
```

---

## 🧪 Testing the API

### Using the Test Script
```powershell
cd backend
node test-api.js
```

This runs automated tests for:
- ✅ Get all books
- ✅ Create book
- ✅ Get single book
- ✅ Update book
- ✅ Delete book

### Using Postman

1. Import the endpoints
2. Set base URL: `http://localhost:5000`
3. Test each CRUD operation

### Using Browser Console

```javascript
// Get all books
fetch('http://localhost:5000/api/books')
  .then(r => r.json())
  .then(console.log);

// Add a book
fetch('http://localhost:5000/api/books', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: 'Test Book',
    author: 'Test Author',
    genre: 'Test',
    price: 19.99
  })
}).then(r => r.json()).then(console.log);
```

---

## 🔍 Troubleshooting

### Issue: npm not recognized

**Solution:**
1. Install Node.js from https://nodejs.org/
2. Restart terminal/PowerShell
3. Verify: `node --version`

### Issue: MongoDB connection failed

**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:**
1. Start MongoDB: `mongod`
2. Or install as Windows service
3. Check if running: `netstat -ano | findstr :27017`

### Issue: Port 5000 already in use

**Solution:**
```powershell
# Find process using port
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F

# Or change port in .env
```

### Issue: Frontend can't connect to backend

**Check:**
1. Backend is running on port 5000
2. Check browser console for errors
3. Verify proxy in `frontend/package.json`
4. Restart both servers

### Issue: CORS errors

**Solution:**
- Backend has CORS enabled
- Clear browser cache
- Check `cors` package is installed

### Issue: Books not displaying

**Debug steps:**
1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab for API calls
4. Verify backend is responding
5. Test API directly: `http://localhost:5000/api/books`

### Issue: Dark mode not working

**Solution:**
- Click the toggle switch in top-right
- Check browser console for React errors
- Clear browser cache

### Issue: Search not working

**Check:**
- Type in the search bar
- Case-insensitive search
- Searches: title, author, genre
- Clear search to show all

---

## 📚 Additional Resources

### Sample Books
Use the `sample-books.json` file to add test data.

### Documentation Files
- `README.md` - Full documentation
- `INSTALL.md` - Installation steps
- `SCRIPTS.md` - NPM commands
- `STRUCTURE.md` - File structure
- `PROJECT-SUMMARY.md` - Feature checklist

### Useful Commands

```powershell
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
Remove-Item -Recurse node_modules
npm install

# Check for updates
npm outdated

# Update packages
npm update

# View MongoDB data
mongo
use book_inventory
db.books.find().pretty()
```

---

## 🎉 You're Ready!

Your Book Inventory Management System is now fully set up and ready to use!

**Quick Start:**
1. Start MongoDB
2. Run backend: `npm run dev`
3. Run frontend: `npm start`
4. Open http://localhost:3000
5. Start managing books! 📚

**Need help?** Check the troubleshooting section above or review the documentation files.

Happy coding! 🚀
