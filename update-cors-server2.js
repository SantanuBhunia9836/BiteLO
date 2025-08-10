const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');

dotenv.config();

const app = express();

// CORS Configuration - more permissive for troubleshooting
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  
  next();
});

// Middleware
app.use(express.json());

// Log all requests for debugging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// MongoDB Connection
mongoose.connect('mongodb://admin:password@foodix-mongo:27017/foodix?authSource=admin', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('MongoDB connection error:', err));

// Test endpoints
app.get('/api/test', (req, res) => {
  console.log('Test endpoint called');
  res.json({ message: 'Backend server is running!' });
});

app.get('/api/test/connection', (req, res) => {
  console.log('Connection test endpoint called');
  res.json({
    success: true,
    message: 'Backend API is connected',
    serverTime: new Date(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/test/database', (req, res) => {
  console.log('Database test endpoint called');
  try {
    // Check MongoDB connection state
    const dbState = mongoose.connection.readyState;
    let status;
    let message;

    switch (dbState) {
      case 0:
        status = false;
        message = 'MongoDB disconnected';
        break;
      case 1:
        status = true;
        message = 'MongoDB connected';
        break;
      case 2:
        status = false;
        message = 'MongoDB connecting';
        break;
      case 3:
        status = false;
        message = 'MongoDB disconnecting';
        break;
      default:
        status = false;
        message = 'Unknown MongoDB state';
    }

    return res.json({
      success: status,
      message,
      state: dbState
    });
  } catch (error) {
    console.error('Database test error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 