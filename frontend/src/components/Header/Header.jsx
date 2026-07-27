import './Header.css';

const Header = ({ isRecording }) => {
  return (
    <header className="app-header">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
            <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </div>
        <div className="logo-text">
          <h1>Sound<span>ToText</span></h1>
          <p>AI Voice Input System</p>
        </div>
      </div>
      <div className={`status-badge ${isRecording ? 'recording' : ''}`}>
        <span className="status-dot"></span>
        <span className="status-text">{isRecording ? 'Recording...' : 'Ready'}</span>
      </div>
    </header>
  );
};

export default Header;
