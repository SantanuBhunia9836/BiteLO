const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define User schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create User model
const User = mongoose.model('User', userSchema);

// Connect to MongoDB
mongoose.connect('mongodb://admin:password@foodix-mongo:27017/foodix?authSource=admin', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  createTestUsers();
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Create test users
async function createTestUsers() {
  try {
    // Check if admin user already exists
    const adminExists = await User.findOne({ email: 'admin@foodix.com' });
    if (!adminExists) {
      // Create admin user
      const adminPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin User',
        email: 'admin@foodix.com',
        password: adminPassword,
        role: 'admin'
      });
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }

    // Check if test user already exists
    const testUserExists = await User.findOne({ email: 'user@foodix.com' });
    if (!testUserExists) {
      // Create test user
      const userPassword = await bcrypt.hash('user123', 10);
      await User.create({
        name: 'Test User',
        email: 'user@foodix.com',
        password: userPassword,
        role: 'user'
      });
      console.log('Test user created successfully');
    } else {
      console.log('Test user already exists');
    }

    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('Error creating test users:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
} 