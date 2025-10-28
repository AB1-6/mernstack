# 📚 Book Inventory Management System

A full-stack MERN application for managing book inventory with a modern, responsive UI.

## 🚀 Features

### Backend Features
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose ODM
- ✅ CRUD operations (Create, Read, Update, Delete)
- ✅ Input validation and error handling
- ✅ Environment variables for configuration
- ✅ CORS enabled for cross-origin requests

### Frontend Features
- ✅ Modern React UI with Material-UI components
- ✅ Real-time book management (add, edit, delete)
- ✅ Search and filter books by title, author, or genre
- ✅ Statistics dashboard (total books, out-of-stock, inventory value)
- ✅ Pagination for large inventories
- ✅ Dark/Light mode toggle
- ✅ Toast notifications for user feedback
- ✅ Responsive design for all devices
- ✅ Stock status indicators with color coding
- ✅ Confirmation dialogs for destructive actions

## 📁 Project Structure

```
book-inventory/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── bookController.js  # Business logic
│   ├── models/
│   │   └── Book.js            # Mongoose schema
│   ├── routes/
│   │   └── bookRoutes.js      # API routes
│   ├── .env                   # Environment variables
│   ├── .gitignore
│   ├── package.json
│   └── server.js              # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── api.js         # Axios API calls
    │   ├── components/
    │   │   ├── AddBookForm.js
    │   │   ├── BookList.js
    │   │   ├── EditBookModal.js
    │   │   └── DeleteConfirmation.js
    │   ├── styles/
    │   │   └── App.css
    │   ├── utils/
    │   │   └── toast.js       # Toast notifications
    │   ├── App.js             # Main component
    │   └── index.js           # Entry point
    ├── .gitignore
    └── package.json
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing

### Frontend
- **React.js** - UI library
- **Material-UI (MUI)** - Component library
- **Axios** - HTTP client
- **React Toastify** - Notifications
- **@mui/icons-material** - Material icons

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## 🔧 Installation & Setup

### 1. Clone or Navigate to the Project
```powershell
cd c:\Users\Student\Desktop\mernstack\book-inventory
```

### 2. Backend Setup

```powershell
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with:
# PORT=5000
# MONGO_URI=mongodb://127.0.0.1:27017/book_inventory

# Make sure MongoDB is running on your system
```

### 3. Frontend Setup

```powershell
# Navigate to frontend directory (from project root)
cd ..\frontend

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start MongoDB (if not running as a service)

```powershell
# In a new terminal
mongod
```

### Start Backend Server

```powershell
# From the backend directory
cd c:\Users\Student\Desktop\mernstack\book-inventory\backend

# Development mode with nodemon (auto-restart)
npm run dev

# OR production mode
npm start
```

**Backend will run on:** `http://localhost:5000`

### Start Frontend Development Server

```powershell
# From the frontend directory (in a new terminal)
cd c:\Users\Student\Desktop\mernstack\book-inventory\frontend

# Start React app
npm start
```

**Frontend will run on:** `http://localhost:3000`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Add new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

### Sample API Request (Add Book)

```javascript
POST http://localhost:5000/api/books
Content-Type: application/json

{
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Classic Fiction",
  "price": 12.99,
  "stock": 25,
  "publishedYear": 1925
}
```

## 📊 Database Schema

```javascript
{
  title: String (required),
  author: String (required),
  genre: String (required),
  price: Number (required, min: 0),
  stock: Number (default: 0, min: 0),
  publishedYear: Number,
  createdAt: Date (default: Date.now)
}
```

## 🎨 Features Walkthrough

### 1. Add Books
- Fill in the form with book details
- Click "Add Book" button
- Book appears immediately in the list

### 2. Search & Filter
- Use the search bar to filter by title, author, or genre
- Results update in real-time

### 3. Edit Books
- Click the edit icon on any book
- Modify details in the modal
- Click "Save Changes"

### 4. Delete Books
- Click the delete icon
- Confirm deletion in the popup
- Book is removed from inventory

### 5. Statistics Dashboard
- **Total Books**: Count of all books
- **Out of Stock**: Books with 0 stock
- **Total Value**: Sum of (price × stock) for all books

### 6. Dark/Light Mode
- Toggle switch in the top-right corner
- Theme persists during session

### 7. Pagination
- Navigate through pages if you have many books
- Adjust rows per page (5, 10, 25, 50)

## 🎯 Stock Status Colors

- 🟢 **Green**: Stock > 10 (In stock)
- 🟡 **Yellow**: Stock 1-9 (Low stock)
- 🔴 **Red**: Stock = 0 (Out of stock)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running
```powershell
mongod
```

### Backend not connecting
**Solution:** Check if the backend is running on port 5000
```powershell
cd backend
npm run dev
```

### CORS Error
**Solution:** The backend is configured with CORS. Make sure both servers are running.

### npm not recognized
**Solution:** Install Node.js from [nodejs.org](https://nodejs.org/)

## 📝 Development Scripts

### Backend
```powershell
npm start     # Start server (production)
npm run dev   # Start with nodemon (development)
```

### Frontend
```powershell
npm start     # Start development server
npm build     # Create production build
npm test      # Run tests
```

## 🔐 Environment Variables

Backend `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/book_inventory
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created for learning MERN stack development.

## 🙏 Acknowledgments

- Material-UI for the beautiful components
- MongoDB for the flexible database
- React team for the amazing library

---

**Happy Coding! 🚀**

For issues or questions, please create an issue in the repository.
