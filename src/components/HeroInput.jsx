import { useState } from 'react';
import { ArrowRight, Zap, AlertTriangle } from 'lucide-react';

const HeroInput = ({ onSubmit, error }) => {
  const [idea, setIdea] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (idea.trim().length > 10) {
      onSubmit(idea);
    }
  };

  return (
    <section className="hero-section animate-fade-in">
      <h1 className="hero-title">
        The system that kills <br/>
        <span className="text-gradient">bad startups</span> before they kill you.
      </h1>
      <p className="hero-subtitle">
        Enter your raw startup idea. Prepare for reality. We'll identify weak assumptions, market saturation, and hidden risks.
      </p>

      <form onSubmit={handleSubmit} className="idea-input-wrapper">
        <textarea
          className="idea-input"
          placeholder="e.g., A marketplace for renting out unused premium coffee machines..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          autoFocus
        />
        
        {error && (
          <div style={{ color: 'var(--status-bad)', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
            <AlertTriangle size={18} /> {error}
          </div>
        )}
        
        <div className="input-footer">
          <span className="char-count">
             {idea.length} chars (aim for at least 50 for good analysis)
          </span>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={idea.trim().length < 10}
          >
            <Zap size={18} />
            Face Reality <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </section>
  );
};

export default HeroInput;
