import './HistoryList.css';

const LANG_NAMES = {
  'hi-IN': 'Hindi',
  'en-IN': 'English (IN)',
  'en-US': 'English (US)',
  'bn-IN': 'Bengali',
  'ta-IN': 'Tamil',
  'te-IN': 'Telugu',
  'mr-IN': 'Marathi',
  'gu-IN': 'Gujarati',
};

const formatTime = (timestamp) => {
  return new Date(timestamp).toLocaleString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    day: 'numeric',
    month: 'short',
  });
};

const HistoryList = ({ items, onItemClick, onClearAll, onDeleteItem }) => {
  return (
    <div className="history-section">
      <div className="history-header">
        <h2>📋 Transcription History</h2>
        {items.length > 0 && (
          <button className="btn-clear-all" onClick={onClearAll} id="clear-all-btn">
            Clear All
          </button>
        )}
      </div>
      <div className="history-list">
        {items.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🎙️</div>
            <p>No transcriptions yet</p>
            <span>Mic button dabao aur bolna shuru karo</span>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item._id}
              className="history-item"
              onClick={() => onItemClick(item.text)}
            >
              <p className="history-item-text">{item.text}</p>
              <div className="history-item-meta">
                <span>{formatTime(item.createdAt)}</span>
                <div className="history-item-actions">
                  <span className="history-item-lang">
                    {LANG_NAMES[item.language] || item.language}
                  </span>
                  <button
                    className="btn-delete-item"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteItem(item._id);
                    }}
                    title="Delete"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HistoryList;
