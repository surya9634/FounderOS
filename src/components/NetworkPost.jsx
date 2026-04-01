import { useState } from 'react';
import { Rocket, RefreshCw, Skull, MessageSquare, ArrowUpRight, Check } from 'lucide-react';

const NetworkPost = ({ post }) => {
  const [voted, setVoted] = useState(false);
  const [votes, setVotes] = useState({
    build: post.votes?.build || 0,
    pivot: post.votes?.pivot || 0,
    kill: post.votes?.kill || 0
  });
  
  const totalVotes = votes.build + votes.pivot + votes.kill;

  const handleVote = async (type) => {
    if (voted) return;
    setVotes(prev => ({ ...prev, [type]: prev[type] + 1 }));
    setVoted(true);
    try {
      await fetch(`/api/posts/${post.id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ voteType: type })
      });
    } catch (e) {
      console.error(e);
    }
  };

  const getPercent = (val) => Math.round((val / totalVotes) * 100);

  return (
    <div className="card fade-up" style={{ padding: '2rem', marginBottom: '1.5rem', background: 'var(--surface-base)', border: '1px solid var(--border-subtle)', borderRadius: '12px' }}>
      
      {/* Post Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>
            {post.avatar || '👤'}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {post.author} 
              {post.isVerified && <div style={{ background: 'var(--accent-blue)', width: 14, height: 14, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Check size={10} color="#fff" /></div>}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--mono)', marginTop: '2px' }}>{post.role} • {post.time}</div>
          </div>
        </div>
        
        {/* Tags */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {(post.tags || []).map(t => (
            <span key={t} style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Post Content */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px', lineHeight: 1.3 }}>{post.title}</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
          {post.content}
        </p>
      </div>

      {/* The Verdict System */}
      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.02)', marginBottom: '1.5rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem' }}>
          THE NETWORK VERDICT ({totalVotes} VOTES)
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          {/* BUILD */}
          <button 
            onClick={() => handleVote('build')}
            style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '1rem', background: 'var(--surface-base)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '6px', cursor: voted ? 'default' : 'pointer', transition: 'var(--ease)' }}
          >
            {voted && <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: `${getPercent(votes.build)}%`, background: 'var(--status-green)', transition: 'width 1s ease' }} />}
            <Rocket size={20} color={voted ? 'var(--status-green)' : 'var(--text-secondary)'} />
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: voted ? 'var(--status-green)' : 'var(--text-primary)' }}>BUILD {voted && `${getPercent(votes.build)}%`}</span>
          </button>

          {/* PIVOT */}
          <button 
            onClick={() => handleVote('pivot')}
            style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '1rem', background: 'var(--surface-base)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '6px', cursor: voted ? 'default' : 'pointer', transition: 'var(--ease)' }}
          >
            {voted && <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: `${getPercent(votes.pivot)}%`, background: 'var(--status-amber)', transition: 'width 1s ease' }} />}
            <RefreshCw size={20} color={voted ? 'var(--status-amber)' : 'var(--text-secondary)'} />
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: voted ? 'var(--status-amber)' : 'var(--text-primary)' }}>PIVOT {voted && `${getPercent(votes.pivot)}%`}</span>
          </button>

          {/* KILL */}
          <button 
            onClick={() => handleVote('kill')}
            style={{ position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '1rem', background: 'var(--surface-base)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '6px', cursor: voted ? 'default' : 'pointer', transition: 'var(--ease)' }}
          >
            {voted && <div style={{ position: 'absolute', bottom: 0, left: 0, height: '4px', width: `${getPercent(votes.kill)}%`, background: 'var(--status-red)', transition: 'width 1s ease' }} />}
            <Skull size={20} color={voted ? 'var(--status-red)' : 'var(--text-secondary)'} />
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: voted ? 'var(--status-red)' : 'var(--text-primary)' }}>KILL {voted && `${getPercent(votes.kill)}%`}</span>
          </button>
        </div>
      </div>

      {/* Footer Stats */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600 }}>
          <MessageSquare size={16} /> {post.comments || 0} Execution Notes
        </button>
        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'transparent', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Connect Founder <ArrowUpRight size={14} />
        </button>
      </div>

    </div>
  );
};

export default NetworkPost;
