import './Visualizer.css';

const Visualizer = ({ isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="visualizer">
      <div className="visualizer-bars">
        {Array.from({ length: 15 }, (_, i) => (
          <div key={i} className="bar" />
        ))}
      </div>
      <p className="listening-text">Listening<span className="dots">...</span></p>
    </div>
  );
};

export default Visualizer;
