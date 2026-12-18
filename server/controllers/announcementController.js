
const Announcement = require('../models/Announcement')
const Notification = require('../models/Notification')
const User = require('../models/Users')

// Admin: Create announcement
const createAnnouncement = async (req, res) => {
  try {
    const { title, message } = req.body

    if (!title || !message) {
      return res.status(400).json({
        success: false,
        message: 'Title and message are required',
      })
    }

    const announcement = await Announcement.create({
      title,
      message,
      postedBy: req.user.id,
    })

    // Find all registered students
    const students = await User.find({ role: 'Student' }).select('_id')

    // Create a notification for every student
    if (students.length > 0) {
      const notifications = students.map((student) => ({
        recipient: student._id,
        title: 'New Announcement',
        message: `A new announcement has been posted: ${title}`,
        type: 'Announcement',
        link: '/announcements',
      }))

      await Notification.insertMany(notifications)
    }

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      announcement,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin and Students: Get all announcements
const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .populate('postedBy', 'fullName')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      announcements,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createAnnouncement,
  getAnnouncements,
}
