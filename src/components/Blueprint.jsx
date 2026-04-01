import { Check, X, Shield, Coins, Rocket } from 'lucide-react';

const Blueprint = ({ blueprint }) => {
  if (!blueprint) return null;

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem', paddingTop: '2rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
          <Shield className="logo-icon" size={36} /> Execution Blueprint
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>
          No more assumptions. Only build what matters.
        </p>
      </div>

      {/* MVP Scope */}
      <div className="glass-panel blueprint-section delay-100">
        <h3>MVP Scope (Day 1 Focus)</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          <div>
            <h4 style={{ color: 'var(--status-good)', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>Absolutely Build This</h4>
            <div className="feature-list">
              {blueprint.mvpScope.buildThis.map((item, idx) => (
                <div key={idx} className="feature-item">
                  <Check className="feature-status status-keep" size={18} />
                  <div className="feature-details">
                    <p style={{ color: 'var(--text-primary)' }}>{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--status-bad)', marginBottom: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '0.5rem' }}>Kill This Immediately</h4>
            <div className="feature-list">
              {blueprint.mvpScope.killThis.map((item, idx) => (
                <div key={idx} className="feature-item" style={{ opacity: 0.7 }}>
                  <X className="feature-status status-cut" size={18} />
                  <div className="feature-details">
                    <p style={{ color: 'var(--text-primary)', textDecoration: 'line-through' }}>{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Monetization Models */}
      <div className="glass-panel blueprint-section delay-200" style={{ marginTop: '2rem' }}>
        <h3><Coins size={22} color="var(--status-warn)" style={{ marginRight: '8px' }} /> Monetization Strategy</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {blueprint.monetization.map((item, idx) => (
            <div key={idx} style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem', 
              background: 'rgba(255, 255, 255, 0.03)', 
              borderRadius: '8px',
              borderLeft: `4px solid ${item.viability > 7 ? 'var(--status-good)' : item.viability > 4 ? 'var(--status-warn)' : 'var(--status-bad)'}`
            }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{item.model}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{item.notes}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>{item.viability}<span style={{ fontSize: '1rem', color: 'var(--text-tertiary)' }}>/10</span></span>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Viability Score</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Path to Revenue */}
      <div className="glass-panel blueprint-section delay-300" style={{ marginTop: '2rem' }}>
        <h3><Rocket size={22} color="var(--accent-primary)" style={{ marginRight: '8px' }} /> Path to First Revenue</h3>
        <div className="timeline" style={{ marginTop: '2rem' }}>
          {blueprint.firstRevenuePath.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>Step {item.step}</span>
                <h4 style={{ marginTop: '0.25rem', fontSize: '1.1rem', color: 'var(--text-primary)' }}>{item.action}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Blueprint;
