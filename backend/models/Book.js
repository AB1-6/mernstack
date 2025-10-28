const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a book title'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Please add an author name'],
    trim: true
  },
  genre: {
    type: String,
    required: [true, 'Please add a genre'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  publishedYear: {
    type: Number,
    min: 1000,
    max: new Date().getFullYear() + 1
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Book', bookSchema);
