// Create admin user
db.createUser({
  user: 'foodix_admin',
  pwd: 'secure_password',
  roles: [
    { role: 'readWrite', db: 'foodix' },
    { role: 'dbAdmin', db: 'foodix' }
  ]
});

// Switch to foodix database
db = db.getSiblingDB('foodix');

// Create collections
db.createCollection('users');
db.createCollection('foods');
db.createCollection('orders');
db.createCollection('contacts');

// Create admin user in the application
db.users.insertOne({
  name: 'Admin User',
  email: 'admin@foodix.com',
  password: '$2a$10$XQWNm6uWGzLNQEH9MRV.6.cqRkJ9L7C7A6bIVx7eODW0PV.ztMgFm', // hashed 'admin123'
  isAdmin: true,
  phone: '555-123-4567',
  createdAt: new Date(),
  updatedAt: new Date()
});

// Create sample food items
db.foods.insertMany([
  {
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato sauce, mozzarella, and basil',
    price: 9.99,
    category: 'pizza',
    image: 'https://source.unsplash.com/900x600/?pizza',
    isAvailable: true,
    rating: 4.5,
    numReviews: 12,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Chicken Burger',
    description: 'Juicy chicken burger with lettuce, tomato, and special sauce',
    price: 7.99,
    category: 'burger',
    image: 'https://source.unsplash.com/900x600/?burger',
    isAvailable: true,
    rating: 4.2,
    numReviews: 8,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce, croutons, parmesan cheese with Caesar dressing',
    price: 6.99,
    category: 'salad',
    image: 'https://source.unsplash.com/900x600/?salad',
    isAvailable: true,
    rating: 4.0,
    numReviews: 6,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]); 