import { Zap, User, Globe, AlertTriangle } from 'lucide-react';

const FounderScoreCard = ({ founderScore }) => {
  if (!founderScore) return null;
  const score = founderScore.score || 0;
  const color = score >= 70 ? 'var(--status-green)' : score >= 45 ? 'var(--status-amber)' : 'var(--status-red)';

  return (
    <div className="card" style={{ padding: 'var(--s-4)', background: 'var(--bg-elevated)', border: '1px solid var(--surface-border)' }}>
      <div className="card-title" style={{ fontSize: 'var(--fs-sm)', marginBottom: 'var(--s-3)' }}>
        <User size={14} /> Founder Integrity
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)', marginBottom: 'var(--s-4)' }}>
        <div style={{ position: 'relative', width: 60, height: 60, flexShrink: 0 }}>
          <svg width="60" height="60" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="36" fill="none" stroke="var(--surface-border)" strokeWidth="8" />
            <circle cx="40" cy="40" r="36" fill="none" stroke={color}
              strokeWidth="8" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 36}`}
              strokeDashoffset={`${2 * Math.PI * 36 * (1 - score / 100)}`}
              transform="rotate(-90 40 40)"
              style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)', filter: `drop-shadow(0 0 8px ${color}40)` }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'var(--fs-md)', fontWeight: 800, color }}>
            {score}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-primary)', fontWeight: 700, lineHeight: 1.3 }}>
            {founderScore.verdict}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-3)' }}>
        {(founderScore.flags || []).map((f, i) => (
          <div key={i} style={{ display: 'flex', gap: 'var(--s-2)', alignItems: 'flex-start' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: color, marginTop: 6, flexShrink: 0 }} />
            <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const MultiAIPanel = ({ data, loading, style }) => {
  const compData = data?.competitors || [];
  const foundWeb = compData.length > 0;

  return (
    <aside className="right-panel" style={style}>
      <div style={{ marginBottom: 'var(--s-8)' }}>
        <div className="card-title" style={{ color: 'var(--accent)', border: 'none', padding: 0 }}>
          <Zap size={14} color="var(--accent)" /> STRATEGIC HUD
        </div>
        <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--s-1)' }}>Real-time intelligence feed</p>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }}>
          <div className="card" style={{ height: '140px', opacity: 0.5 }} />
          <div className="card" style={{ height: '180px', opacity: 0.3 }} />
        </div>
      ) : data ? (
        <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }}>
          
          <FounderScoreCard founderScore={data.founderScore} />

          <div className="card" style={{ padding: 'var(--s-4)' }}>
            <div className="card-title" style={{ fontSize: 'var(--fs-sm)', marginBottom: 'var(--s-3)' }}>
              <Globe size={14} /> Market Intel
            </div>
            {!foundWeb ? (
              <div style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No external signals detected.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-5)' }}>
                {compData.slice(0, 3).map((comp, idx) => (
                  <div key={idx} style={{ paddingBottom: 'var(--s-4)', borderBottom: idx !== 2 ? '1px solid var(--surface-border)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--s-2)' }}>
                      <span style={{ fontSize: 'var(--fs-sm)', fontWeight: 700, color: 'var(--text-primary)' }}>{comp.title}</span>
                      <a href={comp.url} target="_blank" rel="noreferrer" style={{ fontSize: '10px', color: 'var(--accent)', textDecoration: 'none', fontWeight: 800 }}>SOURCE ↗</a>
                    </div>
                    <p style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-secondary)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {comp.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {(data.critique?.weakAssumptions || []).length > 0 && (
            <div className="card" style={{ padding: 'var(--s-4)', background: 'var(--status-amber-soft)', borderColor: 'var(--status-amber-glow)' }}>
              <div className="card-title" style={{ color: 'var(--status-amber)', fontSize: 'var(--fs-sm)', marginBottom: 'var(--s-3)' }}>
                <AlertTriangle size={14} /> System Alerts
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-2)' }}>
                {data.critique.weakAssumptions.slice(0, 3).map((item, i) => (
                  <div key={i} style={{ padding: 'var(--s-2)', background: 'rgba(0,0,0,0.2)', borderLeft: '3px solid var(--status-amber)', borderRadius: '0 var(--r-sm) var(--r-sm) 0', fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      ) : (
        <div style={{ marginTop: 'var(--s-10)', fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', textAlign: 'center', fontStyle: 'italic' }}>
          Initializing heuristic nodes...
        </div>
      )}
    </aside>
  );
};

export default MultiAIPanel;
