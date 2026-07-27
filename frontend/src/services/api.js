const API_BASE = 'http://localhost:5000/api';

export const api = {
  // Save a new transcription
  async saveTranscription(text, language) {
    const response = await fetch(`${API_BASE}/transcriptions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language }),
    });
    return response.json();
  },

  // Get all transcriptions
  async getTranscriptions() {
    const response = await fetch(`${API_BASE}/transcriptions`);
    return response.json();
  },

  // Delete single transcription
  async deleteTranscription(id) {
    const response = await fetch(`${API_BASE}/transcriptions/${id}`, {
      method: 'DELETE',
    });
    return response.json();
  },

  // Clear all transcriptions
  async clearAll() {
    const response = await fetch(`${API_BASE}/transcriptions`, {
      method: 'DELETE',
    });
    return response.json();
  },

  // Health check
  async health() {
    const response = await fetch(`${API_BASE}/health`);
    return response.json();
  },
};
