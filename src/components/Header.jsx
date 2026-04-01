import { Bell, Search, Zap } from 'lucide-react';

const Header = ({ idea, loading }) => (
  <header className="top-header">
    <div className="header-left">
      <div className="header-logo-mark">
        <Zap size={13} color="#fff" fill="#fff" />
      </div>
      <div className="header-title">FounderOS</div>
      <span style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>·</span>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Interrogation Engine</div>
      {idea && (
        <span className="header-idea-pill">
          Analyzing: <strong>{idea.length > 42 ? idea.slice(0, 42) + '…' : idea}</strong>
        </span>
      )}
    </div>
    <div className="header-right">
      <div className="header-search">
        <Search size={13} color="var(--text-tertiary)" />
        <input placeholder="Search ideas…" className="header-search-input" />
      </div>
      <button className="header-icon-btn" aria-label="Notifications">
        <Bell size={14} color="var(--text-secondary)" />
        {loading && <span className="header-notif-dot" />}
      </button>
      <div className="header-avatar">F</div>
    </div>
  </header>
);

export default Header;
