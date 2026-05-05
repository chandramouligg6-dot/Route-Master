// Import express
const express = require('express');
const app = express();

// Import your route files
const bookRoutes = require('./routes/books');
const authorRoutes = require('./routes/authors');

// This line lets Express understand JSON in request bodies
app.use(express.json());

// Register the routes
app.use('/api/books', bookRoutes);
app.use('/api/authors', authorRoutes);

// Start the server on port 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});