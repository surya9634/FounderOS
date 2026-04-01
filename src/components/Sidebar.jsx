import { LayoutDashboard, Zap, Activity, Hexagon, ChevronRight } from 'lucide-react';

const Sidebar = ({ iterations }) => (
  <aside className="sidebar">
    <div className="sb-profile">
      <div className="sb-avatar">⚡</div>
      <div className="sb-profile-text">
        <div className="sb-name">FounderOS</div>
        <div className="sb-role">AI Co-Founder</div>
      </div>
    </div>

    <nav className="sb-nav">
      <div className="nav-section-label">Workspace</div>
      <button className="nav-item">
        <Zap size={15} /> Overview
      </button>
      <button className="nav-item on">
        <LayoutDashboard size={15} /> Dashboard
        <ChevronRight size={12} style={{ marginLeft: 'auto', opacity: 0.4 }} />
      </button>
      <button className="nav-item">
        <Activity size={15} /> Analytics
      </button>
    </nav>

    <div className="sb-foot">
      {iterations > 0 && (
        <div className="sb-iter">▸ {iterations} run{iterations > 1 ? 's' : ''}</div>
      )}
      <div className="sb-brand">
        <Hexagon size={11} /> FounderOS
      </div>
      <div className="sb-sub">v3.0 · Brutal Mode Active</div>
    </div>
  </aside>
);

export default Sidebar;
