import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId, WORKSPACE_NAV_ITEMS } from './SidebarNav';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
  showWhatsAppLink?: boolean;
  suggestedSections?: WorkspaceSectionId[];
}

interface StageConciergeDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSection: WorkspaceSectionId;
  onSelectSection: (id: WorkspaceSectionId) => void;
}

const STARTER_PROMPTS = [
  'What events and sessions are currently active right now?',
  'Are there any upcoming flagship events after 13 Dec 2026?',
  'How can a brand or college partner with InteractUp?',
  'Tell me about BRICS 2026 winners and recent events.',
];

export const StageConciergeDrawer: React.FC<StageConciergeDrawerProps> = ({
  open,
  onClose,
  activeSection,
  onSelectSection,
}) => {
  const [messages, setMessages] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      text: 'Welcome to the InteractUp Stage Concierge. Ask about currently running weekly sessions, open competitions, brand or college partnerships, completed 2026 summits, or the New Delhi Immersion Program. Anything not scheduled here connects straight to our official WhatsApp.',
      suggestedSections: ['initiatives', 'partners', 'booth'],
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const sendMessage = async (textOverride?: string) => {
    const query = (textOverride ?? input).trim();
    if (!query || loading) return;

    setErrorMsg(null);
    if (!textOverride) setInput('');

    const nextHistory = [...messages, { role: 'user' as const, text: query }];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          activeSection,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        showWhatsAppLink?: boolean;
        suggestedSections?: WorkspaceSectionId[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error || 'Unable to reach Stage Concierge right now.');
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            data.reply ||
            'I could not confirm that detail from InteractUp records. Please reach out on WhatsApp for direct assistance.',
          showWhatsAppLink: Boolean(data.showWhatsAppLink),
          suggestedSections: Array.isArray(data.suggestedSections) ? data.suggestedSections : [],
        },
      ]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to reach Stage Concierge right now.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const resetChat = () => {
    setErrorMsg(null);
    setMessages([
      {
        role: 'assistant',
        text: 'Conversation reset. Ask any verified question regarding InteractUp events, dates, brand/college partnerships, or community initiatives.',
        suggestedSections: ['initiatives', 'partners', 'matchmaker'],
      },
    ]);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="InteractUp Stage Concierge"
    >
      <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white text-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2942] text-white">
              <MessageSquare className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">Stage Concierge</h2>
              <p className="text-[11px] text-slate-500">Grounded in verified InteractUp records &amp; dates</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={resetChat}
              aria-label="Reset conversation"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Stage Concierge"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Message List */}
        <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#0F2942] text-white'
                    : 'border border-slate-200 bg-white text-slate-800 shadow-2xs'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>

                {msg.role === 'assistant' && msg.showWhatsAppLink && (
                  <div className="mt-3 border-t border-slate-100 pt-2.5">
                    <a
                      href={SITE_LINKS.whatsappOfficial}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2942] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#163A5C]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ask Directly on WhatsApp</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                )}

                {msg.role === 'assistant' &&
                  msg.suggestedSections &&
                  msg.suggestedSections.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-2.5">
                      {msg.suggestedSections.map((secId) => {
                        const navItem = WORKSPACE_NAV_ITEMS.find((n) => n.id === secId);
                        if (!navItem) return null;
                        return (
                          <button
                            key={secId}
                            type="button"
                            onClick={() => {
                              onSelectSection(secId);
                              onClose();
                            }}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-[#0F2942] hover:border-blue-600 hover:bg-blue-50"
                          >
                            <span>{navItem.label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        );
                      })}
                    </div>
                  )}
              </div>
            </div>
          ))}

          {messages.length <= 1 && (
            <div className="space-y-1.5 pt-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Suggested Questions
              </div>
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left text-xs font-medium text-slate-700 hover:border-blue-600 hover:text-blue-700"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
              Checking verified records...
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
              {errorMsg}
            </div>
          )}

          <div ref={scrollEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="border-t border-slate-200 bg-white p-3.5"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about events, dates, clubs, partnerships..."
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              maxLength={800}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2942] text-white hover:bg-[#163A5C] disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
            <span>Need direct confirmation?</span>
            <a
              href={SITE_LINKS.whatsappOfficial}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline"
            >
              <span>Official WhatsApp</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
