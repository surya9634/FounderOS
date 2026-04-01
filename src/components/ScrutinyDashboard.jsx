import { AlertOctagon, TrendingDown, Target, Skull, CheckSquare } from 'lucide-react';

const ScrutinyDashboard = ({ critique, verdict, onProceed }) => {
  if (!critique) return null;

  return (
    <div className="animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>The Reality Check</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
          {verdict}
        </p>
      </div>

      <div className="dashboard-grid">
        {/* Weak Assumptions */}
        <div className="glass-panel critique-card card-weakness delay-100">
          <div className="critique-header">
            <AlertOctagon className="icon" size={24} />
            <h3>Weak Assumptions</h3>
          </div>
          <div className="critique-content">
            <ul>
              {critique.weakAssumptions.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Market Saturation */}
        <div className="glass-panel critique-card card-market delay-200">
          <div className="critique-header">
            <TrendingDown className="icon" size={24} />
            <h3>Market Saturation</h3>
          </div>
          <div className="critique-content">
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Severity:</span>
              <span style={{ 
                padding: '2px 8px', 
                borderRadius: '4px',
                fontSize: '0.85rem',
                background: critique.marketSaturation.severity === 'High' ? 'var(--status-bad-bg)' : 'var(--status-warn-bg)',
                color: critique.marketSaturation.severity === 'High' ? 'var(--status-bad)' : 'var(--status-warn)'
              }}>
                {critique.marketSaturation.severity}
              </span>
            </div>
            <p style={{ marginBottom: '1rem' }}>{critique.marketSaturation.reason}</p>
            {critique.marketSaturation.competitors?.length > 0 && (
              <div>
                <span style={{ color: 'var(--text-primary)', fontWeight: 500, display: 'block', marginBottom: '0.5rem' }}>Current Players:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {critique.marketSaturation.competitors.map((comp, idx) => (
                    <span key={idx} style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '12px', fontSize: '0.85rem' }}>
                      {comp}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Differentiation */}
        <div className="glass-panel critique-card card-diff delay-300">
          <div className="critique-header">
            <Target className="icon" size={24} />
            <h3>Differentiation</h3>
          </div>
          <div className="critique-content">
            <p>{critique.differentiation}</p>
          </div>
        </div>

        {/* Hidden Risks */}
        <div className="glass-panel critique-card card-risk delay-400">
          <div className="critique-header">
            <Skull className="icon" size={24} />
            <h3>Hidden Risks</h3>
          </div>
          <div className="critique-content">
            <ul>
              {critique.hiddenRisks.map((risk, idx) => (
                <li key={idx}>{risk}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '4rem' }} className="delay-400">
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Still convinced it's a good idea?</p>
        <button className="btn-primary" onClick={onProceed}>
          <CheckSquare size={20} /> Convert to Execution Blueprint
        </button>
      </div>
    </div>
  );
};

export default ScrutinyDashboard;
