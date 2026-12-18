
const ServiceRequest = require('../models/ServiceRequest')
const Notification = require('../models/Notification')

// Student: Submit a service request
const createRequest = async (req, res) => {
  try {
    const { title, category, message } = req.body

    if (!title || !category || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields',
      })
    }

    const request = await ServiceRequest.create({
      student: req.user.id,
      title,
      category,
      message,
    })

    res.status(201).json({
      success: true,
      message: 'Request submitted successfully',
      request,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Student: Get their own requests
const getMyRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find({
      student: req.user.id,
    }).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      requests,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin: Get all student requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find()
      .populate('student', 'fullName email course')
      .sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      requests,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Admin: Update request status and reply
const respondToRequest = async (req, res) => {
  try {
    const { status, adminReply } = req.body

    const allowedStatuses = ['Pending', 'In Progress', 'Resolved']

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid request status',
      })
    }

    const request = await ServiceRequest.findById(req.params.id)

    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Service request not found',
      })
    }

    const statusChanged = status && status !== request.status
    const replyAdded =
      adminReply !== undefined &&
      adminReply.trim() !== '' &&
      adminReply !== request.adminReply

    if (status) request.status = status
    if (adminReply !== undefined) request.adminReply = adminReply

    await request.save()

    // Notify the student when the admin replies or changes status
    if (statusChanged || replyAdded) {
      let notificationMessage = ''

      if (statusChanged && replyAdded) {
        notificationMessage = `Your request "${request.title}" has been updated to ${request.status}. The admin also sent you a reply.`
      } else if (statusChanged) {
        notificationMessage = `Your request "${request.title}" is now ${request.status}.`
      } else {
        notificationMessage = `The admin has replied to your request "${request.title}".`
      }

      await Notification.create({
        recipient: request.student,
        title: 'Service Request Update',
        message: notificationMessage,
        type: 'Request',
        link: '/requests',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Request updated successfully',
      request,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  respondToRequest,
}
