import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import {
  ANNOUNCEMENTS,
  COMMITTEE_MEMBERS,
  FAQ_ITEMS,
  INITIATIVES_LIST,
  LIVE_PROJECT_TRACKS,
  PORTAL_FORMS,
} from '../content/siteContent';
import { IMMERSION_MIND_GAMES } from '../content/immersionContent';
import { WorkspaceSectionId } from './SidebarNav';

interface SearchEntry {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  section?: WorkspaceSectionId;
  hash?: string;
  externalUrl?: string;
}

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectSection: (id: WorkspaceSectionId, hash?: string) => void;
}

export const CommandSearchModal: React.FC<CommandSearchModalProps> = ({
  open,
  onClose,
  onSelectSection,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      {
        id: 'page-home',
        title: 'Home Lounge — From Silence to Stage',
        category: 'Section',
        subtitle: 'Hero particle stage, live competitions, work promise, pan-India hubs & 13 initiatives',
        section: 'home',
      },
      {
        id: 'page-booth',
        title: '30-Second Speaker Booth, AI Coach & Voiceprint Studio',
        category: 'Studio',
        subtitle: 'Practice impromptu speaking, live WPM & filler diagnostics, AI Stage Coach scorecard, Speaker Pass & Voiceprint artwork',
        section: 'booth',
      },
      {
        id: 'page-immersion',
        title: 'University Immersion Program — New Delhi Edition',
        category: 'Flagship',
        subtitle: '2–7 day experiential learning, Real Delhi Market Challenge, mind games & budget estimator',
        section: 'immersion',
      },
      {
        id: 'sec-streak',
        title: 'Streak Arena & LinkedIn Portfolio Builder',
        category: 'Section',
        subtitle: '6-tier streak ladder where progress pauses on loss + post generator',
        section: 'streak',
      },
      {
        id: 'sec-matchmaker',
        title: 'Circle Matchmaker — Find Your Perfect Circle',
        category: 'Section',
        subtitle: '3-question interactive matchmaker for students, founders, and professionals',
        section: 'matchmaker',
      },
      {
        id: 'sec-campus',
        title: 'College & University Partnerships',
        category: 'Section',
        subtitle: 'Launch an official InteractUp College Chapter + 7 campus benefits',
        section: 'home',
        hash: '#campus-collab',
      },
      {
        id: 'sec-gallery',
        title: 'The Live Experience Gallery',
        category: 'Section',
        subtitle: 'Leader talks, debate battles, reels & clips, workshops & meetups',
        section: 'gallery',
      },
      {
        id: 'sec-startup',
        title: 'Startup Launchpad',
        category: 'Section',
        subtitle: 'MVP testing, co-founder matchmaking, pitch deck portal',
        section: 'startup',
      },
      {
        id: 'sec-nutrients',
        title: 'Mind Nutrients Peer Intellectual Hub',
        category: 'Section',
        subtitle: 'Weekly small-group learning circles on AI, policy, strategy & finance',
        section: 'nutrients',
      },
      {
        id: 'sec-impact',
        title: 'Impact & Brand Proof',
        category: 'Section',
        subtitle: 'National impact metrics, 4 pillars, Hall of Fame & student testimonials',
        section: 'impact',
      },
      {
        id: 'sec-portal',
        title: 'Centralized Application Portal (All 9 Forms)',
        category: 'Section',
        subtitle: 'All Google Forms and WhatsApp links in one clean directory',
        section: 'portal',
      },
    ];

    const initiatives: SearchEntry[] = INITIATIVES_LIST.map((item) => ({
      id: `init-${item.id}`,
      title: item.name,
      category: `Initiative · ${item.categoryLabel}`,
      subtitle: item.desc,
      section: 'home',
      hash: '#initiatives',
    }));

    const projects: SearchEntry[] = LIVE_PROJECT_TRACKS.map((proj) => ({
      id: `lp-${proj.key}`,
      title: proj.title,
      category: 'Live Project',
      subtitle: `${proj.status} — ${proj.desc}`,
      section: 'home',
      hash: '#live-projects',
    }));

    const games: SearchEntry[] = IMMERSION_MIND_GAMES.map((g) => ({
      id: `mg-${g.title}`,
      title: g.title,
      category: 'Immersion Mind Game',
      subtitle: `${g.focus} (${g.fit}) — ${g.desc}`,
      section: 'immersion',
      hash: '#simulations',
    }));

    const committee: SearchEntry[] = COMMITTEE_MEMBERS.map((m) => ({
      id: `cm-${m.id}`,
      title: `${m.name} — ${m.desc}`,
      category: 'Core Committee',
      subtitle: `${m.tenure} · ${m.trait}`,
      section: 'committee',
    }));

    const announcements: SearchEntry[] = ANNOUNCEMENTS.map((a, idx) => ({
      id: `ann-${idx}`,
      title: a.title,
      category: `Announcement · ${a.date}`,
      subtitle: a.desc,
      section: 'announcements',
    }));

    const faqs: SearchEntry[] = FAQ_ITEMS.map((f, idx) => ({
      id: `faq-${idx}`,
      title: f.question,
      category: 'FAQ',
      subtitle: f.answer,
      section: 'home',
      hash: '#faq',
    }));

    const forms: SearchEntry[] = PORTAL_FORMS.map((fm, idx) => ({
      id: `form-${idx}`,
      title: fm.name,
      category: 'Application Form',
      subtitle: fm.desc,
      externalUrl: fm.url,
    }));

    return [
      ...pages,
      ...initiatives,
      ...projects,
      ...games,
      ...committee,
      ...announcements,
      ...faqs,
      ...forms,
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 14);
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [allEntries, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search InteractUp"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-16 sm:pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF8F4] shadow-2xl dark:border-[#D4AF37]/30 dark:bg-[#0B0C10]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-900/10 px-4 py-3.5 dark:border-[#D4AF37]/15">
          <Search className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search initiatives, cities, Speaker Booth, Immersion, FAQ, forms..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none dark:text-stone-100 dark:placeholder:text-stone-400"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-900/5 hover:text-slate-900 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10 dark:hover:text-[#FDE68A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 dark:text-stone-400">
              No matching initiatives, sections, or resources found for &quot;{query}&quot;.
            </div>
          ) : (
            <ul className="divide-y divide-slate-900/5 dark:divide-[#D4AF37]/10">
              {filtered.map((item) => (
                <li key={item.id}>
                  {item.externalUrl ? (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="flex min-h-[48px] items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-slate-900/5 dark:hover:bg-[#D4AF37]/10"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                          {item.category}
                        </div>
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-stone-100">
                          {item.title}
                        </div>
                        <div className="truncate text-xs text-slate-600 dark:text-stone-400">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        if (item.section) onSelectSection(item.section, item.hash);
                      }}
                      className="flex min-h-[48px] w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-slate-900/5 dark:hover:bg-[#D4AF37]/10"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                          {item.category}
                        </div>
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-stone-100">
                          {item.title}
                        </div>
                        <div className="truncate text-xs text-slate-600 dark:text-stone-400">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-900/10 px-4 py-2 text-xs text-slate-500 dark:border-[#D4AF37]/15 dark:text-stone-400">
          <span>All InteractUp sections, 13 initiatives, cities, committee &amp; FAQs indexed</span>
          <span className="font-mono-tabular">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
