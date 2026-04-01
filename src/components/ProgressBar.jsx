const ProgressBar = ({ label, value, inverted = false }) => {
  // If inverted = true, lower is better (e.g. Failure Probability)
  let color = 'var(--color-warn)';
  if (inverted) {
    if (value < 40) color = 'var(--color-good)';
    else if (value > 70) color = 'var(--color-bad)';
  } else {
    if (value > 70) color = 'var(--color-good)';
    else if (value < 40) color = 'var(--color-bad)';
  }

  return (
    <div style={{ width: '100%', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span className="text-mono" style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{label}</span>
        <span className="text-mono" style={{ fontSize: '0.85rem', color }}>{value}%</span>
      </div>
      <div style={{ height: '8px', background: 'var(--bg-input)', borderRadius: '4px', overflow: 'hidden' }}>
        <div 
          style={{ 
            height: '100%', 
            width: `${value}%`, 
            background: color, 
            transition: 'width 1s ease-in-out, background-color 0.3s ease',
            boxShadow: `0 0 10px ${color}80`
          }} 
        />
      </div>
    </div>
  );
};

export default ProgressBar;
