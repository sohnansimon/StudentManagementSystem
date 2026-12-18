
require('dotenv').config()

const mongoose = require('mongoose')
const connectDB = require('./config/db')
const User = require('./models/Users')

const seedAdmin = async () => {
  try {
    if (!process.env.ADMIN_NAME || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
      throw new Error(
        'Please provide ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in your .env file.'
      )
    }

    await connectDB()

    const existingUser = await User.findOne({
      email: process.env.ADMIN_EMAIL.toLowerCase(),
    })

    if (existingUser) {
      console.log('An account with this email already exists. No new admin was created.')
      return
    }

    const admin = await User.create({
      fullName: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'Admin',
    })

    console.log('Admin account created successfully!')
    console.log(`Admin email: ${admin.email}`)
  } catch (error) {
    console.error('Admin creation failed:', error.message)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect()
  }
}

seedAdmin()
