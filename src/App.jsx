import { useState, useEffect, useCallback } from 'react';
import { scrutinizeIdea, generateInterrogationQuestions, gatherCompetitorIntel } from './lib/groq';
import { DEMO_TEMPLATES } from './lib/demoTemplates';
import DashboardCenter from './components/DashboardCenter';
import MultiAIPanel from './components/MultiAIPanel';
import Interrogation from './components/Interrogation';
import { AnimatedAIChat } from './components/ui/animated-ai-chat';
import GlobalNav from './components/GlobalNav';
import NetworkFeed from './components/NetworkFeed';
import { HeroGeometric } from './components/ui/shape-landing-hero';
import { AuthPage } from './components/ui/AuthPage';
import { ElegantBackground } from './components/ui/ElegantBackground';
import { InsightChat } from './components/InsightChat';

function App() {
  const [ideaStats, setIdeaStats] = useState(() => {
    const saved = localStorage.getItem('fos_idea_stats');
    return saved ? JSON.parse(saved) : { idea: '', iterations: 0, defenseLog: null };
  });
  const [interrogationQuestions, setInterrogationQuestions] = useState([]);
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('fos_analysis_data');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState(() => {
    const saved = localStorage.getItem('fos_current_view');
    return saved || 'input';
  });
  const [loadingPhase, setLoadingPhase] = useState(0);
  const [activeApp, setActiveApp] = useState('engine'); // 'engine' | 'network'
  
  // ── PANEL RESIZING LOGIC ──
  const [panelWidth, setPanelWidth] = useState(240);
  const [isResizing, setIsResizing] = useState(false);

  const startResizing = useCallback(() => setIsResizing(true), []);
  const stopResizing = useCallback(() => setIsResizing(false), []);

  const resize = useCallback((e) => {
    if (isResizing) {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth > 150 && newWidth < 600) {
        setPanelWidth(newWidth);
      }
    }
  }, [isResizing]);

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);

  // ── PERSISTENCE ENGINE ──
  useEffect(() => {
    localStorage.setItem('fos_idea_stats', JSON.stringify(ideaStats));
    localStorage.setItem('fos_analysis_data', JSON.stringify(data));
    localStorage.setItem('fos_current_view', view);
  }, [ideaStats, data, view]);

  const initialUser = localStorage.getItem('founder_alias');
  const [user, setUser] = useState(initialUser || '');
  const [flowStage, setFlowStage] = useState(initialUser ? 'app' : 'landing'); // 'landing' | 'auth' | 'app'

  const handleLogin = (name) => {
    localStorage.setItem('founder_alias', name);
    setUser(name);
    setFlowStage('app');
  };

  useEffect(() => {
    if (!loading) { setLoadingPhase(0); return; }
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % 5;
      setLoadingPhase(idx);
    }, 1800);
    return () => clearInterval(interval);
  }, [loading]);

  useEffect(() => {
    const root = document.getElementById('root');
    if (!root) return;
    
    root.classList.remove('input-view', 'network-app');
    
    if (activeApp === 'network') {
      root.classList.add('network-app');
    } else if (view === 'input') {
      root.classList.add('input-view');
    }
  }, [view, activeApp]);

  const handleCommandSubmit = useCallback(async (ideaText) => {
    if (!ideaText.trim()) return;
    setLoading(true);
    setError(null);
    setIdeaStats(prev => ({ ...prev, idea: ideaText }));
    setView('interrogation');
    try {
      const q = await generateInterrogationQuestions(ideaText, false);
      setInterrogationQuestions(q);
    } catch (err) {
      setError(err.message || 'Failed to generate questions.');
      setView('input');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmitDefense = useCallback(async (answers) => {
    setLoading(true);
    setError(null);
    setView('dashboard');

    let contextString = `Raw Idea: ${ideaStats.idea}\n\n`;
    interrogationQuestions.forEach((q, idx) => {
      contextString += `Q: ${q.text || q}\nFounder's Defense: ${answers[idx]}\n\n`;
    });

    try {
      setLoadingPhase(4); // Trigger web search phase
      const competitors = await gatherCompetitorIntel(ideaStats.idea) || [];
      const result = await scrutinizeIdea(contextString, competitors);
      setData(result);
      
      const defenseLog = interrogationQuestions.map((q, idx) => ({
        question: q.text || q,
        answer: answers[idx]
      }));
      setIdeaStats(prev => ({ ...prev, iterations: prev.iterations + 1, defenseLog }));
    } catch (err) {
      setError(err.message || 'Engine error.');
    } finally {
      setLoading(false);
    }
  }, [ideaStats.idea, interrogationQuestions]);

  const handleGenerateBuild = () => setView('build');
  const handleReturnToDash = () => setView('dashboard');

  // DEMO MODE — loads pre-built template data instantly, no API calls
  const handleDemoLoad = useCallback((templateId) => {
    const template = DEMO_TEMPLATES.find(t => t.id === templateId);
    if (!template) return;
    setIdeaStats({
      idea: template.idea,
      iterations: 1,
      defenseLog: template.defenseLog
    });
    setData(template.result);
    setError(null);
    setLoading(false);
    setView('dashboard');
  }, []);

  const showInterrogation = view === 'interrogation' && !loading && interrogationQuestions.length > 0;
  const showDashboard = !showInterrogation;

  const handleResetSession = useCallback(() => {
    localStorage.removeItem('fos_idea_stats');
    localStorage.removeItem('fos_analysis_data');
    localStorage.removeItem('fos_current_view');
    setIdeaStats({ idea: '', iterations: 0, defenseLog: null });
    setData(null);
    setView('input');
  }, []);

  if (flowStage === 'landing') {
    return (
      <HeroGeometric 
         badge="FounderOS | The Execution System"
         title1="Execute Your"
         title2="Startup Vision"
         onGetStarted={() => setFlowStage('auth')}
      />
    );
  }

  if (flowStage === 'auth') {
    return (
      <AuthPage onLogin={handleLogin} />
    );
  }

  return (
    <div className="h-screen w-full relative bg-[#030303] text-white overflow-hidden">
      <ElegantBackground showShapes={flowStage !== 'app' || view === 'input'} />
      
      <div className="absolute inset-0 z-10 flex flex-col overflow-hidden">
        <GlobalNav activeApp={activeApp} setActiveApp={setActiveApp} idea={ideaStats.idea} user={user} onReset={handleResetSession} />

        <div className="flex-1 flex overflow-hidden">
          {activeApp === 'network' ? (
            <main className="main-workspace flex-1" style={{ padding: 0 }}>
              <NetworkFeed user={user} />
            </main>
          ) : (
            <>
              <main className="main-workspace flex-1">
                {view === 'input' && (
                  <AnimatedAIChat onSubmit={handleCommandSubmit} onDemoLoad={handleDemoLoad} />
                )}

                {showInterrogation && (
                  <Interrogation
                    idea={ideaStats.idea}
                    questions={interrogationQuestions}
                    onSubmitDefense={handleSubmitDefense}
                    isBrutal={false}
                  />
                )}
                {showDashboard && view !== 'input' && (
                  <DashboardCenter
                    view={view === 'interrogation' && loading ? 'input' : view}
                    loading={loading}
                    loadingPhase={loadingPhase}
                    data={data}
                    ideaStats={ideaStats}
                    error={error}
                    onGenerateBuild={handleGenerateBuild}
                    onReturnToDash={handleReturnToDash}
                  />
                )}
              </main>

              {view !== 'input' && (
                <>
                  <div 
                    className={`resizer ${isResizing ? 'active' : ''}`} 
                    onMouseDown={startResizing}
                  />
                  <MultiAIPanel data={data} loading={loading} style={{ width: `${panelWidth}px` }} />
                </>
              )}
            </>
          )}
        </div>
        
        {activeApp === 'engine' && view === 'dashboard' && data && (
          <InsightChat data={data} />
        )}
      </div>
    </div>
  );
}

export default App;
