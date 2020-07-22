const mongoose = require('mongoose')

const TutorPostSchema = new mongoose.Schema({
  googleId: {
    type: String,
    required: true,
  },
  availableStart: {
    type: Date,
  },
  availableEnd: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

module.exports = mongoose.model('TutorPost', TutorPostSchema)
