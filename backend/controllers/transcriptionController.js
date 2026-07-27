const Transcription = require('../models/Transcription');

// In-memory fallback storage
let memoryStore = [];

// @desc    Save a new transcription
// @route   POST /api/transcriptions
const createTranscription = async (req, res) => {
  try {
    const { text, language } = req.body;

    if (!text || text.trim() === '') {
      return res.status(400).json({ success: false, message: 'Text is required' });
    }

    // Try MongoDB first, fallback to memory
    try {
      const transcription = await Transcription.create({
        text: text.trim(),
        language: language || 'hi-IN',
      });

      console.log(`📝 Saved: "${transcription.text.substring(0, 50)}..."`);
      return res.status(201).json({ success: true, data: transcription });
    } catch (dbError) {
      // Fallback to memory
      const entry = {
        _id: Date.now().toString(),
        text: text.trim(),
        language: language || 'hi-IN',
        createdAt: new Date().toISOString(),
      };
      memoryStore.unshift(entry);
      console.log(`📝 Saved (memory): "${entry.text.substring(0, 50)}..."`);
      return res.status(201).json({ success: true, data: entry });
    }
  } catch (error) {
    console.error('Create error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get all transcriptions
// @route   GET /api/transcriptions
const getTranscriptions = async (req, res) => {
  try {
    try {
      const transcriptions = await Transcription.find().sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, count: transcriptions.length, data: transcriptions });
    } catch (dbError) {
      // Fallback to memory
      return res.json({ success: true, count: memoryStore.length, data: memoryStore });
    }
  } catch (error) {
    console.error('Fetch error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Delete a transcription by ID
// @route   DELETE /api/transcriptions/:id
const deleteTranscription = async (req, res) => {
  try {
    try {
      const transcription = await Transcription.findByIdAndDelete(req.params.id);
      if (!transcription) {
        return res.status(404).json({ success: false, message: 'Not found' });
      }
      return res.json({ success: true, message: 'Deleted' });
    } catch (dbError) {
      memoryStore = memoryStore.filter((item) => item._id !== req.params.id);
      return res.json({ success: true, message: 'Deleted' });
    }
  } catch (error) {
    console.error('Delete error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Clear all transcriptions
// @route   DELETE /api/transcriptions
const clearTranscriptions = async (req, res) => {
  try {
    try {
      await Transcription.deleteMany({});
    } catch (dbError) {
      memoryStore = [];
    }
    res.json({ success: true, message: 'All transcriptions cleared' });
  } catch (error) {
    console.error('Clear error:', error.message);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = {
  createTranscription,
  getTranscriptions,
  deleteTranscription,
  clearTranscriptions,
};
