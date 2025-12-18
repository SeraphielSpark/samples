// backend.js

// Import Express
const express = require('express');
const path = require('path');

// Initialize app
const app = express();

// Define the port
const PORT = process.env.PORT || 3000;

// Serve static files from public_html
app.use(express.static(path.join(__dirname, 'public_html')));

// Route for root URL to serve index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public_html', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
