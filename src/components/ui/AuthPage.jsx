import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { ElegantBackground } from "./ElegantBackground";

export function AuthPage({ onLogin }) {
  const [username, setUsername] = useState('');

  const handleEnter = (e) => {
    e.preventDefault();
    if (username.trim().length > 1) {
      onLogin(username);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col">
      <ElegantBackground />
      
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="card"
          style={{ width: '100%', maxWidth: '440px', padding: 'var(--s-10)', background: 'var(--bg-elevated)' }}
        >
          <div style={{ textAlign: 'center', marginBottom: 'var(--s-10)' }}>
            <div style={{ 
              width: 56, height: 56, borderRadius: 'var(--r-md)', background: 'var(--bg-app)', 
              border: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', 
              justifyContent: 'center', margin: '0 auto var(--s-6)', boxShadow: 'var(--sh-lg)' 
            }}>
              <span style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, color: 'var(--text-primary)' }}>OS</span>
            </div>
            <h1 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 800, letterSpacing: '-0.03em', color: 'var(--text-primary)', marginBottom: 'var(--s-2)' }}>Welcome to FounderOS</h1>
            <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>Enter your founder alias to securely access the execution network.</p>
          </div>

          <form onSubmit={handleEnter} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-2)' }}>
              <label style={{ fontSize: '10px', fontWeight: 800, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginLeft: 'var(--s-1)' }}>Founder Alias</label>
              <div style={{ position: 'relative' }}>
                <UserCircle2 style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} size={20} />
                <input 
                  type="text" 
                  placeholder="e.g. Suraj" 
                  className="input"
                  style={{ paddingLeft: '48px', height: '56px', fontSize: 'var(--fs-md)' }}
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                  autoFocus
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={username.trim().length < 2}
              className={`btn ${username.trim().length >= 2 ? 'btn-white' : ''}`}
              style={{ width: '100%', height: '56px', fontSize: 'var(--fs-md)', fontWeight: 700, borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--s-2)' }}
            >
              Authenticate <ArrowRight size={20} />
            </button>
          </form>

          <div style={{ marginTop: 'var(--s-10)', display: 'flex', justifyContent: 'center' }}>
            <div className="badge" style={{ padding: 'var(--s-2) var(--s-4)', gap: 'var(--s-2)', background: 'var(--bg-app)', borderColor: 'var(--surface-border)' }}>
              <ShieldCheck size={16} color="var(--status-green)" />
              <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontWeight: 600 }}>Local connection secured</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
