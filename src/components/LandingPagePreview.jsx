import { ArrowRight, Sparkles } from 'lucide-react';

const LandingPagePreview = ({ copy }) => (
  <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: 'var(--sh2)' }}>
    <div className="lp-bar">
      <div className="lp-dot" style={{ background: '#ff5f57' }} />
      <div className="lp-dot" style={{ background: '#febc2e' }} />
      <div className="lp-dot" style={{ background: '#28c840' }} />
      <div className="lp-url"><span>https://your-startup.vercel.app</span></div>
    </div>
    <div className="lp-body">
      <div className="lp-tag"><Sparkles size={9} style={{ display: 'inline', marginRight: 4 }} /> Launching Soon</div>
      <h1 className="lp-h1">{copy?.headline || 'The Future Starts Here'}</h1>
      <p className="lp-p">{copy?.subheadline || 'Build something people actually want.'}</p>
      <button className="lp-cta">{copy?.cta || 'Get Early Access'} <ArrowRight size={13} /></button>
    </div>
  </div>
);

export default LandingPagePreview;
