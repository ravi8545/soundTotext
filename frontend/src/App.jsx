import { useState, useEffect, useCallback } from 'react';
import Particles from './components/Particles/Particles';
import Header from './components/Header/Header';
import MicButton from './components/MicButton/MicButton';
import Visualizer from './components/Visualizer/Visualizer';
import HistoryList from './components/HistoryList/HistoryList';
import Toast from './components/Toast/Toast';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import { api } from './services/api';
import './App.css';

const LANGUAGES = [
  { code: 'hi-IN', label: '🇮🇳 Hindi' },
  { code: 'en-IN', label: '🇮🇳 English (India)' },
  { code: 'en-US', label: '🇺🇸 English (US)' },
  { code: 'bn-IN', label: '🇮🇳 Bengali' },
  { code: 'ta-IN', label: '🇮🇳 Tamil' },
  { code: 'te-IN', label: '🇮🇳 Telugu' },
  { code: 'mr-IN', label: '🇮🇳 Marathi' },
  { code: 'gu-IN', label: '🇮🇳 Gujarati' },
];

function App() {
  const [language, setLanguage] = useState('hi-IN');
  const [inputText, setInputText] = useState('');
  const [history, setHistory] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);

  const {
    isRecording,
    transcript,
    interimText,
    error,
    isSupported,
    startRecording,
    stopRecording,
    resetTranscript,
    setExternalTranscript,
  } = useSpeechRecognition();

  // Sync transcript from speech recognition to input
  useEffect(() => {
    if (isRecording) {
      setInputText(transcript + interimText);
    }
  }, [transcript, interimText, isRecording]);

  // Show speech errors as toast
  useEffect(() => {
    if (error) {
      showToastMessage(error);
    }
  }, [error]);

  // Load history on mount
  useEffect(() => {
    loadHistory();
  }, []);

  // Keyboard shortcut: Ctrl + Space
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.code === 'Space') {
        e.preventDefault();
        handleMicToggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRecording, language, inputText]);

  const showToastMessage = useCallback((msg) => {
    setToastMsg(msg);
    setShowToast(true);
  }, []);

  const handleMicToggle = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording(language, inputText);
    }
  };

  const handleSend = async () => {
    const text = inputText.trim();
    if (!text) {
      showToastMessage('📝 Pehle kuch bolo ya type karo!');
      return;
    }

    if (isRecording) stopRecording();
    setIsSending(true);

    try {
      const data = await api.saveTranscription(text, language);
      if (data.success) {
        showToastMessage('✅ Transcription saved successfully!');
        setHistory((prev) => [data.data, ...prev]);
        setInputText('');
        resetTranscript();
      } else {
        showToastMessage(`❌ ${data.message}`);
      }
    } catch (err) {
      showToastMessage('❌ Server se connect nahi ho paya. Backend running hai?');
    } finally {
      setIsSending(false);
    }
  };

  const loadHistory = async () => {
    try {
      const data = await api.getTranscriptions();
      if (data.success) {
        setHistory(data.data);
      }
    } catch (err) {
      console.log('History load skipped — backend may not be running');
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm('Sab history delete karna chahte ho?')) return;
    try {
      const data = await api.clearAll();
      if (data.success) {
        setHistory([]);
        showToastMessage('🗑️ History cleared!');
      }
    } catch (err) {
      showToastMessage('❌ Server se connect nahi ho paya.');
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      const data = await api.deleteTranscription(id);
      if (data.success) {
        setHistory((prev) => prev.filter((item) => item._id !== id));
        showToastMessage('🗑️ Deleted!');
      }
    } catch (err) {
      showToastMessage('❌ Delete failed.');
    }
  };

  const handleHistoryItemClick = (text) => {
    setInputText(text);
    setExternalTranscript(text);
    showToastMessage('📋 Text loaded into input');
  };

  const handleCopy = () => {
    if (!inputText.trim()) {
      showToastMessage('📝 Pehle kuch bolo ya type karo!');
      return;
    }
    navigator.clipboard.writeText(inputText).then(() => {
      showToastMessage('📋 Text copied!');
    }).catch(() => {
      showToastMessage('❌ Copy failed');
    });
  };

  const handleClearInput = () => {
    setInputText('');
    resetTranscript();
    showToastMessage('🧹 Input cleared!');
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);
    if (!isRecording) {
      setExternalTranscript(e.target.value);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <Particles />
      <div className="app-container">
        <Header isRecording={isRecording} />

        <main className="main-content">
          {/* Input Card */}
          <div className="input-card">
            {/* Textarea */}
            <div className="input-wrapper">
              <textarea
                id="text-input"
                className="text-input"
                placeholder="🎤 Mic button dabao aur bolna shuru karo..."
                rows={4}
                value={inputText}
                onChange={handleInputChange}
                onKeyDown={handleInputKeyDown}
              />
              <div className="input-actions">
                <button className="btn-icon" onClick={handleCopy} title="Copy text" id="copy-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                </button>
                <button className="btn-icon" onClick={handleClearInput} title="Clear input" id="clear-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Mic Button */}
            <MicButton
              isRecording={isRecording}
              onClick={handleMicToggle}
              disabled={!isSupported}
            />

            {/* Visualizer */}
            <Visualizer isVisible={isRecording} />

            {/* Controls Row */}
            <div className="controls-row">
              <div className="language-selector">
                <label htmlFor="lang-select">Language:</label>
                <select
                  id="lang-select"
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value);
                    showToastMessage(`🌐 Language changed`);
                  }}
                  disabled={isRecording}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                className="btn-send"
                onClick={handleSend}
                disabled={isSending}
                id="send-btn"
              >
                {isSending ? (
                  <>
                    <svg className="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" strokeDasharray="30 70" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Send to AI
                  </>
                )}
              </button>
            </div>
          </div>

          {/* History */}
          <HistoryList
            items={history}
            onItemClick={handleHistoryItemClick}
            onClearAll={handleClearAll}
            onDeleteItem={handleDeleteItem}
          />
        </main>

        {/* Toast */}
        <Toast
          message={toastMsg}
          isVisible={showToast}
          onHide={() => setShowToast(false)}
        />
      </div>
    </>
  );
}

export default App;
