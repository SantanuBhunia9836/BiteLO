const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');

dotenv.config();

// Connect to MongoDB directly
mongoose.connect('mongodb://127.0.0.1:27017/foodix', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('Connected to MongoDB');
  
  try {
    // Get the users collection
    const db = mongoose.connection.db;
    const usersCollection = db.collection('users');
    
    // Find the admin user
    const adminUser = await usersCollection.findOne({ email: 'admin@example.com' });
    
    if (!adminUser) {
      console.log('Admin user not found!');
      return;
    }
    
    console.log('Found admin user:', {
      id: adminUser._id,
      name: adminUser.name,
      email: adminUser.email,
      currentPassword: adminUser.password
    });
    
    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('1234567', salt);
    
    // Update the user with the hashed password
    const result = await usersCollection.updateOne(
      { email: 'admin@example.com' },
      { $set: { password: hashedPassword } }
    );
    
    console.log('Update result:', result);
    console.log('New hashed password:', hashedPassword);
    
    // Verify the update
    const updatedUser = await usersCollection.findOne({ email: 'admin@example.com' });
    console.log('Updated user password:', updatedUser.password);
    
    // Test the password
    const isMatch = await bcrypt.compare('1234567', updatedUser.password);
    console.log('Password match test:', isMatch);
    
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