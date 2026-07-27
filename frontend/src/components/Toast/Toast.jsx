import { useEffect, useState } from 'react';
import './Toast.css';

const Toast = ({ message, isVisible, onHide }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(() => onHide(), 400);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, message, onHide]);

  if (!isVisible) return null;

  return (
    <div className={`toast ${show ? 'show' : ''}`}>
      <span>{message}</span>
    </div>
  );
};

export default Toast;
