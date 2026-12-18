
const express = require('express')
const router = express.Router()

const {
  enrollInCourse,
  getMyEnrollments,
  getAllEnrollments,
  cancelEnrollment,
  updateEnrollmentStatus,
} = require('../controllers/enrollmentController')

const {
  protect,
  adminOnly,
} = require('../middleware/authMiddleware')

// Student routes
router.post('/', protect, enrollInCourse)
router.get('/my-enrollments', protect, getMyEnrollments)
router.delete('/:id', protect, cancelEnrollment)

// Admin routes
router.get('/', protect, adminOnly, getAllEnrollments)
router.put('/:id/status', protect, adminOnly, updateEnrollmentStatus)

module.exports = router
