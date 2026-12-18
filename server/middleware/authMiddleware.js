
const jwt = require('jsonwebtoken')
const User = require('../models/Users')

const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Please log in.',
      })
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Account not found.',
      })
    }

    req.user = user

    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired login session.',
    })
  }
}

// Admin-only access
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'Admin') {
    return next()
  }

  return res.status(403).json({
    success: false,
    message: 'Access denied. Admin only.',
  })
}

module.exports = {
  protect,
  adminOnly,
}
