
const express = require('express')
const router = express.Router()

const {
  createAnnouncement,
  getAnnouncements,
} = require('../controllers/announcementController')

const { protect, adminOnly } = require('../middleware/authMiddleware')

// Admin creates announcements
router.post('/', protect, adminOnly, createAnnouncement)

// Admin and students view announcements
router.get('/', protect, getAnnouncements)

module.exports = router
