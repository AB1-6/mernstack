import React, { useState, useEffect } from 'react';
import { Container, Typography, Box, ThemeProvider, createTheme, CssBaseline, IconButton, Paper } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import { getAllBooks, createBook, updateBook, deleteBook } from './api/api';
import { showSuccessToast, showErrorToast } from './utils/toast';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: '#1976d2' },
      secondary: { main: '#dc004e' }
    }
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await getAllBooks();
      setBooks(data);
    } catch (error) {
      showErrorToast('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async (bookData) => {
    try {
      const newBook = await createBook(bookData);
      setBooks([...books, newBook]);
      showSuccessToast('Book added successfully!');
      return true;
    } catch (error) {
      showErrorToast('Failed to add book');
      return false;
    }
  };

  const handleEditClick = (book) => {
    setSelectedBook(book);
    setEditModalOpen(true);
  };

  const handleEditBook = async (bookData) => {
    try {
      const updatedBook = await updateBook(selectedBook._id, bookData);
      setBooks(books.map(book => book._id === selectedBook._id ? updatedBook : book));
      showSuccessToast('Book updated successfully!');
      setEditModalOpen(false);
      setSelectedBook(null);
      return true;
    } catch (error) {
      showErrorToast('Failed to update book');
      return false;
    }
  };

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteBook(selectedBook._id);
      setBooks(books.filter(book => book._id !== selectedBook._id));
      showSuccessToast('Book deleted successfully!');
      setDeleteModalOpen(false);
      setSelectedBook(null);
    } catch (error) {
      showErrorToast('Failed to delete book');
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', py: 4 }}>
        <Container maxWidth="lg">
          <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h3">📚 Book Inventory Management</Typography>
              <IconButton onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Box>
          </Paper>
          <Box sx={{ mb: 4 }}>
            <AddBookForm onAddBook={handleAddBook} />
          </Box>
          <BookList books={books} loading={loading} onEdit={handleEditClick} onDelete={handleDeleteClick} />
          <EditBookModal open={editModalOpen} book={selectedBook} onClose={() => { setEditModalOpen(false); setSelectedBook(null); }} onSave={handleEditBook} />
          <DeleteConfirmation open={deleteModalOpen} book={selectedBook} onConfirm={handleDeleteConfirm} onCancel={() => { setDeleteModalOpen(false); setSelectedBook(null); }} />
        </Container>
        <ToastContainer position="bottom-right" autoClose={3000} theme={darkMode ? 'dark' : 'light'} />
      </Box>
    </ThemeProvider>
  );
}

export default App;
