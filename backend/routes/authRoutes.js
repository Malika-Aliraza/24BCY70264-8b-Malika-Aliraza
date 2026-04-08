const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
// @desc    Register a new user
router.post('/register', register);

// @route   POST /api/auth/login
// @desc    Login user and get token
router.post('/login', login);

// @route   GET /api/protected
// @desc    Protected route example
router.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: 'Access granted to protected route!',
    user: req.user
  });
});

module.exports = router;
