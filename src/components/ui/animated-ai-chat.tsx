"use client";

import { useEffect, useRef, useCallback, useTransition } from "react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
    Image,
    FileUp,
    Figma,
    Monitor,
    CircleUserRound,
    ArrowUp,
    Paperclip,
    Plus,
    Send,
    X,
    Loader2,
    Sparkles,
    Command,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import * as React from "react"

interface UseAutoResizeTextareaProps {
    minHeight: number;
    maxHeight?: number;
}

function useAutoResizeTextarea({
    minHeight,
    maxHeight,
}: UseAutoResizeTextareaProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustHeight = useCallback(
        (reset?: boolean) => {
            const textarea = textareaRef.current;
            if (!textarea) return;

            if (reset) {
                textarea.style.height = `${minHeight}px`;
                return;
            }

            textarea.style.height = `${minHeight}px`;
            const newHeight = Math.max(
                minHeight,
                Math.min(
                    textarea.scrollHeight,
                    maxHeight ?? Number.POSITIVE_INFINITY
                )
            );

            textarea.style.height = `${newHeight}px`;
        },
        [minHeight, maxHeight]
    );

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = `${minHeight}px`;
        }
    }, [minHeight]);

    useEffect(() => {
        const handleResize = () => adjustHeight();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [adjustHeight]);

    return { textareaRef, adjustHeight };
}

interface CommandSuggestion {
    icon: React.ReactNode;
    label: string;
    description: string;
    prefix: string;
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  containerClassName?: string;
  showRing?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, containerClassName, showRing = true, ...props }, ref) => {
    const [isFocused, setIsFocused] = React.useState(false);
    
    return (
      <div className={cn(
        "relative",
        containerClassName
      )}>
        <textarea
          className={cn(
            "flex min-h-[60px] w-full rounded-md px-3 py-2 text-sm",
            "transition-all duration-200 ease-in-out",
            "disabled:cursor-not-allowed disabled:opacity-50",
            showRing ? "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0" : "",
            className
          )}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)'
          }}
          ref={ref}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        
        {showRing && isFocused && (
          <motion.span 
            className="absolute inset-0 rounded-md pointer-events-none ring-2 ring-offset-0 ring-zinc-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
        )}

        {props.onChange && (
          <div 
            className="absolute bottom-2 right-2 opacity-0 w-2 h-2 bg-zinc-500 rounded-full"
            style={{
              animation: 'none',
            }}
            id="textarea-ripple"
          />
        )}
      </div>
    )
  }
)
Textarea.displayName = "Textarea"

export function AnimatedAIChat({ onSubmit, onDemoLoad }: { onSubmit?: (value: string) => void; onDemoLoad?: (templateId: string) => void }) {
    const [value, setValue] = useState("");
    const [attachments, setAttachments] = useState<string[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [isPending, startTransition] = useTransition();
    const [activeSuggestion, setActiveSuggestion] = useState<number>(-1);
    const [showCommandPalette, setShowCommandPalette] = useState(false);
    const [recentCommand, setRecentCommand] = useState<string | null>(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const { textareaRef, adjustHeight } = useAutoResizeTextarea({
        minHeight: 140,
        maxHeight: 400,
    });
    const [inputFocused, setInputFocused] = useState(false);
    const commandPaletteRef = useRef<HTMLDivElement>(null);

    const commandSuggestions: CommandSuggestion[] = [
        { 
            icon: <Image className="w-4 h-4" />, 
            label: "Clone UI", 
            description: "Generate a UI from a screenshot", 
            prefix: "/clone" 
        },
        { 
            icon: <Figma className="w-4 h-4" />, 
            label: "Import Figma", 
            description: "Import a design from Figma", 
            prefix: "/figma" 
        },
        { 
            icon: <Monitor className="w-4 h-4" />, 
            label: "Create Page", 
            description: "Generate a new web page", 
            prefix: "/page" 
        },
        { 
            icon: <Sparkles className="w-4 h-4" />, 
            label: "Improve", 
            description: "Improve existing UI design", 
            prefix: "/improve" 
        },
    ];

    useEffect(() => {
        if (value.startsWith('/') && !value.includes(' ')) {
            setShowCommandPalette(true);
            
            const matchingSuggestionIndex = commandSuggestions.findIndex(
                (cmd) => cmd.prefix.startsWith(value)
            );
            
            if (matchingSuggestionIndex >= 0) {
                setActiveSuggestion(matchingSuggestionIndex);
            } else {
                setActiveSuggestion(-1);
            }
        } else {
            setShowCommandPalette(false);
        }
    }, [value]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            const commandButton = document.querySelector('[data-command-button]');
            
            if (commandPaletteRef.current && 
                !commandPaletteRef.current.contains(target) && 
                !commandButton?.contains(target)) {
                setShowCommandPalette(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (showCommandPalette) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveSuggestion(prev => 
                    prev < commandSuggestions.length - 1 ? prev + 1 : 0
                );
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveSuggestion(prev => 
                    prev > 0 ? prev - 1 : commandSuggestions.length - 1
                );
            } else if (e.key === 'Tab' || e.key === 'Enter') {
                e.preventDefault();
                if (activeSuggestion >= 0) {
                    const selectedCommand = commandSuggestions[activeSuggestion];
                    setValue(selectedCommand.prefix + ' ');
                    setShowCommandPalette(false);
                    
                    setRecentCommand(selectedCommand.label);
                    setTimeout(() => setRecentCommand(null), 3500);
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                setShowCommandPalette(false);
            }
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            if (value.trim()) {
                handleSendMessage();
            }
        }
    };

    const handleSendMessage = () => {
        if (value.trim()) {
            const message = value.trim();
            startTransition(() => {
                setIsTyping(true);
                setTimeout(() => {
                    setIsTyping(false);
                    setValue("");
                    adjustHeight(true);
                    if (onSubmit) {
                        onSubmit(message);
                    }
                }, 1800); // 1.8s delay to sell the "Thinking" SaaS illusion as per plan
            });
        }
    };

    const handleAttachFile = () => {
        const mockFileName = `file-${Math.floor(Math.random() * 1000)}.pdf`;
        setAttachments(prev => [...prev, mockFileName]);
    };

    const removeAttachment = (index: number) => {
        setAttachments(prev => setAttachments(prev.filter((_, i) => i !== index)));
    };
    
    const selectCommandSuggestion = (index: number) => {
        const selectedCommand = commandSuggestions[index];
        setValue(selectedCommand.prefix + ' ');
        setShowCommandPalette(false);
        
        setRecentCommand(selectedCommand.label);
        setTimeout(() => setRecentCommand(null), 2000);
    };

    return (
        <div className="flex flex-col w-full flex-1 items-center justify-center bg-transparent text-white relative overflow-hidden" style={{ minHeight: '100%' }}>
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
                {/* Background removed for cleaner aesthetic */}
            </div>
            <div className="w-full max-w-2xl mx-auto px-6 relative z-10">
                <motion.div
                    className="flex flex-col gap-8"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                >
                    <div className="text-center">
                        <motion.h1
                            className="text-5xl font-bold text-white mb-3"
                            style={{ fontFamily: 'var(--font)', letterSpacing: '-0.025em' }}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1, duration: 0.5 }}
                        >
                            What's your idea?
                        </motion.h1>
                        <motion.p
                            className="text-base text-white/40"
                            style={{ fontFamily: 'var(--font)' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.25 }}
                        >
                            Describe your startup — we'll put it through the gauntlet.
                        </motion.p>
                    </div>

                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.4 }}
                    >
                        <div
                            className="relative rounded-2xl transition-all duration-300"
                            style={{
                                background: 'rgba(255, 255, 255, 0.03)',
                                backdropFilter: 'blur(16px)',
                                border: inputFocused ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid rgba(255, 255, 255, 0.08)',
                                boxShadow: inputFocused
                                    ? '0 8px 32px rgba(0,0,0,0.4)'
                                    : '0 4px 12px rgba(0,0,0,0.2)',
                            }}
                        >
                            <Textarea
                                ref={textareaRef}
                                value={value}
                                onChange={(e) => {
                                    setValue(e.target.value);
                                    adjustHeight();
                                }}
                                onKeyDown={handleKeyDown}
                                onFocus={() => setInputFocused(true)}
                                onBlur={() => setInputFocused(false)}
                                placeholder="e.g. An AI that helps small businesses automate their bookkeeping..."
                                className={cn(
                                    "w-full resize-none bg-transparent border-none text-white/90 focus:outline-none placeholder:text-white/22"
                                )}
                                style={{
                                    padding: '32px 32px 88px 32px', minHeight: '140px', fontSize: '16px', lineHeight: '1.8',
                                    overflow: "hidden", outline: 'none', boxShadow: 'none', fontFamily: 'var(--font)'
                                }}
                                showRing={false}
                                disabled={isTyping}
                            />

                            {/* Bottom toolbar */}
                            <div className="absolute bottom-0 inset-x-0 flex items-center justify-between" style={{ paddingLeft: '32px', paddingRight: '32px', height: '88px' }}>
                                <span className="text-xs text-white/22" style={{ fontFamily: 'var(--font)' }}>
                                    Press <span className="text-white/35 font-medium">↵ Enter</span> to send
                                </span>
                                <motion.button
                                    type="button"
                                    onClick={handleSendMessage}
                                    whileTap={{ scale: 0.9 }}
                                    disabled={isTyping || !value.trim()}
                                    className={cn(
                                        "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer",
                                        value.trim()
                                            ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:bg-zinc-100"
                                            : "bg-white/6 text-white/25 cursor-not-allowed"
                                    )}
                                >
                                    {isTyping ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <Send className="w-4 h-4" style={{ transform: 'translateX(1px)' }} />
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Demo Template Picker */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', justifyContent: 'center' }}>
                            <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.06)' }} />
                            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font)', letterSpacing: '0.08em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                                or load a live demo
                            </span>
                            <div style={{ height: '1px', flex: 1, background: 'rgba(255,255,255,0.06)' }} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                            {([
                                { id: 'bookkeeping', emoji: '📊', label: 'AI Bookkeeping', desc: 'Automate SMB finances' },
                                { id: 'sales-agent', emoji: '🤖', label: 'AI Sales Agent', desc: 'Autonomous outbound calls' },
                                { id: 'marketplace', emoji: '🌐', label: 'Dev Marketplace', desc: 'AI-vetted freelancers' },
                            ] as const).map((tpl, i) => (
                                <motion.button
                                    key={tpl.id}
                                    onClick={() => onDemoLoad?.(tpl.id)}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 + i * 0.08 }}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.97 }}
                                    style={{
                                        background: 'var(--surface-base)',
                                        border: '1px solid var(--border-subtle)',
                                        borderRadius: '12px',
                                        padding: '14px 12px',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        transition: 'border-color 0.2s',
                                        fontFamily: 'var(--font)',
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-strong)')}
                                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-subtle)')}
                                >
                                    <div style={{ fontSize: '1.4rem', marginBottom: '6px' }}>{tpl.emoji}</div>
                                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(255,255,255,0.85)', marginBottom: '3px' }}>{tpl.label}</div>
                                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)' }}>{tpl.desc}</div>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>

                </motion.div>
            </div>


            <AnimatePresence>
                {isTyping && (
                    <motion.div 
                        className="fixed bottom-8 mx-auto transform -translate-x-1/2 backdrop-blur-2xl rounded-full px-4 py-2 shadow-lg"
                        style={{ border: '1px solid var(--accent-blue)', background: 'rgba(56, 189, 248, 0.05)' }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-7 flex items-center justify-center text-center">
                                <Sparkles size={14} color="var(--accent-blue)" />
                            </div>
                            <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--accent-blue)', fontFamily: 'var(--font)' }}>
                                <span>Thinking</span>
                                <TypingDots />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {inputFocused && (
                <div style={{ display: 'none' }} />
            )}
        </div>
    );
}

function TypingDots() {
    return (
        <div className="flex items-center ml-1">
            {[1, 2, 3].map((dot) => (
                <motion.div
                    key={dot}
                    className="w-1.5 h-1.5 rounded-full mx-0.5"
                    style={{ background: 'var(--accent-blue)' }}
                    initial={{ opacity: 0.3 }}
                    animate={{ 
                        opacity: [0.3, 0.9, 0.3],
                        scale: [0.85, 1.1, 0.85]
                    }}
                    transition={{
                        duration: 1.2,
                        repeat: Infinity,
                        delay: dot * 0.15,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

const rippleKeyframes = `
@keyframes ripple {
  0% { transform: scale(0.5); opacity: 0.6; }
  100% { transform: scale(2); opacity: 0; }
}
`;

if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.innerHTML = rippleKeyframes;
    document.head.appendChild(style);
}
