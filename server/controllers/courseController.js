
const Course = require('../models/Course')

// Admin: Create a course
const createCourse = async (req, res) => {
  try {
    const {
      courseCode,
      title,
      description,
      department,
      level,
      semester,
      creditUnits,
      instructor,
    } = req.body

    if (
      !courseCode ||
      !title ||
      !description ||
      !department ||
      !level ||
      !semester ||
      !creditUnits ||
      !instructor
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields',
      })
    }

    const existingCourse = await Course.findOne({
      courseCode: courseCode.toUpperCase(),
    })

    if (existingCourse) {
      return res.status(400).json({
        success: false,
        message: 'Course code already exists',
      })
    }

    const course = await Course.create({
      courseCode,
      title,
      description,
      department,
      level,
      semester,
      creditUnits,
      instructor,
      createdBy: req.user.id,
    })

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      course,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin and Students: Get all courses
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      courses,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin and Students: Get one course
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      })
    }

    res.status(200).json({
      success: true,
      course,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin: Update a course
const updateCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Course updated successfully',
      course,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin: Delete a course
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id)

    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Course deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
}
