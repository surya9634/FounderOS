const SvsRing = ({ score = 0, size = 120, stroke = 9 }) => {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(Math.max(score, 0), 100);
  const offset = circ - (pct / 100) * circ;

  const color =
    pct >= 70 ? 'var(--status-green)' :
    pct >= 45 ? 'var(--status-amber)' :
    'var(--status-red)';

  const glow =
    pct >= 70 ? 'rgba(16,185,129,0.25)' :
    pct >= 45 ? 'rgba(245,158,11,0.25)' :
    'rgba(244,63,94,0.25)';

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', filter: `drop-shadow(0 0 8px ${glow})` }}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke}
        />
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1), stroke .4s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        borderRadius: '50%', margin: stroke,
      }}>
        <span style={{
          fontSize: size * 0.24, fontWeight: 900, color, lineHeight: 1,
          fontFamily: "'JetBrains Mono', monospace",
          textShadow: `0 0 12px ${glow}`,
        }}>{pct}</span>
        <span style={{
          fontSize: size * 0.1, fontWeight: 600,
          color: 'rgba(255,255,255,0.2)', marginTop: 1,
          fontFamily: "'JetBrains Mono', monospace",
        }}>/ 100</span>
      </div>
    </div>
  );
};

export default SvsRing;
