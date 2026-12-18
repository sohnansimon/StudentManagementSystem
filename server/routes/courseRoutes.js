
const express = require('express')
const router = express.Router()

const {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require('../controllers/courseController')

const {
  protect,
  adminOnly,
} = require('../middleware/authMiddleware')

// Admin: Create a course
router.post('/', protect, adminOnly, createCourse)

// Admin and Students: Get all courses
router.get('/', protect, getCourses)

// Admin and Students: Get one course
router.get('/:id', protect, getCourseById)

// Admin: Update a course
router.put('/:id', protect, adminOnly, updateCourse)

// Admin: Delete a course
router.delete('/:id', protect, adminOnly, deleteCourse)

module.exports = router
