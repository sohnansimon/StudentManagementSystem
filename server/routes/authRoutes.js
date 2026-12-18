
const express = require('express')
const router = express.Router()

const {
  register,
  login,
  updateProfile,
} = require('../controllers/authController')

const { protect } = require('../middleware/authMiddleware')

// Check imported functions
console.log('Auth route handlers:')
console.log('Register:', typeof register)
console.log('Login:', typeof login)
console.log('Update Profile:', typeof updateProfile)
console.log('Protect:', typeof protect)

// Public routes
router.post('/register', register)
router.post('/login', login)

// Protected route
router.put('/profile', protect, updateProfile)

module.exports = router
