import { useEffect, useState } from 'react';

const loadingMessages = [
  "Tearing down assumptions...",
  "Evaluating market saturation...",
  "Hunting for weak points...",
  "Calculating realistic survival rate...",
  "Identifying competitors you missed...",
  "Running the brutal honesty engine..."
];

const Loader = ({ message: initialMessage }) => {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loader-container animate-fade-in">
      <div className="scanning-box delay-100">
        <div style={{ width: 40, height: 40, border: '3px solid var(--accent-primary)', borderRadius: '50%', borderTopColor: 'transparent', animation: 'spin 1s linear infinite' }}></div>
      </div>
      <div className="loader-text delay-200">
        {initialMessage || loadingMessages[currentMessageIndex]}
      </div>
      
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Loader;
