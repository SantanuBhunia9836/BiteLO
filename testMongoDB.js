const mongoose = require('mongoose');

console.log('Starting MongoDB connection test...');
console.log('Node.js version:', process.version);
console.log('Mongoose version:', mongoose.version);

// Connection options
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  family: 4 // Force IPv4
};

// Try to connect
mongoose.connect('mongodb://127.0.0.1:27017/foodix', options)
  .then(() => {
    console.log('✅ Successfully connected to MongoDB!');
    console.log('Connection state:', mongoose.connection.readyState);
    
    // Check if we can perform a simple query
    return mongoose.connection.db.admin().ping();
  })
  .then(() => {
    console.log('✅ Successfully pinged the database!');
    console.log('All tests passed. Your MongoDB connection is working properly.');
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    if (err.name === 'MongoServerSelectionError') {
      console.error('This usually means MongoDB is not running or is not accessible.');
      console.error('Please make sure MongoDB is running on your system.');
    }
  })
  .finally(() => {
    // Close connection
    mongoose.connection.close();
    console.log('Test completed. Connection closed.');
  }); 