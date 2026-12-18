
const mongoose = require('mongoose')
const { GridFSBucket } = require('mongodb')

let bucket

const initializeGridFS = () => {
  const db = mongoose.connection.db

  if (!db) {
    throw new Error('MongoDB connection is not ready.')
  }

  bucket = new GridFSBucket(db, {
    bucketName: 'logos',
  })

  console.log('GridFS initialized successfully')
}

const getGridFSBucket = () => {
  if (!bucket) {
    throw new Error('GridFS has not been initialized.')
  }

  return bucket
}

module.exports = {
  initializeGridFS,
  getGridFSBucket,
}
