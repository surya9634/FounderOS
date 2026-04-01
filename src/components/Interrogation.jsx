import { useState, useRef, useEffect } from 'react';
import { ArrowRight, ShieldAlert, Crosshair, Send, Zap } from 'lucide-react';

const Interrogation = ({ idea, questions, onSubmitDefense }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chatHistory, setChatHistory] = useState();
  const [inputValue, setInputValue] = useState('');
  const [answers, setAnswers] = useState([]);
  const [isDone, setIsDone] = useState(false);
  const scrollRef = useRef(null);

  // Initialize chat history correctly based on questions being array of strings
  useEffect(() => {
    if (!chatHistory && questions && questions.length > 0) {
      // Handle either string or object format in case it cached an old format
      const firstQ = typeof questions[0] === 'string' ? questions[0] : questions[0]?.text;
      setChatHistory([{ role: 'ai', text: firstQ }]);
    }
  }, [questions, chatHistory]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleSend = () => {
    if (inputValue.trim().length <= 5) return;
    
    const newAnswers = [...answers, inputValue.trim()];
    setAnswers(newAnswers);
    
    const nextHistory = [...chatHistory, { role: 'user', text: inputValue.trim() }];
    setInputValue('');

    if (currentIndex < questions.length - 1) {
      const nextQ = typeof questions[currentIndex + 1] === 'string' ? questions[currentIndex + 1] : questions[currentIndex + 1]?.text;
      setTimeout(() => {
        setChatHistory([...nextHistory, { role: 'ai', text: nextQ }]);
        setCurrentIndex(currentIndex + 1);
      }, 500); // Small delay to simulate AI typing
      setChatHistory(nextHistory); // update immediately with user's msg
    } else {
      setChatHistory(nextHistory);
      setIsDone(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!chatHistory) return null;

  return (
    <div className="iq-wrap fade-up" style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: 'calc(100vh - 160px)' }}>
      <div className="card" style={{ flexShrink: 0, marginBottom: 'var(--s-6)', display: 'flex', alignItems: 'center', gap: 'var(--s-4)', padding: 'var(--s-4) var(--s-6)' }}>
        <div className="iq-banner-icon" style={{ width: 44, height: 44, borderRadius: 'var(--r-md)', background: 'var(--bg-app)', border: '1px solid var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--sh-glow)' }}>
          <Zap size={22} color="var(--accent)" fill="var(--accent-soft)" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--fs-md)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>Strategic Interrogation</div>
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Active: {idea}</div>
        </div>
        <div className="badge" style={{ color: 'var(--text-primary)', borderColor: 'var(--surface-border-strong)', padding: 'var(--s-1) var(--s-3)' }}>
          Step {currentIndex + (isDone ? 1 : 0)} / {questions.length}
        </div>
      </div>

      <div className="chat-window" style={{ flex: 1, overflowY: 'auto', padding: '0 var(--s-2)', paddingBottom: 'var(--s-8)', display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }} ref={scrollRef}>
        {chatHistory.map((msg, idx) => (
          <div key={idx} className={`chat-bubble-wrap fade-up ${msg.role}`} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div className={`chat-bubble ${msg.role}`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ flexShrink: 0, marginTop: 'auto', padding: 'var(--s-4)', borderTop: '1px solid var(--surface-border)' }}>
        {!isDone ? (
          <div style={{ display: 'flex', gap: 'var(--s-3)', alignItems: 'center' }}>
            <textarea
              className="textarea"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your response... (Shift+Enter for newline)"
              style={{
                flex: 1, minHeight: '48px', maxHeight: '160px', padding: 'var(--s-3)', background: 'transparent', border: 'none', boxShadow: 'none'
              }}
              rows={1}
            />
            <button 
              onClick={handleSend}
              disabled={inputValue.trim().length <= 5}
              className={`btn ${inputValue.trim().length > 5 ? 'btn-primary' : ''}`}
              style={{
                width: '44px', height: '44px', borderRadius: 'var(--r-md)', padding: 0
              }}
            >
              <Send size={18} />
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: 'var(--s-4)' }}>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--s-6)' }}>Interview phase completed. Results ready for engine processing.</p>
            <button
              className="btn btn-primary"
              style={{ width: '100%', height: '52px', fontSize: 'var(--fs-md)' }}
              onClick={() => onSubmitDefense(answers)}
            >
              <Crosshair size={20} /> Deploy Strategic Scrutiny
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Interrogation;
