
const Enrollment = require('../models/Enrollment')
const Course = require('../models/Course')

// Student enrolls in a course
const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body

    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a course ID.',
      })
    }

    const course = await Course.findById(courseId)

    if (!course || !course.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Course not found or unavailable.',
      })
    }

    const existingEnrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    })

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course.',
      })
    }

    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: courseId,
    })

    res.status(201).json({
      success: true,
      message: 'You have successfully enrolled in this course.',
      enrollment,
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course.',
      })
    }

    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Student views their enrolled courses
const getMyEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      student: req.user.id,
    })
      .populate('course')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin views all enrollments
const getAllEnrollments = async (req, res) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('student', 'fullName email')
      .populate('course', 'courseCode title department level creditUnits')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: enrollments.length,
      enrollments,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin updates enrollment status
const updateEnrollmentStatus = async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = ['Enrolled', 'Completed', 'Dropped']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid enrollment status.',
      })
    }

    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('student', 'fullName email')
      .populate('course', 'courseCode title department level creditUnits')

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Enrollment status updated successfully.',
      enrollment,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Student cancels their enrollment
const cancelEnrollment = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOneAndDelete({
      _id: req.params.id,
      student: req.user.id,
    })

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Enrollment cancelled successfully.',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  enrollInCourse,
  getMyEnrollments,
  getAllEnrollments,
  updateEnrollmentStatus,
  cancelEnrollment,
}
