import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  ChevronDown,
  Compass,
  FolderOpen,
  Images,
  Megaphone,
  Play,
  Rocket,
  Users,
  X,
} from 'lucide-react';
import {
  ACTIVE_COMPETITIONS,
  ANNOUNCEMENTS,
  CAMPUS_BENEFITS,
  COMMITTEE_BENEFITS,
  COMMITTEE_MEMBERS,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  GalleryItem,
  IMPACT_CONTENT,
  INITIATIVES_LIST,
  PORTAL_FORMS,
  SITE_LINKS,
  STATS_BAR,
  WORK_PROMISE,
} from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

export type CommunityViewMode =
  | 'home-tail'
  | 'gallery'
  | 'matchmaker'
  | 'announcements'
  | 'committee'
  | 'startup'
  | 'nutrients'
  | 'impact'
  | 'portal';

interface CommunityEcosystemProps {
  view: CommunityViewMode;
  onSelectSection: (id: WorkspaceSectionId, hash?: string) => void;
}

const STUDIO_SHORTCUTS: {
  id: WorkspaceSectionId;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'booth',
    title: '30-Second Speaker Booth',
    desc: 'Impromptu speaking practice, pace & filler diagnostics + Voiceprint artwork.',
    icon: Compass,
  },
  {
    id: 'streak',
    title: 'Streak Arena & LinkedIn',
    desc: 'Progress-saving Streak Rewards Ladder and copywriter portfolio builder.',
    icon: Award,
  },
  {
    id: 'matchmaker',
    title: 'Circle Matchmaker',
    desc: '3-question personalized quiz to match your profile to the right circle.',
    icon: Compass,
  },
  {
    id: 'gallery',
    title: 'The Live Experience Gallery',
    desc: 'Masterclasses, debate battles, event reels, and offline networking chapters.',
    icon: Images,
  },
  {
    id: 'announcements',
    title: 'Announcements & Newsletters',
    desc: 'Live community milestones, debate schedules, and open workshop slots.',
    icon: Megaphone,
  },
  {
    id: 'committee',
    title: 'National Core Committee',
    desc: 'Meet Tenure 2026–2027 student leaders, view privileges, or volunteer.',
    icon: Users,
  },
  {
    id: 'startup',
    title: 'Startup Launchpad',
    desc: 'MVP testing, co-founder matchmaking, and weekend venture pitching.',
    icon: Rocket,
  },
  {
    id: 'nutrients',
    title: 'Mind Nutrients Hub',
    desc: 'Weekly peer-learning circles on AI workflows, policy, finance & strategy.',
    icon: Brain,
  },
  {
    id: 'impact',
    title: 'National Impact & Proof',
    desc: 'Metrics, 4 institutional pillars, Hall of Fame & real student testimonials.',
    icon: Award,
  },
  {
    id: 'portal',
    title: 'Application Portal (9 Forms)',
    desc: 'Every open registration form and WhatsApp channel in one directory.',
    icon: FolderOpen,
  },
];

export const CommunityEcosystem: React.FC<CommunityEcosystemProps> = ({
  view,
  onSelectSection,
}) => {
  const [compIdx, setCompIdx] = useState(0);
  const [impactOpen, setImpactOpen] = useState(false);
  const [allEventsOpen, setAllEventsOpen] = useState(false);
  const [benefitIdx, setBenefitIdx] = useState(0);

  const [galleryFilter, setGalleryFilter] = useState<'all' | GalleryItem['category']>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const [quizStep, setQuizStep] = useState<1 | 2 | 3 | 'results'>(1);
  const [quizAnswers, setQuizAnswers] = useState<{
    profile?: string;
    priority?: string;
    commitment?: string;
  }>({});

  const [showCommitteeBenefits, setShowCommitteeBenefits] = useState(false);
  const [committeeRoleFilter, setCommitteeRoleFilter] = useState<
    'all' | 'executive' | 'strategy' | 'growth'
  >('all');
  const [volunteerModalOpen, setVolunteerModalOpen] = useState(false);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    if (!impactOpen && !allEventsOpen && !lightboxItem && !volunteerModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImpactOpen(false);
        setAllEventsOpen(false);
        setLightboxItem(null);
        setVolunteerModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [impactOpen, allEventsOpen, lightboxItem, volunteerModalOpen]);

  const activeComp = ACTIVE_COMPETITIONS[compIdx];

  const filteredGallery = useMemo(() => {
    if (galleryFilter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryFilter);
  }, [galleryFilter]);

  const quizRecommendations = useMemo(() => {
    const { profile, priority } = quizAnswers;
    let ids: string[] = [];
    if (priority === 'speaking') {
      ids = ['fluency-sessions', 'core-community', 'theatre-group'];
    } else if (priority === 'branding') {
      ids = ['linkedin-branding', 'mind-nutrients'];
    } else if (priority === 'friendship') {
      ids = ['connect-circle', 'interactup-social', 'theatre-group'];
    } else if (priority === 'startup') {
      ids = ['startup-group', 'blueprint-syndicate', 'linkedin-branding'];
    } else if (profile === 'student') {
      ids = ['fluency-sessions', 'core-community', 'connect-circle'];
    } else if (profile === 'founder') {
      ids = ['startup-group', 'blueprint-syndicate', 'linkedin-branding'];
    } else {
      ids = ['mind-nutrients', 'professionals', 'connect-circle'];
    }
    return INITIATIVES_LIST.filter((i) => ids.includes(i.id));
  }, [quizAnswers]);

  const filteredCommittee = useMemo(() => {
    if (committeeRoleFilter === 'all') return COMMITTEE_MEMBERS;
    if (committeeRoleFilter === 'executive') {
      return COMMITTEE_MEMBERS.filter((m) => m.desc !== 'Core Member');
    }
    if (committeeRoleFilter === 'strategy') {
      return COMMITTEE_MEMBERS.filter((m) =>
        /Strategist|Planner|Operational|Thinker|Tech|Articulate/i.test(m.trait)
      );
    }
    return COMMITTEE_MEMBERS.filter(
      (m) =>
        m.desc === 'Core Member' &&
        !/Strategist|Planner|Operational|Thinker|Tech|Articulate/i.test(m.trait)
    );
  }, [committeeRoleFilter]);

  const BackToHomeButton = () => (
    <button
      type="button"
      onClick={() => onSelectSection('home')}
      className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-stone-400 dark:hover:text-[#F5D061]"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back to Home Lounge</span>
    </button>
  );

  return (
    <>
      {/* HOME TAIL VIEW: Competitions, Promise, Stats, Campus Collabs, Dedicated Studio Directory, FAQ */}
      {view === 'home-tail' && (
        <>
          <section className="border-b border-slate-900/10 bg-[#F3EFE6] py-16 dark:border-[#D4AF37]/15 dark:bg-[#08090D] sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Active Competitions Carousel */}
                <div className="flex flex-col justify-between rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                      Active Competitions
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
                      DON&apos;T JUST WATCH.{' '}
                      <span className="font-editorial font-normal italic accent-gradient-text text-[1.15em]">
                        JUMP IN!
                      </span>
                    </h2>

                    <div className="mt-6 rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                      <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                        {activeComp.badge}
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                        {activeComp.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                        {activeComp.desc}
                      </p>
                      <a
                        href={activeComp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
                      >
                        <span>Apply Now &amp; Register</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/10 pt-4 dark:border-[#D4AF37]/15">
                    <div className="flex items-center gap-1.5">
                      {ACTIVE_COMPETITIONS.map((c, idx) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCompIdx(idx)}
                          aria-label={`Select competition ${idx + 1}: ${c.title}`}
                          className={`h-2.5 rounded-full transition-all ${
                            idx === compIdx
                              ? 'w-7 accent-gradient-bg'
                              : 'w-2.5 bg-slate-300 dark:bg-stone-700'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setImpactOpen(true)}
                        className="min-h-[44px] rounded-xl border border-amber-700/30 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-500/10 dark:border-[#D4AF37]/30 dark:text-[#F5D061]"
                      >
                        Our Impact
                      </button>
                      <button
                        type="button"
                        onClick={() => setAllEventsOpen(true)}
                        className="min-h-[44px] rounded-xl border border-slate-900/15 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-200"
                      >
                        View All List
                      </button>
                    </div>
                  </div>
                </div>

                {/* Work Promise */}
                <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] lg:col-span-7">
                  <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                    {WORK_PROMISE.eyebrow}
                  </p>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
                    {WORK_PROMISE.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                    {WORK_PROMISE.subtitle}
                  </p>

                  <ul className="mt-6 space-y-4">
                    {WORK_PROMISE.pillars.map((pillar) => (
                      <li
                        key={pillar.audience}
                        className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-slate-950 dark:text-white">
                            {pillar.audience}
                          </span>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span className="font-semibold text-amber-800 dark:text-[#F5D061]">
                            {pillar.headline}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                          {pillar.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Architectural Metrics Ledger (4x2 crisp hairline matrix) */}
              <div className="mt-10 overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-900/10 dark:border-[#D4AF37]/20 dark:bg-[#D4AF37]/15">
                <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
                  {STATS_BAR.map((stat) => (
                    <div key={stat.label} className="bg-white p-5 dark:bg-[#0B0C10] sm:p-6">
                      <div className="font-editorial text-3xl italic text-amber-800 dark:text-[#FDE68A]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-stone-200">
                        {stat.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
                        {stat.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* College & University Partnerships */}
          <section
            id="campus-collab"
            className="border-b border-slate-900/10 bg-[#FAF8F4] py-16 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:py-20"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
                      College &amp; University Partnerships
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-950 text-balance dark:text-white sm:text-3xl">
                      Launch an Official InteractUp College Chapter on Your Campus
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                      Partner with our National Committees to bring verified campus visibility, student-support R&amp;D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream on your campus.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
                        'Hi InteractUp! We want to open an Official InteractUp College Chapter on our campus.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-[#050507] accent-gradient-bg"
                    >
                      <span>Open a College Collab</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectSection('immersion')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/10"
                    >
                      <span>University Immersion Program (New Delhi)</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* 7-Slide Benefits Carousel */}
                <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                        Benefits That You Cannot Ignore
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-stone-400">
                        What partner colleges unlock for students across every discipline, plus ongoing opportunities disclosed directly to official chapters.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous benefit"
                        onClick={() =>
                          setBenefitIdx((prev) =>
                            prev === 0 ? CAMPUS_BENEFITS.length - 1 : prev - 1
                          )
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-[#F5D061]">
                        {benefitIdx + 1} / {CAMPUS_BENEFITS.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next benefit"
                        onClick={() =>
                          setBenefitIdx((prev) => (prev + 1) % CAMPUS_BENEFITS.length)
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-900/15 text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-6 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                    <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                      {CAMPUS_BENEFITS[benefitIdx].kicker}
                    </div>
                    <h4 className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                      {CAMPUS_BENEFITS[benefitIdx].title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                      {CAMPUS_BENEFITS[benefitIdx].desc}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {CAMPUS_BENEFITS.map((b, i) => (
                        <button
                          key={b.title}
                          type="button"
                          onClick={() => setBenefitIdx(i)}
                          aria-label={`Go to benefit ${i + 1}: ${b.title}`}
                          className={`h-2 rounded-full transition-all ${
                            i === benefitIdx
                              ? 'w-6 accent-gradient-bg'
                              : 'w-2 bg-slate-300 dark:bg-stone-700'
                          }`}
                        />
                      ))}
                    </div>
                    <a
                      href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
                        'Hi InteractUp! Please share Partner Chapter details for our university/college.'
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-amber-800 hover:underline dark:text-[#F5D061]"
                    >
                      Request Partner Chapter Details →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Dedicated Sections Directory (Clean Navigation Cards Mirroring Aside) */}
          <section className="border-b border-slate-900/10 bg-[#F3EFE6] py-16 dark:border-[#D4AF37]/15 dark:bg-[#08090D] sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
                  INTERACTUP WORKSPACE SECTIONS
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                  Dedicated Arenas &amp; Community Studios
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-stone-300">
                  Every InteractUp program has its own clean studio view in the left navigation rail—jump straight into any section below.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {STUDIO_SHORTCUTS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => onSelectSection(card.id)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-amber-600 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:hover:border-[#F5D061]"
                    >
                      <div>
                        <Icon className="h-5 w-5 text-amber-800 dark:text-[#F5D061]" aria-hidden="true" />
                        <h3 className="mt-3 font-display text-sm font-bold text-slate-950 dark:text-white">
                          {card.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
                          {card.desc}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-800 dark:text-[#F5D061]">
                        <span>Open Section</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Public Speaking Guide & FAQ */}
          <section
            id="faq"
            className="border-b border-slate-900/10 bg-[#FAF8F4] py-16 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:py-20"
          >
            <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
                PUBLIC SPEAKING GUIDE &amp; FAQ
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white">
                LEARN &amp; PRACTICE{' '}
                <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                  PUBLIC SPEAKING GLOBALLY
                </span>
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-stone-300">
                Everything you need to start conquering stage fear, building fluency, and speaking confidently on any global stage.
              </p>

              <div className="mt-8 space-y-3">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-slate-900/10 bg-white dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-slate-950 dark:text-white"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-[#F5D061] ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-900/5 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-[#D4AF37]/15 dark:text-stone-300">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}

      {/* DEDICATED VIEW: GALLERY */}
      {view === 'gallery' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              COMMUNITY LIVE ARCHIVE
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              THE LIVE EXPERIENCE GALLERY
            </h1>
            <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-stone-300">
              Real-life glimpses of our masterclasses, mock presses, debate battles, and offline networking chapters.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {(
                [
                  { key: 'all', label: 'All Archive' },
                  { key: 'talks', label: 'Leader Talks' },
                  { key: 'battles', label: 'Debates & Battles' },
                  { key: 'videos', label: 'Reels & Clips' },
                  { key: 'workshops', label: 'Workshops & Meetups' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setGalleryFilter(tab.key)}
                  className={`min-h-[44px] whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    galleryFilter === tab.key
                      ? 'text-[#050507] font-bold accent-gradient-bg'
                      : 'border border-slate-900/15 bg-white text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:text-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGallery.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-900/10 bg-white text-left transition-transform duration-150 hover:-translate-y-0.5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#050507]">
                    {item.type === 'video' ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B0C10] text-white">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full accent-gradient-bg">
                          <Play className="h-5 w-5 fill-[#050507] text-[#050507]" aria-hidden="true" />
                        </span>
                        <span className="mt-2 text-xs font-semibold tracking-wide text-[#FDE68A]">
                          Click to Play Reel
                        </span>
                      </div>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                      {item.tag}
                    </div>
                    <h2 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
                      {item.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: MATCHMAKER */}
      {view === 'matchmaker' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] sm:p-8">
              <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                3-STEP CIRCLE MATCHMAKER
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                FIND YOUR PERFECT CIRCLE
              </h1>
              <p className="mt-2 text-sm text-slate-600 dark:text-stone-300">
                Answer 3 brief questions to determine which InteractUp initiatives suit your immediate goals.
              </p>

              <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <div
                  className="h-full rounded-full accent-gradient-bg transition-all duration-300"
                  style={{
                    width:
                      quizStep === 1
                        ? '0%'
                        : quizStep === 2
                        ? '33%'
                        : quizStep === 3
                        ? '66%'
                        : '100%',
                  }}
                />
              </div>

              {quizStep === 1 && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    1. What is your current profile?
                  </h2>
                  {[
                    { val: 'student', label: 'Undergraduate Student (All Streams & Disciplines)' },
                    { val: 'mba-ca', label: 'Postgraduate or Specialized Degree (Any Field)' },
                    { val: 'founder', label: 'Early Stage Founder or Entrepreneur' },
                    { val: 'professional', label: 'General Corporate Working Professional' },
                    { val: 'creative', label: 'Creative Writer, Actor, or Artist' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, profile: opt.val }));
                        setQuizStep(2);
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-900/10 bg-[#FAF8F4] px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-amber-600 dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:text-stone-100 dark:hover:border-[#F5D061]"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 2 && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    2. What is your highest upskilling priority?
                  </h2>
                  {[
                    { val: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
                    { val: 'branding', label: 'Personal Branding & LinkedIn Networks' },
                    { val: 'friendship', label: 'Mental Wellness, Support & True Friends' },
                    { val: 'casing', label: 'Structured Problem-Solving, Casework & Analytical Skills' },
                    { val: 'startup', label: 'Pitching Startups & Raising Venture Funding' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, priority: opt.val }));
                        setQuizStep(3);
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-900/10 bg-[#FAF8F4] px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-amber-600 dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:text-stone-100 dark:hover:border-[#F5D061]"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 3 && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    3. What is your weekly commitment capability?
                  </h2>
                  {[
                    { val: 'consistent', label: 'Highly consistent: Active weekly meetings' },
                    { val: 'flexible', label: 'Flexible: Bi-weekly workshops & panels' },
                    { val: 'casual', label: 'Casual: Weekend debates & open DMs' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, commitment: opt.val }));
                        setQuizStep('results');
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-900/10 bg-[#FAF8F4] px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-amber-600 dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:text-stone-100 dark:hover:border-[#F5D061]"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 'results' && (
                <div className="mt-6">
                  <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                    Your Curated Initiatives Match
                  </h2>
                  <div className="mt-4 space-y-3">
                    {quizRecommendations.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/20 dark:bg-[#12141C]"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <strong className="font-display text-base text-slate-950 dark:text-white">
                            {item.name}
                          </strong>
                          <span className="font-semibold text-amber-800 dark:text-[#F5D061]">
                            {item.cost || 'Free'}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                          {item.desc}
                        </p>
                        {item.applyUrl && (
                          <a
                            href={item.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline dark:text-[#F5D061]"
                          >
                            <span>Quick Register</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizStep(1);
                    }}
                    className="mt-5 min-h-[44px] rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-[#D4AF37]/25 dark:text-[#FDE68A]"
                  >
                    Restart Quiz
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: ANNOUNCEMENTS */}
      {view === 'announcements' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              LIVE HUB CONSOLE
            </p>
            <h1 className="mt-1.5 font-display text-[1.45rem] leading-[1.15] font-extrabold text-slate-950 break-words dark:text-white sm:text-4xl">
              ANNOUNCEMENTS &amp; NEWSLETTERS
            </h1>
            <p className="mt-2 text-base text-slate-600 dark:text-stone-300">
              Stay updated with live community milestones, debate schedules, and open workshop slots.
            </p>

            <div className="mt-8 space-y-4">
              {ANNOUNCEMENTS.map((ann) => (
                <article
                  key={ann.title}
                  className="rounded-2xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-stone-400">
                    <span className="font-semibold text-amber-800 dark:text-[#F5D061]">
                      {ann.tag}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.date}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                    {ann.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                    {ann.desc}
                  </p>
                  <a
                    href={ann.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline dark:text-[#F5D061]"
                  >
                    <span>{ann.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: CORE COMMITTEE */}
      {view === 'committee' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
                  LEADERSHIP &amp; GOVERNANCE · Tenure 2026 - 2027
                </p>
                <h1 className="mt-2 font-display text-[1.6rem] leading-[1.12] font-extrabold tracking-tight text-slate-950 break-words dark:text-white sm:text-4xl">
                  NATIONAL CORE COMMITTEE MEMBERS
                </h1>
                <p className="mt-2 text-base text-slate-600 dark:text-stone-300">
                  Meet the people who make it happen — members united by a shared purpose of empowering individuals, nurturing talent, and creating opportunities for growth.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowCommitteeBenefits((p) => !p)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] dark:text-[#FDE68A]"
                >
                  <span>
                    {showCommitteeBenefits
                      ? 'Back to Core Committee Directory'
                      : 'Benefits of National Core Committee Member'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setVolunteerModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  <span>Volunteer for NGO</span>
                </button>
              </div>
            </div>

            {!showCommitteeBenefits ? (
              <>
                <div className="mt-7 flex flex-wrap gap-2">
                  {(
                    [
                      { key: 'all', label: `All Leaders (${COMMITTEE_MEMBERS.length})` },
                      { key: 'executive', label: 'Executive Office' },
                      { key: 'strategy', label: 'Strategy & Operations' },
                      { key: 'growth', label: 'Community & Growth' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setCommitteeRoleFilter(tab.key)}
                      className={`min-h-[42px] whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                        committeeRoleFilter === tab.key
                          ? 'accent-gradient-bg font-bold text-[#050507]'
                          : 'border border-slate-900/15 bg-white text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:text-stone-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {filteredCommittee.map((member) => (
                    <article
                      key={member.id}
                      className="flex items-center gap-4 rounded-2xl border border-slate-900/10 bg-white p-4 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                    >
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.desc}`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-16 w-16 shrink-0 rounded-2xl object-cover bg-slate-100 dark:bg-[#12141C]"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                          {member.desc}
                        </div>
                        <h2 className="truncate font-display text-base font-bold text-slate-950 dark:text-white">
                          {member.name}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-600 dark:text-stone-400">
                          {member.trait}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-8 rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10]">
                <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                  EXECUTIVE &amp; VOLUNTEER PRIVILEGE CHARTER
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                  Benefits of National Core Committee Member
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-stone-300">
                  If you are a member of National Core Committee and are volunteering for the NGO, you will get following benefits.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {COMMITTEE_BENEFITS.map((b) => (
                    <div
                      key={b.title}
                      className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                    >
                      <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                        {b.kicker}
                      </div>
                      <h3 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                        {b.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                        {b.desc}
                      </p>
                      <div className="mt-3 text-[11px] font-medium text-slate-500 dark:text-stone-400">
                        {b.meta}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: STARTUP LAUNCHPAD */}
      {view === 'startup' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] sm:p-8">
              <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                BUILDERS LAUNCHPAD
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                STARTUP LAUNCHPAD
              </h1>
              <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-stone-300">
                Turn theories into real execution. Co-create early-stage products and track operational checklists.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#FDE68A]">
                    MVP Testing
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-stone-300">
                    Launch a functional, simple mockup of your business to the community.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#FDE68A]">
                    Co-Founder Matchmaking
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-stone-300">
                    Interconnect with peers across engineering, medicine, law, design, and business who complement your operating qualities.
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#FDE68A]">
                    Venture Pitching
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-stone-300">
                    Share outlines and pitch files inside safe weekend showcases.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_LINKS.blueprintSyndicateForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  <span>Submit Pitch Deck</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectSection('home', '#live-projects')}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-800 dark:border-[#D4AF37]/25 dark:text-[#FDE68A]"
                >
                  Explore Pan-India Live Projects
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: MIND NUTRIENTS */}
      {view === 'nutrients' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] sm:p-8">
              <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                PEER INTELLECTUAL HUB
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                MIND NUTRIENTS
              </h1>
              <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-stone-300">
                Every week, groups of 6-7 student builders pick complex modern topics (AI workflows, policy &amp; law, healthcare/tech systems, strategy, valuation) to study independently and then teach in 10 minutes.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 dark:text-stone-200">
                <li className="rounded-xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  Refines rapid thought structuring under strict timers.
                </li>
                <li className="rounded-xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  Accelerates upskilling by teaching others what you learn.
                </li>
                <li className="rounded-xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  Builds lasting, zero-jealousy professional networks.
                </li>
              </ul>

              <div className="mt-7">
                <a
                  href={SITE_LINKS.mindNutrientsForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  <span>Apply for Invite Allocation</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: IMPACT & BRAND */}
      {view === 'impact' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
              {IMPACT_CONTENT.heroTag}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-extrabold text-slate-950 dark:text-white sm:text-4xl">
              {IMPACT_CONTENT.heroTitle}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-stone-300">
              {IMPACT_CONTENT.heroLead}
            </p>

            <div className="mt-8 overflow-hidden rounded-3xl border border-slate-900/10 bg-white dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]">
              <div className="grid grid-cols-1 divide-y divide-slate-900/10 dark:divide-[#D4AF37]/15 sm:grid-cols-2 sm:divide-x lg:grid-cols-5 lg:divide-y-0">
                {IMPACT_CONTENT.metrics.map((m) => (
                  <div key={m.label} className="p-5">
                    <div className="font-editorial text-3xl italic text-amber-800 dark:text-[#F5D061]">
                      {m.num}
                    </div>
                    <div className="mt-1 text-xs font-bold text-slate-950 dark:text-white">
                      {m.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
                      {m.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {IMPACT_CONTENT.pillars.map((p) => (
                <div
                  key={p.index}
                  className="rounded-2xl border border-slate-900/10 bg-white p-5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                    {p.index}
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-slate-950 dark:text-white">
                    {p.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Hall of Fame &amp; National Milestones
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {IMPACT_CONTENT.hallOfFame.map((h) => (
                <div
                  key={h.title}
                  className="rounded-2xl border border-slate-900/10 bg-white p-5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                    {h.tag}
                  </div>
                  <div className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    {h.title}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 font-display text-2xl font-bold text-slate-950 dark:text-white">
              Community Voices
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {IMPACT_CONTENT.testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <p className="font-editorial text-xl leading-snug text-slate-800 dark:text-stone-100">
                    &quot;{t.quote}&quot;
                  </p>
                  <footer className="mt-4 border-t border-slate-900/10 pt-3 text-xs dark:border-[#D4AF37]/15">
                    <strong className="text-slate-950 dark:text-[#FDE68A]">{t.name}</strong>
                    <div className="text-[11px] text-slate-500 dark:text-stone-400">{t.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: CENTRALIZED APPLICATION PORTAL */}
      {view === 'portal' && (
        <section className="min-h-[75vh] bg-[#FAF8F4] py-12 dark:bg-[#050507] sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              ALL 9 OPEN FORMS &amp; CHANNELS
            </p>
            <h1 className="mt-1.5 font-display text-[1.5rem] leading-[1.15] font-extrabold text-slate-950 break-words dark:text-white sm:text-4xl">
              CENTRALIZED APPLICATION PORTAL
            </h1>
            <p className="mt-2 text-base text-slate-600 dark:text-stone-300">
              Access open registration forms and contact community admins directly. All student matches are completely free.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PORTAL_FORMS.map((form) => (
                <div
                  key={form.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white p-5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]"
                >
                  <div>
                    <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {form.name}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-stone-400">
                      {form.desc}
                    </p>
                  </div>
                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline dark:text-[#F5D061]"
                  >
                    <span>Apply / Open Form</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MODAL: Our Impact & Brand Legacy */}
      {impactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="InteractUp National Impact & Brand Legacy"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          onClick={() => setImpactOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-900/10 bg-[#FAF8F4] p-6 shadow-2xl dark:border-[#D4AF37]/30 dark:bg-[#0B0C10] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
              <div>
                <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                  {IMPACT_CONTENT.heroTag}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  {IMPACT_CONTENT.heroTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setImpactOpen(false)}
                aria-label="Close Impact Report"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-900/5 dark:text-stone-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
              {IMPACT_CONTENT.heroLead}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {IMPACT_CONTENT.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-slate-900/10 bg-white p-3.5 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                >
                  <div className="font-mono-tabular text-xl font-extrabold text-amber-800 dark:text-[#F5D061]">
                    {m.num}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-slate-900 dark:text-white">
                    {m.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-stone-400">
                    {m.sub}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {IMPACT_CONTENT.pillars.map((p) => (
                <div
                  key={p.index}
                  className="rounded-2xl border border-slate-900/10 bg-white p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                    {p.index}
                  </div>
                  <h4 className="mt-1 font-display text-base font-bold text-slate-950 dark:text-white">
                    {p.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            <h4 className="mt-6 font-display text-lg font-bold text-slate-950 dark:text-white">
              Hall of Fame &amp; National Milestones
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {IMPACT_CONTENT.hallOfFame.map((h) => (
                <div
                  key={h.title}
                  className="rounded-2xl border border-slate-900/10 bg-white p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                >
                  <div className="text-[11px] font-semibold text-amber-800 dark:text-[#F5D061]">
                    {h.tag}
                  </div>
                  <div className="mt-1 font-display text-sm font-bold text-slate-950 dark:text-white">
                    {h.title}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                    {h.desc}
                  </p>
                </div>
              ))}
            </div>

            <h4 className="mt-6 font-display text-lg font-bold text-slate-950 dark:text-white">
              Community Voices
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {IMPACT_CONTENT.testimonials.map((t) => (
                <blockquote
                  key={t.name}
                  className="rounded-2xl border border-slate-900/10 bg-white p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                >
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-stone-200">
                    &quot;{t.quote}&quot;
                  </p>
                  <footer className="mt-3 text-xs">
                    <strong className="text-slate-950 dark:text-[#FDE68A]">{t.name}</strong>
                    <div className="text-[11px] text-slate-500 dark:text-stone-400">{t.role}</div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: All Active Competitions */}
      {allEventsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Active Competitions & Showcases"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setAllEventsOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl border border-slate-900/10 bg-[#FAF8F4] p-6 shadow-2xl dark:border-[#D4AF37]/30 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Active Competitions &amp; Showcases
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-stone-300">
                  Browse active public speaking showcases, debate tournaments, and wellness socials inside the InteractUp ecosystem.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAllEventsOpen(false)}
                aria-label="Close competitions list"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-900/5 dark:text-stone-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {ACTIVE_COMPETITIONS.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-900/10 bg-white p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                      {ev.badge}
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {ev.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-600 dark:text-stone-300">{ev.desc}</p>
                  </div>
                  <a
                    href={ev.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
                  >
                    <span>Register</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Gallery Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-[#0B0C10] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D4AF37]/15 px-6 py-4">
              <div>
                <div className="text-xs font-semibold text-[#F5D061]">{lightboxItem.tag}</div>
                <h3 className="font-display text-lg font-bold">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-stone-300 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-black">
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[60vh] w-full object-contain"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-full object-contain"
                />
              )}
            </div>

            <div className="px-6 py-4 text-sm text-stone-300">{lightboxItem.desc}</div>
          </div>
        </div>
      )}

      {/* MODAL: Volunteer Inquiry Confirmation */}
      {volunteerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Volunteering Inquiry"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setVolunteerModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-slate-900/10 bg-[#FAF8F4] p-6 shadow-2xl dark:border-[#D4AF37]/30 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Confirm Volunteering Inquiry
              </h3>
              <button
                type="button"
                onClick={() => setVolunteerModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-900/5 dark:text-stone-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-stone-300">
              Are you sure you want to proceed to WhatsApp (+91 83838 48516) to apply for volunteering with the NGO and joining the National Core Committee?
            </p>
            <div className="mt-4 rounded-2xl border border-slate-900/10 bg-white p-4 text-xs text-slate-600 dark:border-[#D4AF37]/15 dark:bg-[#12141C] dark:text-stone-300">
              <div className="font-semibold text-slate-900 dark:text-white">
                Pre-filled WhatsApp Message
              </div>
              <p className="mt-1 italic">
                &quot;I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.&quot;
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setVolunteerModalOpen(false)}
                className="min-h-[44px] rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-700 dark:border-[#D4AF37]/20 dark:text-stone-200"
              >
                Cancel
              </button>
              <a
                href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
                  'I want to volunteer for the NGO, please let me know if there is any space and also let me know Round 1 of selection process.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setVolunteerModalOpen(false)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
              >
                <span>Yes, Proceed to WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
