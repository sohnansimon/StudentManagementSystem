
const express = require('express')
const multer = require('multer')
const router = express.Router()

const {
  getSettings,
  getLogo,
  updateLogo,
} = require('../controllers/settingsController')

const { protect } = require('../middleware/authMiddleware')

// Store uploaded image temporarily in memory
const storage = multer.memoryStorage()

// Allow only PNG, JPG, JPEG and WEBP images
const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'image/png',
    'image/jpeg',
    'image/webp',
  ]

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only PNG, JPG, JPEG and WEBP images are allowed.'))
  }
}

// Configure Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024,
  },
})

// Admin permission
const adminOnly = (req, res, next) => {
  if (!req.user || req.user.role !== 'Admin') {
    return res.status(403).json({
      success: false,
      message: 'Access denied. Admin only.',
    })
  }

  next()
}

// Public routes
router.get('/', getSettings)
router.get('/logo/:id', getLogo)

// Admin-only upload route
router.put(
  '/logo',
  protect,
  adminOnly,
  upload.single('logo'),
  updateLogo
)

module.exports = router
