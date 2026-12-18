
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const { initializeGridFS } = require('./config/gridfs')

const authRoutes = require('./routes/authRoutes')
const studentRoutes = require('./routes/studentRoutes')
const settingsRoutes = require('./routes/settingsRoutes')
const announcementRoutes = require('./routes/announcementRoutes')
const serviceRequestRoutes = require('./routes/serviceRequestRoutes')
const notificationRoutes = require('./routes/notificationRoutes')
const courseRoutes = require('./routes/courseRoutes')
const enrollmentRoutes = require('./routes/enrollmentRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/students', studentRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/requests', serviceRequestRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/enrollments', enrollmentRoutes)

// Test API route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'EduManage API is running successfully!',
  })
})

// Start server after database connects
const startServer = async () => {
  try {
    await connectDB()

    // Initialize MongoDB GridFS
    initializeGridFS()

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`EduManage server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()
