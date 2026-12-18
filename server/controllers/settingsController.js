
const Settings = require('../models/Settings')
const { getGridFSBucket } = require('../config/gridfs')
const mongoose = require('mongoose')

// Get website settings
const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne()

    if (!settings) {
      settings = await Settings.create({ logoUrl: '' })
    }

    res.status(200).json({
      success: true,
      settings,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Display logo from MongoDB GridFS
const getLogo = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid logo ID.',
      })
    }

    const bucket = getGridFSBucket()
    const logoId = new mongoose.Types.ObjectId(req.params.id)

    const files = await bucket.find({ _id: logoId }).toArray()

    if (!files.length) {
      return res.status(404).json({
        success: false,
        message: 'Logo not found.',
      })
    }

    res.set('Content-Type', files[0].metadata?.contentType || 'image/png')
    res.set('Cache-Control', 'no-cache')

    const downloadStream = bucket.openDownloadStream(logoId)

    downloadStream.on('error', (error) => {
      console.error('Logo download failed:', error)

      if (!res.headersSent) {
        res.status(500).end('Unable to display logo.')
      } else {
        res.destroy(error)
      }
    })

    downloadStream.pipe(res)
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Upload website logo to MongoDB GridFS
const updateLogo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please select a logo image.',
      })
    }

    const bucket = getGridFSBucket()
    let settings = await Settings.findOne()

    if (!settings) {
      settings = new Settings()
    }

    const previousLogoId = settings.logoUrl

    const uploadStream = bucket.openUploadStream(
      `edumanage-logo-${Date.now()}`,
      {
        metadata: {
          contentType: req.file.mimetype,
        },
      }
    )

    uploadStream.on('error', (error) => {
      console.error('Logo upload failed:', error)

      if (!res.headersSent) {
        res.status(500).json({
          success: false,
          message: 'Logo upload failed.',
        })
      }
    })

    uploadStream.on('finish', async () => {
      try {
        settings.logoUrl = uploadStream.id.toString()
        await settings.save()

        // Delete previous logo after the new logo is saved
        if (previousLogoId && mongoose.Types.ObjectId.isValid(previousLogoId)) {
          await bucket.delete(
            new mongoose.Types.ObjectId(previousLogoId)
          ).catch((error) => {
            console.log('Previous logo cleanup failed:', error.message)
          })
        }

        res.status(200).json({
          success: true,
          message: 'Website logo updated successfully.',
          logoId: settings.logoUrl,
        })
      } catch (error) {
        await bucket.delete(uploadStream.id).catch(() => {})

        res.status(500).json({
          success: false,
          message: error.message,
        })
      }
    })

    uploadStream.end(req.file.buffer)
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

module.exports = {
  getSettings,
  getLogo,
  updateLogo,
}
