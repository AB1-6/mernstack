# 📂 Complete Project Structure

```
book-inventory/
│
├── 📄 README.md                    ⭐ Main documentation
├── 📄 INSTALL.md                   🔧 Installation guide
├── 📄 PROJECT-SUMMARY.md           📋 Project overview
├── 📄 SCRIPTS.md                   💻 NPM scripts reference
├── 📄 sample-books.json            📚 Sample data for testing
├── 📄 start.ps1                    🚀 Quick start PowerShell script
│
├── 📁 backend/                     🔙 Node.js Backend
│   ├── 📄 server.js               ⚡ Entry point
│   ├── 📄 package.json            📦 Dependencies
│   ├── 📄 .env                    🔐 Environment variables
│   ├── 📄 .gitignore              🚫 Git ignore rules
│   ├── 📄 test-api.js             🧪 API testing script
│   │
│   ├── 📁 config/
│   │   └── 📄 db.js               🗄️ MongoDB connection
│   │
│   ├── 📁 models/
│   │   └── 📄 Book.js             📖 Book schema (Mongoose)
│   │
│   ├── 📁 routes/
│   │   └── 📄 bookRoutes.js       🛣️ API routes
│   │
│   └── 📁 controllers/
│       └── 📄 bookController.js   🎮 Business logic
│
└── 📁 frontend/                    🎨 React Frontend
    ├── 📄 package.json            📦 Dependencies
    ├── 📄 .gitignore              🚫 Git ignore rules
    │
    ├── 📁 public/
    │   └── 📄 index.html          🌐 HTML template
    │
    └── 📁 src/
        ├── 📄 index.js            ⚡ React entry point
        ├── 📄 App.js              🏠 Main component
        │
        ├── 📁 api/
        │   └── 📄 api.js          🔌 Axios API client
        │
        ├── 📁 components/
        │   ├── 📄 AddBookForm.js       ➕ Add book form
        │   ├── 📄 BookList.js          📋 Book table & search
        │   ├── 📄 EditBookModal.js     ✏️ Edit modal dialog
        │   └── 📄 DeleteConfirmation.js 🗑️ Delete confirmation
        │
        ├── 📁 styles/
        │   └── 📄 App.css         🎨 Global styles
        │
        └── 📁 utils/
            └── 📄 toast.js        🔔 Toast notifications
```

---

## 🗂️ File Purposes

### Root Level Files

| File | Purpose |
|------|---------|
| `README.md` | Complete project documentation |
| `INSTALL.md` | Step-by-step installation guide |
| `PROJECT-SUMMARY.md` | Feature checklist and overview |
| `SCRIPTS.md` | NPM commands reference |
| `sample-books.json` | Sample data for testing |
| `start.ps1` | PowerShell quick start script |

### Backend Files

| File/Folder | Purpose |
|-------------|---------|
| `server.js` | Express server configuration |
| `package.json` | Backend dependencies & scripts |
| `.env` | Environment variables (PORT, MONGO_URI) |
| `config/db.js` | MongoDB connection logic |
| `models/Book.js` | Mongoose schema definition |
| `routes/bookRoutes.js` | API endpoint definitions |
| `controllers/bookController.js` | Route handlers & business logic |
| `test-api.js` | Automated API testing |

### Frontend Files

| File/Folder | Purpose |
|-------------|---------|
| `public/index.html` | HTML template |
| `src/index.js` | React DOM render |
| `src/App.js` | Main app component with state |
| `src/api/api.js` | Axios HTTP client functions |
| `src/components/AddBookForm.js` | Form to add new books |
| `src/components/BookList.js` | Table, search, pagination, stats |
| `src/components/EditBookModal.js` | Modal for editing books |
| `src/components/DeleteConfirmation.js` | Confirmation dialog |
| `src/styles/App.css` | Global CSS styles |
| `src/utils/toast.js` | Toast notification helpers |

---

## 🔄 Data Flow

```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│   React     │ ◄──────►│   Express   │ ◄──────►│  MongoDB    │
│  Frontend   │  Axios  │   Backend   │ Mongoose│  Database   │
│  (Port 3000)│         │  (Port 5000)│         │ (Port 27017)│
└─────────────┘         └─────────────┘         └─────────────┘
      │                       │                       │
      │                       │                       │
   Components             Controllers              Collections
      │                       │                       │
   • AddBookForm          • getBooks              • books
   • BookList             • createBook               │
   • EditModal            • updateBook            Documents
   • DeleteDialog         • deleteBook            (JSON)
```

---

## 🎯 Component Hierarchy

```
App.js (Main Container)
│
├── AppBar (Header)
│   ├── MenuBookIcon
│   ├── Title
│   └── Dark/Light Toggle
│
├── Container
│   │
│   ├── AddBookForm
│   │   ├── TextField (Title)
│   │   ├── TextField (Author)
│   │   ├── TextField (Genre)
│   │   ├── TextField (Price)
│   │   ├── TextField (Stock)
│   │   ├── TextField (Year)
│   │   └── Button (Submit)
│   │
│   └── BookList
│       ├── Statistics Cards
│       │   ├── Total Books
│       │   ├── Out of Stock
│       │   └── Total Value
│       │
│       ├── Search Bar
│       │
│       ├── Table
│       │   ├── TableHead
│       │   └── TableBody
│       │       └── TableRow (for each book)
│       │           ├── Book Data
│       │           └── Actions
│       │               ├── Edit Button
│       │               └── Delete Button
│       │
│       └── Pagination
│
├── EditBookModal (Dialog)
│   ├── Form Fields
│   └── Action Buttons
│
├── DeleteConfirmation (Dialog)
│   ├── Warning Message
│   └── Confirm/Cancel Buttons
│
└── ToastContainer (Notifications)
```

---

## 📊 API Routes

```
/api/books
│
├── GET    /              → getBooks()      → Fetch all books
├── POST   /              → createBook()    → Add new book
├── GET    /:id           → getBook()       → Fetch single book
├── PUT    /:id           → updateBook()    → Update book
└── DELETE /:id           → deleteBook()    → Delete book
```

---

## 🔑 Key Technologies

### Backend Stack
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Data Modeling)

### Frontend Stack
- **React** - UI library
- **Material-UI** - Component library
- **Axios** - HTTP client
- **React Toastify** - Notifications

---

## 💾 Database Schema

```javascript
Book Model:
{
  _id: ObjectId,              // Auto-generated by MongoDB
  title: String (required),    // Book title
  author: String (required),   // Author name
  genre: String (required),    // Genre/category
  price: Number (required),    // Price (min: 0)
  stock: Number (default: 0),  // Stock quantity (min: 0)
  publishedYear: Number,       // Year published
  createdAt: Date (default),   // Timestamp
  __v: Number                  // Version key (Mongoose)
}
```

---

## 🎨 UI Features

### Material-UI Components Used
- `AppBar` & `Toolbar` - Navigation bar
- `Container` - Page wrapper
- `Paper` - Elevated surfaces
- `TextField` - Form inputs
- `Button` - Action buttons
- `Table` - Data display
- `Dialog` - Modals
- `Chip` - Tags/labels
- `Card` - Statistics cards
- `IconButton` - Icon actions
- `Switch` - Dark mode toggle
- `Pagination` - Page navigation

### Icons Used
- `MenuBook` - App logo
- `Add` - Add actions
- `Edit` - Edit actions
- `Delete` - Delete actions
- `Search` - Search functionality
- `Warning` - Warnings
- `Inventory` - Stock indicators
- `AttachMoney` - Price fields
- `Calendar` - Date fields
- `Person` - Author fields
- `Category` - Genre fields
- `Brightness4/7` - Theme toggle

---

This structure ensures **clean code**, **separation of concerns**, and **scalability**! 🚀
