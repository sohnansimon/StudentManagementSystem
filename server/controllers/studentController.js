
const Student = require('../models/Student')
const User = require('../models/Users')

// Get all students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 })

    res.json({ success: true, students })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get one student
const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      })
    }

    res.json({ success: true, student })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Add student
const addStudent = async (req, res) => {
  try {
    const studentData = {
      ...req.body,
      email: req.body.email?.toLowerCase().trim(),
    }

    const student = await Student.create(studentData)

    // Create a corresponding login account if one doesn't exist
    const existingUser = await User.findOne({ email: student.email })

    if (!existingUser) {
      // No password is supplied here, so the student must register
      // separately before being able to log in.
    }

    res.status(201).json({
      success: true,
      message: 'Student added successfully.',
      student,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Update student
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      })
    }

    const updates = { ...req.body }

    if (updates.email) {
      updates.email = updates.email.toLowerCase().trim()
    }

    // Update student record
    Object.assign(student, updates)
    await student.save()

    // Synchronize corresponding login account
    const userUpdates = {}

    if (updates.name !== undefined) {
      userUpdates.fullName = updates.name
    }

    if (updates.email !== undefined) {
      userUpdates.email = updates.email
    }

    if (updates.phone !== undefined) {
      userUpdates.phone = updates.phone
    }

    if (updates.course !== undefined) {
      userUpdates.course = updates.course
    }

    if (Object.keys(userUpdates).length > 0) {
      await User.findOneAndUpdate(
        { email: req.body.previousEmail || student.email },
        userUpdates,
        { new: true, runValidators: true }
      )
    }

    res.json({
      success: true,
      message: 'Student updated successfully.',
      student,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete student
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id)

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      })
    }

    await User.findOneAndDelete({ email: student.email })
    await student.deleteOne()

    res.json({
      success: true,
      message: 'Student and linked login account deleted successfully.',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getStudents,
  getStudent,
  addStudent,
  updateStudent,
  deleteStudent,
}
