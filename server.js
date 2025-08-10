const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const bodyParser = require('body-parser');

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const foodRoutes = require('./routes/foodRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const contactRoutes = require('./routes/contactRoutes');

// Import middleware
const { errorHandler } = require('./middleware/errorMiddleware');
const { protect } = require('./middleware/authMiddleware');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.ALLOWED_ORIGINS?.split(',') || 'https://foodix.com' 
    : ['http://localhost:3000', 'http://localhost:5173'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true,
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/foodix', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 30000,
  socketTimeoutMS: 45000,
  family: 4
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/foods', foodRoutes);
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/contact', contactRoutes);

// Test routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend server is running!' });
});

app.get('/api/test/connection', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is connected',
    serverTime: new Date(),
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/api/test/database', (req, res) => {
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

// Serve static files from the React build folder
app.use(express.static(path.join(__dirname, 'foodix/build')));

// Admin login page - direct access via localhost:5000/admin/login
app.get('/admin/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-login.html'));
});

// Admin dashboard page - direct access via localhost:5000/admin/dashboard
app.get('/admin/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin-dashboard.html'));
});

// Admin dashboard redirect
app.get('/admin', (req, res) => {
  res.redirect('/admin/login');
});

// Handle any requests that don't match the above
// This must be after API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'foodix/build', 'index.html'));
});

// Error handling middleware
app.use(errorHandler);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 