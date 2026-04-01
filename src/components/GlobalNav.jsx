import { Hexagon, Zap, Swords, Bell, User } from 'lucide-react';

const GlobalNav = ({ activeApp, setActiveApp, idea, user, onReset }) => {
  return (
    <nav className="global-nav" style={{ justifyContent: 'space-between' }}>
      {/* Left Group */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-3)', cursor: 'pointer' }} onClick={() => setActiveApp('engine')}>
          <div style={{ width: 34, height: 34, background: 'var(--text-primary)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--sh-md)' }}>
            <Hexagon size={19} color="var(--bg-app)" fill="currentColor" />
          </div>
          <span style={{ fontSize: 'var(--fs-base)', fontWeight: 900, letterSpacing: '-0.04em', color: 'var(--text-primary)', textTransform: 'lowercase' }}>founder<span style={{ color: 'var(--accent)' }}>os</span></span>
        </div>

        {activeApp === 'engine' && idea && (
          <div style={{ marginLeft: 'var(--s-2)', paddingLeft: 'var(--s-4)', borderLeft: '1px solid var(--surface-border)', height: '24px', display: 'flex', alignItems: 'center' }}>
            <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontWeight: 500 }}>
              ANALYZING: <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>{idea.length > 36 ? idea.slice(0, 36) + '…' : idea}</span>
            </span>
          </div>
        )}
      </div>

      {/* Right Group */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-6)' }}>
        {/* Mode Toggle */}
        <div style={{ display: 'flex', background: 'var(--bg-elevated)', padding: '2px', borderRadius: 'var(--r-md)', border: '1px solid var(--surface-border)' }}>
          <button 
            onClick={() => setActiveApp('engine')}
            style={{ 
              display: 'flex', alignItems: 'center', gap: 'var(--s-2)', padding: 'var(--s-2) var(--s-4)', borderRadius: 'var(--r-sm)', fontSize: 'var(--fs-xs)', fontWeight: 700, border: 'none',
              background: activeApp === 'engine' ? 'var(--surface-border)' : 'transparent',
              color: activeApp === 'engine' ? 'var(--text-primary)' : 'var(--text-tertiary)',
              cursor: 'pointer', transition: 'var(--ease)'
            }}
          >
            <Zap size={14} color={activeApp === 'engine' ? 'var(--accent)' : 'currentColor'} /> 
            ENGINE
          </button>
          <button 
            onClick={() => setActiveApp('network')}
            style={{ 
              display: 'flex', alignItems: 'center', gap: 'var(--s-2)', padding: 'var(--s-2) var(--s-4)', borderRadius: 'var(--r-sm)', fontSize: 'var(--fs-xs)', fontWeight: 700, border: 'none',
              background: activeApp === 'network' ? 'var(--surface-border)' : 'transparent',
              color: activeApp === 'network' ? 'var(--text-primary)' : 'var(--text-tertiary)',
              cursor: 'pointer', transition: 'var(--ease)'
            }}
          >
            <Swords size={14} color={activeApp === 'network' ? 'var(--status-red)' : 'currentColor'} /> 
            BATTLEFIELD
          </button>
        </div>

        {/* User Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-4)' }}>
          <button 
            onClick={onReset}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', transition: 'var(--ease)' }}
            className="hover:text-amber-500"
            title="Reset Simulation Data"
          >
            <Zap size={18} strokeWidth={1.5} />
          </button>
          <div style={{ width: '1px', height: '16px', background: 'var(--surface-border)' }} />
          <button style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Bell size={20} />
            <div style={{ position: 'absolute', top: 2, right: 2, width: 8, height: 8, background: 'var(--status-amber)', borderRadius: '50%', border: '2px solid var(--bg-app)' }} />
          </button>
          <div style={{ width: '1px', height: '20px', background: 'var(--surface-border)' }} />
          <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <div style={{ width: 34, height: 34, background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-elevated)', boxShadow: '0 0 15px var(--accent-glow)' }}>
              <User size={16} color="#fff" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default GlobalNav;
