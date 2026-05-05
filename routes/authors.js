const express = require('express');
const router = express.Router();

let authors = [
  { id: 1, name: 'Paulo Coelho', nationality: 'Brazilian', born: 1947 },
  { id: 2, name: 'George Orwell', nationality: 'British', born: 1903 },
];

// GET all authors
router.get('/', (req, res) => {
  res.json(authors);
});

// GET single author by ID
router.get('/:id', (req, res) => {
  const author = authors.find(a => a.id === parseInt(req.params.id));
  if (!author) return res.status(404).json({ message: 'Author not found' });
  res.json(author);
});

// POST - Add new author
router.post('/', (req, res) => {
  const newAuthor = {
    id: authors.length + 1,
    name: req.body.name,
    nationality: req.body.nationality,
    born: req.body.born,
  };
  authors.push(newAuthor);
  res.status(201).json(newAuthor);
});

// PUT - Update an author
router.put('/:id', (req, res) => {
  const author = authors.find(a => a.id === parseInt(req.params.id));
  if (!author) return res.status(404).json({ message: 'Author not found' });

  author.name = req.body.name || author.name;
  author.nationality = req.body.nationality || author.nationality;
  author.born = req.body.born || author.born;

  res.json(author);
});

// DELETE - Remove an author
router.delete('/:id', (req, res) => {
  const updatedAuthors = authors.filter(a => a.id !== parseInt(req.params.id));
  if (updatedAuthors.length === authors.length) {
    return res.status(404).json({ message: 'Author not found' });
  }
  authors = updatedAuthors;
  res.json({ message: 'Author deleted successfully' });
});

module.exports = router;