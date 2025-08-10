const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://admin:password@foodix-mongo:27017/foodix?authSource=admin', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('MongoDB connection error:', err));

// Test endpoints
app.get('/api/test/connection', (req, res) => {
  res.json({ 
    message: 'Backend connection successful', 
    serverTime: new Date().toISOString() 
  });
});

app.get('/api/test/database', async (req, res) => {
  try {
    // Check MongoDB connection
    const dbStatus = mongoose.connection.readyState;
    
    // 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
    let statusMessage;
    switch(dbStatus) {
      case 0:
        statusMessage = 'Disconnected';
        break;
      case 1:
        statusMessage = 'Connected to MongoDB';
        break;
      case 2:
        statusMessage = 'Connecting to MongoDB...';
        break;
      case 3:
        statusMessage = 'Disconnecting from MongoDB...';
        break;
      default:
        statusMessage = 'Unknown connection state';
    }
    
    // Get database stats
    const stats = dbStatus === 1 ? await mongoose.connection.db.stats() : null;
    
    res.json({
      message: statusMessage,
      connected: dbStatus === 1,
      stats: stats ? {
        collections: stats.collections,
        documents: stats.objects,
        dataSize: `${(stats.dataSize / 1024).toFixed(2)} KB`,
        indexes: stats.indexes
      } : null
    });
  } catch (error) {
    res.status(500).json({ 
      message: 'Database connection test failed', 
      error: error.message 
    });
  }
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 