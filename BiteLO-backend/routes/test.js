const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

/**
 * @route   GET /api/test/connection
 * @desc    Test API connection
 * @access  Public
 */
router.get('/connection', (req, res) => {
  try {
    return res.json({
      success: true,
      message: 'Backend API is connected',
      serverTime: new Date()
    });
  } catch (error) {
    console.error('Connection test error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

/**
 * @route   GET /api/test/database
 * @desc    Test database connection
 * @access  Public
 */
router.get('/database', (req, res) => {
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

module.exports = router; 