import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { ASIDE_ITEMS, WorkspaceSectionId } from './SidebarNav';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedSections?: WorkspaceSectionId[];
}

interface StageConciergeDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeSection: WorkspaceSectionId;
  onSelectSection: (id: WorkspaceSectionId) => void;
}

const STARTER_PROMPTS = [
  'How do I overcome stage fear and start speaking for free?',
  'Which InteractUp circle fits an engineering / MBA student?',
  'Tell me about the New Delhi University Immersion Program',
  'Give me a 30-second impromptu speech structure & hook!',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Welcome to the InteractUp Stage Concierge! Ask me anything about conquering stage fear, choosing your circle, preparing a 30-second impromptu speech, the New Delhi Immersion Program, or any application form.',
  suggestedSections: ['booth', 'matchmaker', 'immersion'],
};

export const StageConciergeDrawer: React.FC<StageConciergeDrawerProps> = ({
  open,
  onOpenChange,
  activeSection,
  onSelectSection,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          activeSection,
          history: nextHistory
            .filter((m) => m.id !== 'welcome')
            .slice(-6)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        suggestedSections?: WorkspaceSectionId[];
        error?: string;
      };

      if (!res.ok || data.error) {
        setErrorMsg(
          data.error || 'Unable to reach Stage Concierge right now. Please try again.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply || 'Here is what I found inside InteractUp.',
          suggestedSections: data.suggestedSections || [],
        },
      ]);
    } catch {
      setErrorMsg('Network error reaching the Stage Concierge service.');
    } finally {
      setLoading(false);
    }
  };

  const getSectionLabel = (id: WorkspaceSectionId) =>
    ASIDE_ITEMS.find((i) => i.id === id)?.label || id;

  return (
    <>
      {/* Side Floating Dock Trigger when closed */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
          <button
            type="button"
            onClick={() => onOpenChange(true)}
            aria-label="Open InteractUp Stage Concierge Assistant"
            className="group flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#0B0C10]/95 px-4 py-2.5 text-xs font-bold text-[#FDE68A] shadow-2xl backdrop-blur-md transition-all duration-150 hover:scale-[1.03] hover:border-[#F5D061] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D061]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full accent-gradient-bg text-[#050507]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="whitespace-nowrap">Ask Stage Guide</span>
          </button>
        </div>
      )}

      {/* Right Slide-Over AI Stage Concierge Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
          onClick={() => onOpenChange(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="InteractUp AI Stage Concierge"
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-[410px] flex-col border-l border-slate-900/10 bg-[#FAF8F4] shadow-2xl dark:border-[#D4AF37]/25 dark:bg-[#050507]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-900/10 px-4 py-3.5 dark:border-[#D4AF37]/20">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl accent-gradient-bg text-[#050507]">
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
                    Stage Concierge AI
                  </h2>
                  <p className="text-[11px] text-slate-600 dark:text-[#F5D061]/85">
                    Personal Speaking &amp; Circle Navigator
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setMessages([INITIAL_MESSAGE]);
                    setErrorMsg(null);
                  }}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10 dark:hover:text-[#FDE68A]"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close Stage Concierge"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10 dark:hover:text-[#FDE68A]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'accent-gradient-bg font-semibold text-[#050507]'
                        : 'border border-slate-900/10 bg-white text-slate-800 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:text-stone-200'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {msg.role === 'assistant' &&
                      msg.suggestedSections &&
                      msg.suggestedSections.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-900/10 pt-2.5 dark:border-[#D4AF37]/15">
                          {msg.suggestedSections.map((sec) => (
                            <button
                              key={sec}
                              type="button"
                              onClick={() => {
                                onSelectSection(sec);
                                if (window.innerWidth < 1024) onOpenChange(false);
                              }}
                              className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-amber-700/30 bg-amber-500/10 px-3 py-1.5 text-[11px] font-semibold text-amber-900 hover:bg-amber-500/20 dark:border-[#D4AF37]/30 dark:bg-[#D4AF37]/10 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/20"
                            >
                              <span>{getSectionLabel(sec)}</span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                </div>
              ))}

              {/* Starter Quick Prompts when conversation is fresh */}
              {messages.length === 1 && !loading && (
                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-stone-400">
                    Try Asking
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="min-h-[44px] rounded-xl border border-slate-900/10 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 transition-colors hover:border-amber-600 dark:border-[#D4AF37]/15 dark:bg-[#0B0C10] dark:text-stone-200 dark:hover:border-[#F5D061]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {loading && (
                <div className="flex items-start">
                  <div className="rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-xs text-slate-600 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:text-[#F5D061]">
                    Thinking through the InteractUp ecosystem...
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-300"
                >
                  {errorMsg}
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="border-t border-slate-900/10 p-3 dark:border-[#D4AF37]/20"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about clubs, stage fear, Immersion, forms..."
                  maxLength={1000}
                  className="min-h-[44px] flex-1 rounded-xl border border-slate-900/15 bg-white px-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] dark:text-stone-100"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || loading}
                  aria-label="Send message"
                  className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-xl text-[#050507] accent-gradient-bg disabled:opacity-45"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </aside>
        </div>
      )}
    </>
  );
};
