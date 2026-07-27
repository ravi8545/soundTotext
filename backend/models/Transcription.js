const mongoose = require('mongoose');

const transcriptionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Text is required'],
      trim: true,
    },
    language: {
      type: String,
      default: 'hi-IN',
      enum: ['hi-IN', 'en-IN', 'en-US', 'bn-IN', 'ta-IN', 'te-IN', 'mr-IN', 'gu-IN'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Transcription', transcriptionSchema);
