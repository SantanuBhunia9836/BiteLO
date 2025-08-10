const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/foodix')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB', err));

// Sample users
const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'john123',
    role: 'user'
  }
];

// Sample products (using the same data from your frontend)
const products = [
  {
    name: 'Deluxe Burger',
    description: 'Juicy beef patty with cheese, lettuce, tomato, and special sauce on a brioche bun',
    price: 12.99,
    category: 'burgers',
    image: '/images/image1.cb8ed7799022452091c0.png',
    rating: 4.8,
    popular: true,
    stockQuantity: 50
  },
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, fresh mozzarella, and basil',
    price: 14.99,
    category: 'pizza',
    image: '/images/image2.8e56893aa2c3dfdefd90.png',
    rating: 4.7,
    popular: true,
    stockQuantity: 30
  },
  {
    name: 'Chicken Caesar Salad',
    description: 'Crisp romaine lettuce with grilled chicken, parmesan cheese, and Caesar dressing',
    price: 10.99,
    category: 'salads',
    image: '/images/image3.a3347c76f3ec9badb9bc.png',
    rating: 4.5,
    popular: false,
    stockQuantity: 40
  },
  {
    name: 'Vegetable Stir Fry',
    description: 'Fresh vegetables stir-fried in a savory sauce served with steamed rice',
    price: 11.99,
    category: 'asian',
    image: '/images/image4.248b95b2c944e90b5e82.png',
    rating: 4.6,
    popular: true,
    stockQuantity: 25
  },
  {
    name: 'Chocolate Brownie Sundae',
    description: 'Warm chocolate brownie topped with vanilla ice cream and chocolate sauce',
    price: 7.99,
    category: 'desserts',
    image: '/images/image5.7f82f5f5ca391983b37c.png',
    rating: 4.9,
    popular: true,
    stockQuantity: 60
  },
  {
    name: 'Spicy Chicken Wings',
    description: 'Crispy chicken wings tossed in spicy buffalo sauce served with blue cheese dip',
    price: 13.99,
    category: 'appetizers',
    image: '/images/image6.c41d1ebc05164ec26697.png',
    rating: 4.7,
    popular: true,
    stockQuantity: 45
  },
  {
    name: 'Veggie Wrap',
    description: 'Fresh vegetables, hummus, and feta cheese wrapped in a spinach tortilla',
    price: 9.99,
    category: 'sandwiches',
    image: '/images/image7.f30949a87ab44693a9f0.png',
    rating: 4.4,
    popular: false,
    stockQuantity: 35
  },
  {
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta with creamy egg sauce, pancetta, and parmesan cheese',
    price: 15.99,
    category: 'pasta',
    image: '/images/image8.026e826a23193aeb1c6d.png',
    rating: 4.8,
    popular: true,
    stockQuantity: 20
  },
  {
    name: 'Fish Tacos',
    description: 'Grilled fish with cabbage slaw, avocado, and chipotle mayo in soft corn tortillas',
    price: 12.99,
    category: 'mexican',
    image: '/images/image9.a6afbd9825547ba943cb.png',
    rating: 4.6,
    popular: true,
    stockQuantity: 30
  },
  {
    name: 'Strawberry Smoothie',
    description: 'Refreshing blend of strawberries, banana, and yogurt',
    price: 5.99,
    category: 'drinks',
    image: '/images/image10.cb4f21dc4b5f350aee1d.png',
    rating: 4.5,
    popular: false,
    stockQuantity: 70
  },
  {
    name: 'BBQ Ribs',
    description: 'Slow-cooked pork ribs glazed with BBQ sauce served with coleslaw and fries',
    price: 18.99,
    category: 'bbq',
    image: '/images/image11.a97611a97cedd23fd857.png',
    rating: 4.9,
    popular: true,
    stockQuantity: 15
  },
  {
    name: 'Mushroom Risotto',
    description: 'Creamy Italian rice dish with mushrooms, parmesan, and herbs',
    price: 14.99,
    category: 'italian',
    image: '/images/image12.20473891dba05812f142.png',
    rating: 4.7,
    popular: false,
    stockQuantity: 20
  }
];

// Import data into DB
const importData = async () => {
  try {
    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();

    // Import users
    const createdUsers = await User.create(users);
    console.log('Users imported!');

    // Import products
    await Product.create(products);
    console.log('Products imported!');

    console.log('Data Import Success');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

// Delete data from DB
const destroyData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error}`);
    process.exit(1);
  }
};

// Check command line argument to determine action
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
} 