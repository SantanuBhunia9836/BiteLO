const express = require('express');
const router = express.Router();
const Food = require('../models/Food');
const { protect, admin } = require('../middleware/authMiddleware');

// @route   GET /api/foods
// @desc    Get all foods
// @access  Public
router.get('/', async (req, res) => {
  try {
    const foods = await Food.find({});
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/foods/:id
// @desc    Get single food by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/foods/category/:category
// @desc    Get foods by category
// @access  Public
router.get('/category/:category', async (req, res) => {
  try {
    const foods = await Food.find({ category: req.params.category });
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/foods
// @desc    Create a food
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  try {
    const food = new Food(req.body);
    const createdFood = await food.save();
    res.status(201).json(createdFood);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/foods/:id
// @desc    Update a food
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    
    Object.keys(req.body).forEach(key => {
      food[key] = req.body[key];
    });
    
    const updatedFood = await food.save();
    res.json(updatedFood);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/foods/:id
// @desc    Delete a food
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    
    await Food.deleteOne({ _id: req.params.id });
    res.json({ message: 'Food removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/foods/:id/reviews
// @desc    Create a review
// @access  Private
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    const food = await Food.findById(req.params.id);
    
    if (!food) {
      return res.status(404).json({ message: 'Food not found' });
    }
    
    // Check if user already reviewed this food
    const alreadyReviewed = food.reviews.find(
      review => review.user.toString() === req.user._id.toString()
    );
    
    if (alreadyReviewed) {
      return res.status(400).json({ message: 'Food already reviewed' });
    }
    
    const review = {
      name: req.user.name,
      rating: Number(rating),
      comment,
      user: req.user._id,
    };
    
    food.reviews.push(review);
    food.numReviews = food.reviews.length;
    food.rating = food.reviews.reduce((acc, item) => item.rating + acc, 0) / food.reviews.length;
    
    await food.save();
    res.status(201).json({ message: 'Review added' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 