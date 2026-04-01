import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { askInsightAssistant } from "../lib/groq";

export function InsightChat({ data }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Strategic node active. Analysis complete. Ask me anything about your death simulation or market positioning." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  const QUICK_ACTIONS = [
    "Identify my biggest risk",
    "Analyze direct competitors",
    "How do I fix my SVS score?",
    "Simulate a pivot"
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (val) => {
    const userMsg = typeof val === 'string' ? val : query.trim();
    if (!userMsg || isLoading) return;

    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setQuery("");
    setIsLoading(true);

    try {
      const response = await askInsightAssistant(userMsg, data);
      setMessages(prev => [...prev, { role: "assistant", content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: "assistant", content: "Node error: " + err.message }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!data) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[380px] max-w-[calc(100vw-48px)] flex flex-col mb-4 overflow-hidden rounded-[24px] border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)]"
            style={{ 
              background: '#09090b', 
              backgroundImage: 'radial-gradient(ellipse at top left, rgba(99, 102, 241, 0.15) 0%, transparent 70%)',
              height: '580px',
              maxHeight: 'calc(100vh - 120px)' 
            }}
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                  <Sparkles size={18} className="text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white tracking-wider">STRATEGIC ASSISTANT</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest">Neural Link Stable</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full transition-all text-white/50 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 flex flex-col gap-5 scroll-smooth"
            >
              {messages.map((m, i) => (
                <div 
                  key={i} 
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] px-5 py-4 text-[13px] leading-7 shadow-sm break-words ${
                      m.role === 'user' 
                        ? 'bg-indigo-500/20 text-indigo-100 border border-indigo-500/30 rounded-2xl rounded-tr-sm' 
                        : 'bg-white/5 text-white/90 border border-white/10 rounded-2xl rounded-tl-sm'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/5 px-4 py-3 rounded-2xl rounded-tl-sm border border-white/10 flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-1.5 h-1.5 bg-indigo-400/80 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400/80 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 bg-indigo-400/80 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Input */}
            <div className="p-4 bg-black/20 backdrop-blur-md border-t border-white/5 flex flex-col gap-4">
              {/* Quick Actions */}
              {!isLoading && messages.length < 4 && (
                <div className="flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map(action => (
                    <button
                      key={action}
                      onClick={() => handleSend(action)}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20 hover:bg-white/10 transition-colors text-left"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}

              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="relative">
                <input 
                  type="text"
                  placeholder="Intercept data or ask tactical query..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/30 outline-none transition-all placeholder:text-white/20"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={!query.trim() || isLoading}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-indigo-500/20 text-indigo-300 rounded-lg hover:bg-indigo-500/30 hover:text-indigo-200 disabled:opacity-30 disabled:hover:bg-indigo-500/20 transition-all border border-indigo-500/20"
                >
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-2xl bg-white text-black flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.2)] transition-all relative group z-[101]"
        style={{ background: 'linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)' }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500 border-2 border-white"></span>
          </span>
        )}
      </motion.button>
    </div>
  );
}
