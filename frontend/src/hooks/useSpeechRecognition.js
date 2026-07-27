import { useState, useRef, useCallback, useEffect } from 'react';

const useSpeechRecognition = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState(null);
  const [isSupported, setIsSupported] = useState(true);

  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      setError('Browser mein Speech Recognition support nahi hai. Chrome ya Edge use karein.');
    }
  }, []);

  const startRecording = useCallback((language = 'hi-IN', existingText = '') => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    // Stop any existing instance
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = language;

    finalTranscriptRef.current = existingText;

    recognition.onstart = () => {
      setIsRecording(true);
      setError(null);
    };

    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscriptRef.current += text + ' ';
        } else {
          interim += text;
        }
      }
      setTranscript(finalTranscriptRef.current);
      setInterimText(interim);
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        'no-speech': '🔇 Koi awaaz detect nahi hui. Dubara try karein.',
        'audio-capture': '🎤 Microphone nahi mila. Permission check karein.',
        'not-allowed': '🚫 Microphone permission deny hai. Browser settings se allow karein.',
      };
      setError(errorMessages[event.error] || `❌ Error: ${event.error}`);
      setIsRecording(false);
    };

    recognition.onend = () => {
      // Auto-restart if still supposed to be recording
      if (recognitionRef.current === recognition) {
        try {
          recognition.start();
        } catch (e) {
          setIsRecording(false);
        }
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
    } catch (e) {
      setError('Recording start nahi ho paya. Page refresh karein.');
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      const ref = recognitionRef.current;
      recognitionRef.current = null; // prevent auto-restart
      try {
        ref.stop();
      } catch (e) {
        // ignore
      }
    }
    setIsRecording(false);
    setInterimText('');
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimText('');
    finalTranscriptRef.current = '';
  }, []);

  const setExternalTranscript = useCallback((text) => {
    setTranscript(text);
    finalTranscriptRef.current = text;
  }, []);

  return {
    isRecording,
    transcript,
    interimText,
    error,
    isSupported,
    startRecording,
    stopRecording,
    resetTranscript,
    setExternalTranscript,
  };
};

export default useSpeechRecognition;
