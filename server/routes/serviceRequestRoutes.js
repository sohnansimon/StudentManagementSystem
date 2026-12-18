
const express = require('express')
const router = express.Router()

const {
  createRequest,
  getMyRequests,
  getAllRequests,
  respondToRequest,
} = require('../controllers/serviceRequestController')

const { protect, adminOnly } = require('../middleware/authMiddleware')

// Student routes
router.post('/', protect, createRequest)
router.get('/my-requests', protect, getMyRequests)

// Admin routes
router.get('/', protect, adminOnly, getAllRequests)
router.put('/:id', protect, adminOnly, respondToRequest)

module.exports = router
