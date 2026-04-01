import { useState } from 'react';
import { generateExecutionRoadmap } from '../lib/groq';
import { ArrowLeft, Target, ShieldAlert, CheckCircle2, Square, CheckSquare, Zap, Activity } from 'lucide-react';

const ExecutionRoadmap = ({ ideaStats, data, onReturnToDash }) => {
  const [phase, setPhase] = useState('decision'); // 'decision' | 'generating' | 'roadmap'
  const [choice, setChoice] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [error, setError] = useState(null);
  
  // Track completed tasks by their ID
  const [completedTasks, setCompletedTasks] = useState([]);

  const handleDecision = async (selectedChoice) => {
    setChoice(selectedChoice);
    setPhase('generating');
    setError(null);
    try {
      const result = await generateExecutionRoadmap({
        idea: ideaStats.idea,
        choice: selectedChoice,
        marketPivot: data.marketPivot,
        competitors: data.competitors
      });
      setRoadmap(result);
      setPhase('roadmap');
    } catch (err) {
      setError("Failed to generate strategic roadmap.");
      setPhase('decision');
    }
  };

  const toggleTask = (id) => {
    setCompletedTasks(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  if (phase === 'decision') {
    return (
      <div className="fade-up" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '4rem' }}>
        <button className="btn" style={{ marginBottom: '2rem', padding: 0, color: 'var(--text-tertiary)' }} onClick={onReturnToDash}>
          <ArrowLeft size={16} /> <span style={{ textDecoration: 'underline' }}>Retreat to Dashboard</span>
        </button>

        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            DECISION GATE
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            You have seen the AI's brutal analysis. You must now choose your execution path before generating your step-by-step roadmap.
          </p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid var(--status-red)', padding: '1rem', borderRadius: '8px', color: 'var(--status-red)', marginBottom: '2rem', textAlign: 'center' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Option A: Pivot */}
          <div 
            className="card fade-up" 
            style={{ padding: '2.5rem', cursor: 'pointer', border: '2px solid transparent', transition: 'var(--ease)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--status-green)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
            onClick={() => handleDecision('pivot')}
          >
            <div style={{ width: 48, height: 48, background: 'rgba(16,185,129,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <Target size={24} color="var(--status-green)" />
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>PIVOT SLIGHTLY</h2>
            <div style={{ fontSize: '0.8rem', color: 'var(--status-green)', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Recommended by AI</div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Accept the AI's market analysis. Generate a roadmap that builds the exact features suggested to create a moat against competitors.
            </p>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              CONFIRM PIVOT
            </button>
          </div>

          {/* Option B: Hold the Line */}
          <div 
            className="card fade-up" 
            style={{ padding: '2.5rem', cursor: 'pointer', animationDelay: '0.1s', border: '2px solid transparent', transition: 'var(--ease)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--status-red)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
            onClick={() => handleDecision('same')}
          >
            <div style={{ width: 48, height: 48, background: 'rgba(239,68,68,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              <ShieldAlert size={24} color="var(--status-red)" />
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>HOLD THE LINE</h2>
            <div style={{ fontSize: '0.8rem', color: 'var(--status-red)', fontWeight: 600, marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>High Risk Execution</div>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              Defy the AI. Generate a roadmap that executes your exact original vision, accepting all identified market and execution risks.
            </p>
            <button className="btn btn-danger" style={{ width: '100%', justifyContent: 'center' }}>
              CONFIRM ORIGINAL
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'generating') {
    return (
      <div className="center-fill fade-in">
        <div className="spinner" />
        <div className="empty-h" style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>COMPILING ROADMAP...</div>
        <div className="empty-p" style={{ fontSize: '0.85rem' }}>Structuring tasks based on live market demand.</div>
      </div>
    );
  }

  if (phase === 'roadmap' && roadmap) {
    // Calculate progress
    let totalTasks = 0;
    roadmap.phases?.forEach(p => totalTasks += p.tasks?.length || 0);
    const progress = totalTasks > 0 ? Math.round((completedTasks.length / totalTasks) * 100) : 0;

    return (
      <div className="fade-up" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '5rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <button className="btn" style={{ padding: 0, color: 'var(--text-tertiary)' }} onClick={onReturnToDash}>
            <ArrowLeft size={16} /> <span style={{ textDecoration: 'underline' }}>Back</span>
          </button>
          <div style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--text-tertiary)', textTransform: 'uppercase', background: 'var(--surface-base)', padding: '6px 12px', borderRadius: '4px', border: '1px solid var(--border-subtle)' }}>
            PATH: {choice === 'pivot' ? 'MARKET PIVOT' : 'DEFY & BUILD'}
          </div>
        </div>

        {/* Hero Section */}
        <div style={{ background: 'radial-gradient(circle at top right, rgba(56,189,248,0.1), transparent 60%)', padding: '3rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '3rem', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            EXECUTION <br/><span style={{ color: 'var(--accent)' }}>MASTER PLAN</span>
          </h1>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-primary)' }}>
                <Zap size={16} color="var(--status-amber)" /> <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Winning Strategy</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {roadmap.winningStrategy}
              </p>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--text-primary)' }}>
                <Activity size={16} color="var(--accent-blue)" /> <span style={{ fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Live Market Demand</span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                {roadmap.marketDemand}
              </p>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Global Execution Progress</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent)', fontFamily: 'var(--mono)' }}>{progress}%</span>
          </div>
          <div style={{ width: '100%', height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', transition: 'width 0.4s ease' }} />
          </div>
        </div>

        {/* Interactive Checklists */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {(roadmap.phases || []).map((phaseData, pIdx) => {
            const phaseTasks = phaseData.tasks || [];
            const isCompleted = phaseTasks.every(t => completedTasks.includes(t.id));

            return (
              <div key={pIdx} className="card fade-up" style={{ padding: '2rem', animationDelay: `${pIdx * 0.1}s`, borderLeft: isCompleted ? '4px solid var(--status-green)' : '4px solid var(--surface-hover)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: isCompleted ? 'var(--status-green)' : 'var(--text-primary)', margin: 0 }}>
                    {phaseData.phaseName}
                  </h3>
                  {isCompleted && <div style={{ fontSize: '0.75rem', color: 'var(--status-green)', fontWeight: 700, letterSpacing: '0.05em', background: 'rgba(16,185,129,0.1)', padding: '4px 10px', borderRadius: '4px' }}>PHASE SECURED</div>}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {phaseTasks.map((t) => {
                    const done = completedTasks.includes(t.id);
                    return (
                      <div 
                        key={t.id} 
                        onClick={() => toggleTask(t.id)}
                        style={{
                          display: 'flex', alignItems: 'flex-start', gap: '1rem',
                          background: done ? 'rgba(16,185,129,0.03)' : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${done ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.04)'}`,
                          padding: '1.25rem', borderRadius: '8px', cursor: 'pointer',
                          transition: 'var(--ease)'
                        }}
                      >
                        <div style={{ marginTop: '2px', flexShrink: 0 }}>
                          {done ? <CheckCircle2 size={20} color="var(--status-green)" /> : <Square size={20} color="var(--text-tertiary)" />}
                        </div>
                        <div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 600, color: done ? 'var(--text-secondary)' : 'var(--text-primary)', textDecoration: done ? 'line-through' : 'none', marginBottom: '4px' }}>
                            {t.text}
                          </div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
                            <span style={{ fontWeight: 600 }}>Why:</span> {t.why}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {progress === 100 && (
          <div className="card fade-up" style={{ marginTop: '3rem', padding: '3rem', textAlign: 'center', background: 'rgba(16,185,129,0.05)', borderColor: 'var(--status-green)' }}>
            <Target size={40} color="var(--status-green)" style={{ margin: '0 auto 1.5rem' }} />
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--status-green)', marginBottom: '1rem' }}>STARTUP EXECUTED</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>You have completed all phases. The market awaits.</p>
          </div>
        )}

      </div>
    );
  }

  return null;
};

export default ExecutionRoadmap;
