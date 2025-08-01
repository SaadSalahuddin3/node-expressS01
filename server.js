// server.js
const express = require('express');
const app = express();

// Set the port
// const PORT = 3000

// Routes

// GET /home → Respond with HTML
app.get('/home', (req, res) => {
  res.status(200).send('<h1>Welcome to Home Page</h1>');
});

// GET /aboutus → Respond with JSON
app.get('/aboutus', (req, res) => {
  res.status(200).json({ message: "Welcome to About Us" });
});

// GET /contactus → Respond with dummy contact details
app.get('/contactus', (req, res) => {
  res.status(200).json({
    phone: "+1-123-456-7890",
    email: "contact@example.com",
    address: "123 Main Street, Cityville"
  });
});

// Handle undefined routes
app.use((req, res) => {
  res.status(404).send('404 Not Found');
});

// Start the server
app.listen(3000, () => {
  console.log(`Server is running on http://localhost`);
});
