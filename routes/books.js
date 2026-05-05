const express = require('express');
const router = express.Router();

let books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho', year: 1988 },
  { id: 2, title: '1984', author: 'George Orwell', year: 1949 },
];

// GET all books
router.get('/', (req, res) => {
  res.json(books);
});

// GET single book by ID
router.get('/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

// POST - Add new book
router.post('/', (req, res) => {
  const newBook = {
    id: books.length + 1,
    title: req.body.title,
    author: req.body.author,
    year: req.body.year,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT - Update a book
router.put('/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });

  book.title = req.body.title || book.title;
  book.author = req.body.author || book.author;
  book.year = req.body.year || book.year;

  res.json(book);
});

// DELETE - Remove a book
router.delete('/:id', (req, res) => {
  const updatedBooks = books.filter(b => b.id !== parseInt(req.params.id));
  if (updatedBooks.length === books.length) {
    return res.status(404).json({ message: 'Book not found' });
  }
  books = updatedBooks;
  res.json({ message: 'Book deleted successfully' });
});

module.exports = router;