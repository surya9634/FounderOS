import { useState } from 'react';
import { Sparkles, Command } from 'lucide-react';

const CHIPS = [
  'AI tutor for med students',
  'SaaS for restaurants',
  'Marketplace for AI agents',
];

const CommandBar = ({ onSubmit, loading }) => {
  const [value, setValue] = useState('');

  const submit = (v) => {
    if (!v.trim() || loading) return;
    onSubmit(v.trim());
    setValue('');
  };

  return (
    <div className="command-wrap fade-up">
      <form
        className="command-bar"
        onSubmit={e => { e.preventDefault(); submit(value); }}
      >
        <Command size={18} color="var(--text-tertiary)" style={{ flexShrink: 0 }} />
        <input
          className="cmd-input"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Ask FounderOS to evaluate an idea..."
          disabled={loading}
          autoFocus
        />
        <button type="submit" className="btn btn-primary" disabled={loading || !value.trim()}>
          <Sparkles size={16} /> {loading ? 'Running' : 'Analyze'}
        </button>
      </form>
      <div className="cmd-chips">
        {CHIPS.map((c, i) => (
          <button key={i} className="chip" disabled={loading} onClick={() => submit(c)}>{c}</button>
        ))}
      </div>
    </div>
  );
};

export default CommandBar;
