const express = require('express');
const router = express.Router();
const {
  createTranscription,
  getTranscriptions,
  deleteTranscription,
  clearTranscriptions,
} = require('../controllers/transcriptionController');

// POST /api/transcriptions     - Save new transcription
// GET  /api/transcriptions     - Get all transcriptions
// DELETE /api/transcriptions   - Clear all transcriptions
router.route('/').post(createTranscription).get(getTranscriptions).delete(clearTranscriptions);

// DELETE /api/transcriptions/:id - Delete single transcription
router.route('/:id').delete(deleteTranscription);

module.exports = router;
