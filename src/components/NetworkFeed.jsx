import { useState, useEffect } from 'react';
import NetworkPost from './NetworkPost';
import { Swords, Filter, Zap, Loader2 } from 'lucide-react';

const NetworkFeed = () => {
  const [filter, setFilter] = useState('all');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts');
      const data = await res.json();
      setPosts(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDeploy = async () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle, content: newContent, tags: ['DEPLOYMENT'] }),
    });
    setNewTitle('');
    setNewContent('');
    fetchPosts();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1rem 6rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '2rem' }}>
        <div style={{ width: 40, height: 40, background: 'rgba(239,68,68,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Swords size={20} color="var(--status-red)" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, margin: 0, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>THE BATTLEFIELD</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>High-signal execution. Deploy your ideas, receive brutal network verdicts.</p>
        </div>
      </div>

      {/* Deploy Composer */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
        <input 
          placeholder="Title: What are you building?"
          value={newTitle}
          onChange={e => setNewTitle(e.target.value)}
          style={{ 
            width: '100%', background: 'transparent', border: 'none', 
            color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 600, outline: 'none', marginBottom: '10px' 
          }}
        />
        <textarea 
          placeholder="Deploy an idea, problem, or hiring need to the network..."
          value={newContent}
          onChange={e => setNewContent(e.target.value)}
          style={{ 
            width: '100%', minHeight: '80px', background: 'transparent', border: 'none', 
            color: 'var(--text-secondary)', fontSize: '1.05rem', resize: 'none', outline: 'none' 
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
           <div style={{ display: 'flex', gap: '8px' }}>
             <button style={{ background: 'var(--surface-base)', border: '1px solid var(--border-subtle)', color: 'var(--text-secondary)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.75rem', fontWeight: 600 }}>+ Add Tag</button>
           </div>
           <button onClick={handleDeploy} disabled={!newTitle || !newContent} className="btn btn-primary" style={{ padding: '8px 24px', fontSize: '0.9rem' }}>
             <Zap size={14} /> DEPLOY
           </button>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-tertiary)', fontSize: '0.8rem', fontWeight: 700, marginRight: '1rem' }}>
          <Filter size={14} /> FILTER:
        </div>
        {['all', 'SaaS', 'AI', 'Roast My Idea', 'Hiring'].map(f => (
          <button 
            key={f}
            onClick={() => setFilter(f.toLowerCase())}
            style={{ 
              background: filter === f.toLowerCase() ? 'var(--text-primary)' : 'transparent',
              color: filter === f.toLowerCase() ? 'var(--bg-base)' : 'var(--text-secondary)',
              border: filter === f.toLowerCase() ? 'none' : '1px solid var(--border-subtle)',
              padding: '4px 12px', borderRadius: '14px', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
              transition: 'var(--ease)'
            }}
          >
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Feed */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {loading ? (
           <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem', color: 'var(--text-tertiary)' }}><Loader2 className="spinner" size={32} /></div>
        ) : posts.length === 0 ? (
           <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-tertiary)' }}>No posts deployed yet.</div>
        ) : (
          posts.map(post => <NetworkPost key={post.id} post={post} />)
        )}
      </div>

    </div>
  );
};

export default NetworkFeed;
