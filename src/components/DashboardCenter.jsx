import { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { TrendingUp, AlertTriangle, Zap, ArrowLeft, Code2, Skull, Target, Square, CheckSquare, CheckCircle2, Swords } from 'lucide-react';
import ExecutionRoadmap from './ExecutionRoadmap';
import SvsRing from './SvsRing';

const LOADING_PHASES = [
  'INTERCEPTING IDEA...',
  'DEPLOYING 4 AI AGENTS...',
  'CALCULATING SURVIVAL PROBABILITY...',
  'ASSEMBLING VERDICT...',
  'SCRAPING WEB FOR LIVE COMPETITORS...'
];

// --- Sub-components ---

const MB = ({ label, value, color }) => (
  <div className="flex flex-col gap-2 flex-1 min-w-[120px]">
    <div className="flex justify-between items-end">
      <span className="text-[10px] font-bold text-white/30 tracking-widest uppercase">{label}</span>
      <span className="text-xs font-bold text-white" style={{ color }}>{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-1000"
        style={{ width: `${value}%`, background: color }}
      />
    </div>
  </div>
);

// Custom Recharts tooltip for Death Simulator
const DeathTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className="glass" style={{ borderRadius: 'var(--r-md)', padding: 'var(--s-3) var(--s-4)', fontSize: 'var(--fs-xs)', maxWidth: '240px', boxShadow: 'var(--sh-lg)', border: '1px solid var(--status-red)' }}>
        <p style={{ color: 'var(--status-red)', fontWeight: 800, marginBottom: 'var(--s-1)', textTransform: 'uppercase' }}>Month {d.month} — {d.cash}% Cash</p>
        <p style={{ color: 'var(--text-primary)', lineHeight: 1.4, fontWeight: 500 }}>{d.event}</p>
      </div>
    );
  }
  return null;
};

// Chat Flow Debate Component
const ChatSequence = ({ roles }) => {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (!roles) return;
    const seq = [
      { id: 'investor', role: 'Investor', icon: TrendingUp, color: 'var(--status-red)', data: roles.investor, delay: 500 },
      { id: 'builder', role: 'Builder', icon: Code2, color: 'var(--accent-blue)', data: roles.builder, delay: 2500 },
      { id: 'marketer', role: 'Marketer', icon: Target, color: 'var(--status-amber)', data: roles.marketer, delay: 4500 }
    ];

    let timers = [];
    setMessages([]);
    seq.forEach((msg) => {
      const t = setTimeout(() => {
        setMessages(prev => [...prev, msg]);
      }, msg.delay);
      timers.push(t);
    });

    return () => timers.forEach(clearTimeout);
  }, [roles]);

  return (
    <div className="chat-flow" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-6)', marginTop: 'var(--s-4)' }}>
      {messages.map((msg, i) => {
        const Icon = msg.icon;
        return (
          <div key={i} className="fade-up" style={{ display: 'flex', gap: 'var(--s-4)', alignItems: 'flex-start' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--r-md)', background: 'var(--bg-elevated)', border: `1px solid ${msg.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Icon size={18} color={msg.color} />
            </div>
            <div className="chat-bubble ai" style={{ flex: 1, borderTopLeftRadius: 0, padding: 'var(--s-4)', border: '1px solid var(--surface-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)', marginBottom: 'var(--s-2)' }}>
                <span style={{ fontSize: 'var(--fs-xs)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: msg.color }}>{msg.role}</span>
                <span style={{ fontSize: 'var(--fs-xs)', color: 'var(--text-tertiary)', fontFamily: 'var(--mono)' }}>verified</span>
              </div>
              <p style={{ fontSize: 'var(--fs-md)', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4, marginBottom: 'var(--s-2)' }}>
                "{msg.data?.punchline}"
              </p>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {msg.data?.rationale}
              </p>
            </div>
          </div>
        );
      })}
      {messages.length < 3 && (
        <div className="fade-in" style={{ display: 'flex', gap: '1rem', alignItems: 'center', paddingLeft: '4px', marginTop: '10px' }}>
          <div style={{ width: 28, height: 28, borderRadius: '6px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="pulse-dot" style={{ width: 4, height: 4, background: 'var(--text-tertiary)' }} />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', fontStyle: 'italic' }}>AI is typing...</span>
        </div>
      )}
    </div>
  );
};

// Action Engine Checklist
const ActionEngine = ({ tasks = [] }) => {
  const [done, setDone] = useState([]);
  const toggle = (i) => setDone(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);

  return (
    <div className="action-engine">
      <div className="card-title" style={{ color: 'var(--accent)', borderBottomColor: 'var(--accent-soft)' }}>
        🚀 Strategic Directives
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-3)' }}>
        {tasks.map((t, i) => (
          <div key={i} className={`action-task ${done.includes(i) ? 'done' : ''}`} onClick={() => toggle(i)} style={{
            padding: 'var(--s-4)', border: '1px solid var(--surface-border)', background: 'var(--bg-surface)',
            borderLeft: done.includes(i) ? '1px solid var(--surface-border)' : '3px solid var(--accent-blue)'
          }}>
            <div className="action-task-check">
              {done.includes(i)
                ? <CheckSquare size={20} color="var(--status-green)" />
                : <Square size={20} color="var(--text-tertiary)" />
              }
            </div>
            <div className="action-task-body">
              <div className="action-priority" style={{ color: 'var(--accent-blue)', fontWeight: 800 }}>PRIORITY {t.priority}</div>
              <div style={{ fontSize: 'var(--fs-base)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 'var(--s-1)' }}>{t.task}</div>
              <div style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{t.why}</div>
            </div>
          </div>
        ))}
      </div>
      {done.length === tasks.length && tasks.length > 0 && (
        <div className="badge" style={{ width: '100%', justifyContent: 'center', padding: 'var(--s-3)', background: 'var(--accent-soft)', color: 'var(--status-green)', borderColor: 'var(--status-green)' }}>
          <CheckCircle2 size={16} /> ALL DIRECTIVES EXECUTED.
        </div>
      )}
    </div>
  );
};

// Main Dashboard
const DashboardCenter = ({ view, loading, loadingPhase = 0, data, ideaStats, error, onGenerateBuild, onReturnToDash }) => {
  if (error) return (
    <div className="center-fill fade-up">
      <div className="empty-ico" style={{ background: 'var(--status-red)', color: '#fff' }}>⚠️</div>
      <div className="empty-h">Engine Error</div>
      <div className="empty-p">{error}</div>
    </div>
  );

  if (loading) return (
    <div className="center-fill fade-in">
      <div className="spinner" />
      <div className="empty-h" style={{ fontSize: '0.85rem' }}>{LOADING_PHASES[loadingPhase] || LOADING_PHASES[0]}</div>
      <div className="empty-p" style={{ fontSize: '0.75rem' }}>Running internal logic and competitor parsing.</div>
    </div>
  );

  if (!data) return (
    <div className="center-fill fade-up">
      <div className="empty-ico"><Zap size={20} color="var(--accent)" /></div>
      <div className="empty-h" style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>COMMAND CENTER ONLINE</div>
      <div className="empty-p">Initialize strategy via command prompt.</div>
    </div>
  );

  if (view === 'build') return (
    <ExecutionRoadmap
      ideaStats={ideaStats}
      data={data}
      onReturnToDash={onReturnToDash}
    />
  );

  const svs = data.scores?.svs || {};
  const m = svs.metrics || {};
  const score = svs.score || 0;
  const good = score >= 60;
  const mid = score >= 45;

  const verdictStyle = good
    ? { color: 'var(--status-green)', border: '1px solid var(--status-green)', bg: 'rgba(16,185,129,0.05)' }
    : mid
      ? { color: 'var(--status-amber)', border: '1px solid var(--status-amber)', bg: 'rgba(245,158,11,0.05)' }
      : { color: 'var(--status-red)', border: '1px solid var(--status-red)', bg: 'rgba(239,68,68,0.05)' };

  const verdictLabel = good ? 'PROCEED TO MVP' : mid ? 'PIVOT OR REWORK' : 'KILL IDEA IMMEDIATELY';

  const deathData = data.deathSimulation || [];
  const deathMonths = deathData.length > 0 ? deathData.find(d => d.cash === 0)?.month || deathData[deathData.length - 1]?.month : 0;
  const actionTasks = data.actionEngine?.tasks || [];

  const pitchPrep = data.pitchPrep || { criticalQuestions: [], hiddenFacts: [] };

  return (
    <div className="fade-up" style={{ paddingBottom: 'var(--s-20)', maxWidth: '1200px', margin: '0 auto' }}>

      {/* ── VERDICT BANNER ── */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--surface-border)', paddingBottom: 'var(--s-10)', marginBottom: 'var(--s-10)', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 'var(--fs-2xl)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 'var(--s-1)' }}>
            Strategic Digest
          </h1>
          <p className="text-sm text-white/40 font-medium">Neural engine analysis complete. Intercepted market signals below.</p>
        </div>
        <div className="badge" style={{
          padding: 'var(--s-3) var(--s-6)', gap: 'var(--s-2)',
          borderColor: verdictStyle.color, background: verdictStyle.bg, color: verdictStyle.color,
          fontSize: 'var(--fs-sm)', fontWeight: 800, letterSpacing: '0.05em', borderRadius: 'var(--r-md)'
        }}>
          <div className="pulse-dot" style={{ width: 8, height: 8, background: verdictStyle.color, borderRadius: '50%' }} />
          VERDICT: {verdictLabel}
        </div>
      </div>

      {/* ── CORE METRICS PILLARS ── */}
      <div className="card" style={{ padding: 'var(--s-8)', marginBottom: 'var(--s-10)', background: 'rgba(255,255,255,0.01)' }}>
        <div className="card-title text-[11px] tracking-[0.2em] opacity-40 mb-6 border-none">
          SYSTEM HEALTH: 5-PILLAR SURVIVAL ANALYSIS
        </div>
        <div className="flex flex-wrap gap-8">
          <MB label="Market Demand" value={m.marketDemand || 0} color="var(--accent)" />
          <MB label="Competition" value={m.competition || 0} color="var(--status-red)" />
          <MB label="Monetization" value={m.monetization || 0} color="var(--status-green)" />
          <MB label="Execution" value={m.executionDifficulty || 0} color="var(--accent-blue)" />
          <MB label="Timing" value={m.timing || 0} color="var(--status-amber)" />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--s-10)' }}>
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-10)' }}>
          {/* Survival Score Hero */}
          <div className="stat-card" style={{ gap: 'var(--s-8)', padding: 'var(--s-10)', background: 'var(--bg-elevated)', border: '1px solid var(--surface-border-strong)' }}>
            <SvsRing score={score} size={100} stroke={12} />
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div className="stat-val" style={{ fontSize: 'var(--fs-3xl)' }}>{score}/100</div>
              <div className="stat-lbl" style={{ color: 'var(--accent)' }}>Survival Potential</div>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-secondary)', marginTop: 'var(--s-2)', lineHeight: 1.5 }}>{svs.statusText}</p>
            </div>
          </div>

          {/* ── NEURAL INTERCEPT: BATTLE BRIEFING ── */}
          <div className="fade-up relative h-full w-full overflow-hidden rounded-[32px] border border-white/10 bg-[#0c0c0e] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
            <div className="absolute top-3 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 opacity-50" />

            <div className="relative z-20 p-10 pt-[250px]">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Swords size={20} className="text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white tracking-tight uppercase leading-none">Battle Briefing</h3>
                  <p className="text-[11px] text-white/30 font-bold uppercase tracking-[0.2em] mt-1.5">Neural Intercept Case 0812</p>
                </div>
              </div>

              {/* Pitch Prep: Investor Interrogation */}
              <div className="mb-12">
                <div className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-4">
                  <span>Adversarial Interrogation</span>
                  <div className="flex-1 h-px bg-indigo-500/10" />
                </div>
                <div className="grid gap-4">
                  {(data.pitchPrep?.criticalQuestions || ["Calculating critical interrogation nodes..."]).map((q, i) => (
                    <div key={i} className="group glass-heavy p-6 rounded-2xl border-white/5 hover:border-indigo-500/30 transition-all flex gap-4 items-start">
                      <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-[10px] font-black text-white/20 group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-all shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-[15px] font-bold text-white/90 leading-snug group-hover:text-white transition-colors">
                        "{q}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hidden Strategic Assumptions (Merged) */}
              <div>
                <div className="text-[10px] font-black text-amber-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-4">
                  <span>Hidden Strategic Gaps</span>
                  <div className="flex-1 h-px bg-amber-500/10" />
                </div>
                <div className="grid gap-3">
                  {[
                    ...(data.pitchPrep?.hiddenFacts || []),
                    ...(data.critique?.weakAssumptions || [])
                  ].slice(0, 5).map((f, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.03] transition-all">
                      <AlertTriangle size={14} className="text-amber-500 shrink-0 mt-1" />
                      <p className="text-[13px] text-white/60 font-medium leading-relaxed">
                        <span className="text-white/80 font-bold uppercase text-[10px] tracking-wider block mb-0.5">Assumption Node:</span>
                        {f}
                      </p>
                    </div>
                  ))}
                  {(!data.pitchPrep?.hiddenFacts?.length && !data.critique?.weakAssumptions?.length) && (
                    <div className="text-xs text-white/20 italic p-4 text-center border border-dashed border-white/5 rounded-xl">
                      No structural assumptions detected for this node.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-10)' }}>
          <div className="card">
            <div className="card-title">
              <Swords size={20} color="var(--status-amber)" />
              Strategic Debate
            </div>
            <ChatSequence roles={data.roles} />
          </div>

          <div className="card">
            <ActionEngine tasks={actionTasks} />
          </div>
        </div>
      </div>

      {/* DEATH SIMULATION (Full Width for Clarity) */}
      {deathData.length > 0 && (
        <div className="card mt-10" style={{ boxShadow: '0 0 60px rgba(239,68,68,0.05)', borderColor: 'rgba(239,68,68,0.2)', padding: 'var(--s-10)' }}>
          <div style={{ marginBottom: 'var(--s-8)', display: 'flex', alignItems: 'center', gap: 'var(--s-6)' }}>
            <div style={{ width: 56, height: 56, background: 'rgba(239,68,68,0.1)', borderRadius: 'var(--r-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Skull size={32} color="var(--status-red)" />
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--fs-xl)', fontWeight: 800, color: 'var(--status-red)', textTransform: 'uppercase', margin: 0, letterSpacing: '-0.02em' }}>
                Cash Attrition & Failure Threshold
              </h2>
              <p style={{ fontSize: 'var(--fs-sm)', color: 'var(--text-tertiary)', lineHeight: 1.4, marginTop: 'var(--s-1)' }}>Simulation of default failure within {deathMonths} months.</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={deathData} margin={{ top: 10, right: 30, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(239,68,68,0.1)" />
              <XAxis dataKey="month" tickFormatter={v => `M${v}`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-tertiary)', fontWeight: 600 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--text-tertiary)' }} tickFormatter={v => `${v}%`} domain={[0, 100]} />
              <Tooltip content={<DeathTooltip />} cursor={{ stroke: 'rgba(239,68,68,0.2)', strokeWidth: 2 }} />
              <ReferenceLine y={20} stroke="rgba(239,68,68,0.4)" strokeDasharray="4 4" label={{ value: 'DEFAULT FAILURE', position: 'insideRight', fontSize: 10, fill: 'var(--status-red)', fontWeight: 800 }} />
              <Line type="stepAfter" dataKey="cash" stroke="var(--status-red)" strokeWidth={4} dot={{ r: 5, fill: 'var(--bg-app)', stroke: 'var(--status-red)', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── UPSIDE POTENTIAL: NEURAL OPTIMIZATION ── */}
      {data.marketPivot && (
        <div className="fade-up mt-20 holographic-mesh rounded-[48px] border border-white/10 overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
          <div className="relative z-10 p-12">

            {/* Header: Value Proposition */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                    <TrendingUp size={24} className="text-indigo-400" />
                  </div>
                  <span className="text-[12px] font-black text-indigo-400 uppercase tracking-[0.3em]">Neural Opportunity</span>
                </div>
                <h2 className="text-5xl font-black text-white tracking-tighter leading-[0.95] mb-6 italic">
                  UPSIDE <span className="text-white/20">POTENTIAL</span>
                </h2>
                <p className="text-xl text-white/50 leading-relaxed font-medium">
                  We've identified specific market nodes where your success rate can be mathematically increased by adopting AI-optimized directives.
                </p>
              </div>

              {/* Floating Success Badge */}
              <div className="relative group">
                <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full group-hover:bg-emerald-500/40 transition-all" />
                <div className="relative glass-heavy px-8 py-6 rounded-[32px] border-emerald-500/30 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Potential Gain</span>
                  <div className="text-4xl font-black text-white tracking-tighter">+15% <span className="text-emerald-400 text-2xl">SVS</span></div>
                </div>
              </div>
            </div>

            {/* Neural Context Box */}
            <div className="glass-heavy rounded-[32px] p-10 mb-12 border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50" />
              <div className="text-[11px] font-black text-white/30 tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                Actual Market Reality
              </div>
              <p className="text-2xl text-white/90 leading-snug font-bold tracking-tight">
                "{data.marketPivot.trendingDemand}"
              </p>
            </div>

            {/* Directive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {(data.marketPivot.suggestedFeatures || []).map((feat, idx) => (
                <div key={idx} className="glass-heavy p-8 rounded-[32px] border-white/5 hover:border-indigo-500/40 transition-all duration-500 group relative flex flex-col h-full">
                  <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-100 transition-opacity">
                    <Zap size={24} className="text-indigo-400" />
                  </div>
                  <div className="mb-8">
                    <div className="inline-flex px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold text-indigo-400 uppercase mb-4">
                      Neural Directive 0{idx + 1}
                    </div>
                    <h3 className="text-xl font-black text-white leading-tight mb-4 group-hover:text-indigo-400 transition-colors">
                      {feat.feature}
                    </h3>
                  </div>
                  <div className="mt-auto border-t border-white/5 pt-6">
                    <p className="text-sm text-white/40 leading-relaxed font-medium">
                      <strong className="text-white/60 block mb-1">STRATEGIC IMPACT:</strong>
                      {feat.impact}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Engine Disclaimer */}
            <div className="flex items-center gap-4 py-8 px-10 rounded-[24px] bg-white/[0.02] border border-white/5">
              <AlertTriangle size={20} className="text-white/20 shrink-0" />
              <p className="text-[12px] text-white/30 font-medium leading-relaxed">
                <strong className="text-white/50">ENGINE NOTE:</strong> These directives are derived from adversarial cross-referencing of your defense answers against live competitor gaps. Integration of these nodes is recommended for roadmap generation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── FINAL STRATEGIC DECISION ── */}
      <div className="mt-56 text-center pb-24">
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-black text-white/40 uppercase tracking-[0.3em] mb-10">
          Neural Termination Point
        </div>
        <h2 className="text-7xl font-black text-white tracking-tighter leading-[0.9] mb-8">
          EXECUTE OR <span className="text-white/10">TERMINATE?</span>
        </h2>
        <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed font-medium mb-16">
          The simulation has concluded. You have the market intel, the competitive baseline, and the death simulation. Decide the path of your vision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
          <button
            className="group relative px-12 py-6 rounded-[24px] overflow-hidden transition-all duration-500 hover:scale-[1.02]"
            onClick={() => window.location.reload()}
          >
            <div className="absolute inset-0 bg-red-500/10 border border-red-500/20 group-hover:bg-red-500/20 transition-all" />
            <div className="relative flex items-center gap-4 text-red-400">
              <Skull size={24} />
              <span className="text-lg font-black uppercase tracking-widest">Kill Simulation</span>
            </div>
          </button>

          <button
            className="group relative px-16 py-6 rounded-[24px] overflow-hidden transition-all duration-500 hover:scale-[1.05] hover:shadow-[0_20px_50px_rgba(255,255,255,0.15)]"
            onClick={onGenerateBuild}
          >
            <div className="absolute inset-0 bg-white" />
            <div className="relative flex items-center gap-4 text-black">
              <Code2 size={24} />
              <span className="text-lg font-black uppercase tracking-widest">Commit to Roadmap</span>
            </div>
          </button>
        </div>
      </div>

    </div>
  );
};

export default DashboardCenter;
