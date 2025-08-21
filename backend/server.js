// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// --- Middlewares
app.use(cors());
app.use(express.json()); // for parsing application/json

// --- Connect to MongoDB
connectDB();

// --- Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/hijabs', require('./routes/hijabRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));

// --- Simple health check
app.get('/', (req, res) => {
  res.send('Hijab API is running');
});

// --- 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// --- Global error handler (basic)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

// --- Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
