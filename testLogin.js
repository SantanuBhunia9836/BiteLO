const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

// Define User model directly in this script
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

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/foodix', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('Connected to MongoDB');
  
  try {
    // Test login
    const email = 'admin@example.com';
    const password = '1234567';
    
    console.log(`Testing login for ${email} with password ${password}`);
    
    // Find user
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log('User not found!');
      return;
    }
    
    console.log('User found:', {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      passwordHash: user.password
    });
    
    // Test password
    const isMatch = await user.comparePassword(password);
    console.log('Password match:', isMatch);
    
    // Create a new password hash for comparison
    const salt = await bcrypt.genSalt(10);
    const newHash = await bcrypt.hash(password, salt);
    console.log('New hash for same password:', newHash);
    
    // Compare the new hash with the stored password directly
    const directCompare = await bcrypt.compare(password, user.password);
    console.log('Direct bcrypt compare result:', directCompare);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
}); 