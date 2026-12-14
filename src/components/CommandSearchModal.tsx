import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import {
  FAQ_ITEMS,
  INITIATIVES_LIST,
  LIVE_PROJECTS_CITIES,
  PORTAL_FORMS,
} from '../content/siteContent';
import { ATTACHED_EVENTS } from '../content/knowledgeBase';
import { WorkspaceSectionId } from './SidebarNav';

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectSection: (id: WorkspaceSectionId) => void;
}

interface SearchDoc {
  title: string;
  subtitle: string;
  category: string;
  keywords: string;
  sectionId?: WorkspaceSectionId;
  externalUrl?: string;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  onClose,
  onSelectSection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const docs = useMemo<SearchDoc[]>(() => {
    const items: SearchDoc[] = [
      {
        title: 'Initiatives & Achievements',
        subtitle: '13 Hubs, chronological 2026 event timeline, winners & official event posters',
        category: 'Page',
        keywords: 'initiatives achievements timeline brics shark tank debate winners posters',
        sectionId: 'initiatives',
      },
      {
        title: 'Partner with Us (Brands & Colleges)',
        subtitle: 'Pan-India field audits, market research, campus chapters & corporate partnerships',
        category: 'Page',
        keywords: 'partner brands companies colleges universities audits research campus chapters',
        sectionId: 'partners',
      },
      {
        title: '30-Second Speaker Booth & Voiceprint Studio',
        subtitle: 'Practice impromptu speaking free online with real-time pace & Voiceprint export',
        category: 'Interactive Tool',
        keywords: 'speaker booth 30s impromptu voiceprint stage fear practice',
        sectionId: 'booth',
      },
      {
        title: 'University Immersion Program — New Delhi',
        subtitle: '2 to 7 day Delhi campus immersion with corporate audits, workshops & mind games',
        category: 'Flagship Program',
        keywords: 'delhi immersion university college program audit mind games',
        sectionId: 'immersion',
      },
      {
        title: 'Circle Matchmaker',
        subtitle: '3-question personalized matchmaker to choose your InteractUp circle',
        category: 'Interactive Tool',
        keywords: 'quiz matchmaker circle which club join',
        sectionId: 'matchmaker',
      },
      {
        title: 'Certificate Streak & LinkedIn Builder',
        subtitle: 'Track streak progress from Bronze 2 to Gold 1 without resetting on loss',
        category: 'Portfolio',
        keywords: 'streak certificate portfolio linkedin award',
        sectionId: 'streak',
      },
    ];

    ATTACHED_EVENTS.forEach((evt) => {
      items.push({
        title: evt.title,
        subtitle: `${evt.displayDate} · ${evt.mode}`,
        category: 'Event Archive',
        keywords: `${evt.title} ${evt.subtitle} ${evt.displayDate} ${evt.summary} ${
          evt.winners?.join(' ') || ''
        } ${evt.delegations?.join(' ') || ''}`,
        sectionId: 'initiatives',
      });
    });

    INITIATIVES_LIST.forEach((init) => {
      items.push({
        title: init.name,
        subtitle: `${init.categoryLabel} · ${init.cost || 'Free'} — ${init.desc}`,
        category: 'Initiative',
        keywords: `${init.name} ${init.kicker} ${init.desc} ${init.categoryLabel}`,
        sectionId: 'initiatives',
      });
    });

    LIVE_PROJECTS_CITIES.forEach((c) => {
      items.push({
        title: `${c.name} Hub — Live Projects`,
        subtitle: c.highlights,
        category: 'India Footprint',
        keywords: `${c.name} ${c.role} ${c.highlights} audits projects`,
        sectionId: 'partners',
      });
    });

    FAQ_ITEMS.forEach((faq) => {
      items.push({
        title: faq.question,
        subtitle: faq.answer,
        category: 'FAQ',
        keywords: `${faq.question} ${faq.answer}`,
        sectionId: 'impact',
      });
    });

    PORTAL_FORMS.forEach((form) => {
      items.push({
        title: form.name,
        subtitle: form.desc,
        category: 'Registration Link',
        keywords: `${form.name} ${form.desc} apply form register`,
        externalUrl: form.url,
      });
    });

    return items;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return docs.slice(0, 10);
    return docs
      .filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.subtitle.toLowerCase().includes(q) ||
          d.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [docs, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-4 pt-16 backdrop-blur-xs sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search InteractUp"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search events, initiatives, brand/college partnerships, forms..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-slate-100 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-6 py-10 text-center text-sm text-slate-500">
              No verified entries matched &ldquo;{query}&rdquo;. Try searching BRICS, Shark Tank, Partner, or Speaker Booth.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div key={idx} className="px-4 py-2">
                {item.externalUrl ? (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 transition-colors hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-blue-700">{item.category}</div>
                      <div className="truncate text-sm font-bold text-slate-900">{item.title}</div>
                      <div className="truncate text-xs text-slate-600">{item.subtitle}</div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (item.sectionId) onSelectSection(item.sectionId);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-blue-700">{item.category}</div>
                      <div className="truncate text-sm font-bold text-slate-900">{item.title}</div>
                      <div className="truncate text-xs text-slate-600">{item.subtitle}</div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
