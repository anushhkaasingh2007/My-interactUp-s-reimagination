import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FolderOpen,
  Handshake,
  Images,
  Layers,
  Megaphone,
  Play,
  Rocket,
  Users,
  X,
  ZoomIn,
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
import {
  ATTACHED_MEDIA_GALLERY,
  AttachedMediaGalleryItem,
} from '../content/knowledgeBase';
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
    id: 'initiatives',
    title: 'Initiatives & Achievements',
    desc: 'All 13 programs, chronological 2026 events, and enhanced event archive posters.',
    icon: Layers,
  },
  {
    id: 'partners',
    title: 'Partner with Us',
    desc: 'Structured collaboration tracks for corporate brands and college campuses.',
    icon: Handshake,
  },
  {
    id: 'booth',
    title: '30-Second Speaker Booth',
    desc: 'Impromptu speaking practice, pace & filler diagnostics + Voiceprint card.',
    icon: Compass,
  },
  {
    id: 'streak',
    title: 'Streak & Portfolio Builder',
    desc: 'Certificate streak simulator and LinkedIn milestone post generator.',
    icon: Award,
  },
  {
    id: 'matchmaker',
    title: 'Circle Matchmaker',
    desc: '3-question personalized tool to match your goals to the right group.',
    icon: Compass,
  },
  {
    id: 'gallery',
    title: 'Media & Live Archive',
    desc: 'Leader talks, debate battles, event reels, and 2026 event posters.',
    icon: Images,
  },
  {
    id: 'announcements',
    title: 'Verified Updates',
    desc: 'Documented community events, debate rounds, and open sessions.',
    icon: Megaphone,
  },
  {
    id: 'committee',
    title: 'National Core Committee',
    desc: 'Meet Tenure 2026–2027 student leaders, view charter, or volunteer.',
    icon: Users,
  },
  {
    id: 'startup',
    title: 'Startup Launchpad',
    desc: 'MVP testing, co-founder matchmaking, and weekend venture pitching.',
    icon: Rocket,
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
  const [posterLightbox, setPosterLightbox] = useState<AttachedMediaGalleryItem | null>(null);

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

  const posterIdx = posterLightbox
    ? ATTACHED_MEDIA_GALLERY.findIndex((p) => p.id === posterLightbox.id)
    : -1;

  const stepPosterLightbox = (dir: -1 | 1) => {
    if (posterIdx < 0) return;
    const nextIdx =
      (posterIdx + dir + ATTACHED_MEDIA_GALLERY.length) % ATTACHED_MEDIA_GALLERY.length;
    setPosterLightbox(ATTACHED_MEDIA_GALLERY[nextIdx]);
  };

  useEffect(() => {
    if (!impactOpen && !allEventsOpen && !lightboxItem && !volunteerModalOpen && !posterLightbox) {
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setImpactOpen(false);
        setAllEventsOpen(false);
        setLightboxItem(null);
        setVolunteerModalOpen(false);
        setPosterLightbox(null);
      } else if (posterLightbox && e.key === 'ArrowLeft') {
        stepPosterLightbox(-1);
      } else if (posterLightbox && e.key === 'ArrowRight') {
        stepPosterLightbox(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [impactOpen, allEventsOpen, lightboxItem, volunteerModalOpen, posterLightbox, posterIdx]);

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
      className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
    >
      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back to Overview</span>
    </button>
  );

  const renderEnhancedPostersGrid = (compactHeader = false) => (
    <section
      id="event-posters-showcase"
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Documented 2026 Events &amp; Winners
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {compactHeader
                ? 'Official 2026 Event Highlights & Archive Posters'
                : `2026 Event Posters, Winners & Delegations (${ATTACHED_MEDIA_GALLERY.length})`}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Full, uncropped archive of InteractUp&apos;s documented championships, international
              summit delegations, judges, and speakers—click any poster to inspect in full detail.
            </p>
          </div>
          {compactHeader && (
            <button
              type="button"
              onClick={() => onSelectSection('initiatives')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163A5C]"
            >
              <span>Open Full 2026 Timeline &amp; Initiatives</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ATTACHED_MEDIA_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPosterLightbox(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left shadow-xs transition-all hover:border-blue-600 hover:shadow-md"
            >
              <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-slate-100 p-2.5 sm:h-80">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white/95 text-slate-600 group-hover:border-blue-600 group-hover:text-blue-700">
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="border-t border-slate-200 bg-white p-3.5">
                <div className="text-[11px] font-semibold text-blue-700">
                  {item.displayDate} · {item.category}
                </div>
                <div className="mt-1 line-clamp-2 text-xs font-bold leading-snug text-slate-900">
                  {item.caption}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <>
      {/* HOME TAIL VIEW: Documented 2026 Event Gallery, Competitions, Promise, Stats, Campus Collabs, Directory, FAQ */}
      {view === 'home-tail' && (
        <>
          {renderEnhancedPostersGrid(true)}

          <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Active Competitions Carousel */}
                <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                      Open Programs
                    </p>
                    <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      Speaking &amp; Community Circles
                    </h2>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                      <div className="text-xs font-semibold text-blue-700">
                        {activeComp.badge}
                      </div>
                      <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                        {activeComp.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {activeComp.desc}
                      </p>
                      <a
                        href={activeComp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
                      >
                        <span>Register via Official Channel</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                    <div className="flex items-center gap-1.5">
                      {ACTIVE_COMPETITIONS.map((c, idx) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setCompIdx(idx)}
                          aria-label={`Select program ${idx + 1}: ${c.title}`}
                          className={`h-2.5 rounded-full transition-all ${
                            idx === compIdx ? 'w-7 bg-[#0F2942]' : 'w-2.5 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setImpactOpen(true)}
                        className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
                      >
                        Our Mission
                      </button>
                      <button
                        type="button"
                        onClick={() => setAllEventsOpen(true)}
                        className="min-h-[42px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
                      >
                        View All
                      </button>
                    </div>
                  </div>
                </div>

                {/* Work Promise */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    {WORK_PROMISE.eyebrow}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                    {WORK_PROMISE.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {WORK_PROMISE.subtitle}
                  </p>

                  <ul className="mt-6 space-y-4">
                    {WORK_PROMISE.pillars.map((pillar) => (
                      <li
                        key={pillar.audience}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-bold text-slate-900">{pillar.audience}</span>
                          <span aria-hidden="true" className="text-slate-400">
                            ·
                          </span>
                          <span className="font-semibold text-blue-700">{pillar.headline}</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {pillar.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Architectural Metrics Ledger */}
              <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
                <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
                  {STATS_BAR.map((stat) => (
                    <div key={stat.label} className="bg-white p-5 sm:p-6">
                      <div className="font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs font-semibold text-slate-900">{stat.label}</div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{stat.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* College & University Partnerships */}
          <section
            id="campus-collab"
            className="border-b border-slate-200 bg-white py-16 sm:py-20"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                      College &amp; University Partnerships
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold text-slate-900 text-balance sm:text-3xl">
                      Launch an Official InteractUp College Chapter on Your Campus
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      Partner with our National Committees to bring verified campus visibility,
                      student-support R&amp;D, live industry projects, curated internships, and
                      international delegation pathways directly to students across every academic
                      stream on your campus.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectSection('partners')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163A5C]"
                    >
                      <span>Explore Partnership Models</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectSection('immersion')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                    >
                      <span>New Delhi Immersion</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* 7-Slide Benefits Carousel */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        Benefits for Partner Campuses
                      </h3>
                      <p className="text-xs text-slate-500">
                        Structured programs unlocked across every discipline on partner campuses.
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
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-blue-600"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <span className="font-mono-tabular text-xs font-semibold text-slate-700">
                        {benefitIdx + 1} / {CAMPUS_BENEFITS.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next benefit"
                        onClick={() =>
                          setBenefitIdx((prev) => (prev + 1) % CAMPUS_BENEFITS.length)
                        }
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:border-blue-600"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
                    <div className="text-xs font-semibold text-blue-700">
                      {CAMPUS_BENEFITS[benefitIdx].kicker}
                    </div>
                    <h4 className="mt-1.5 text-xl font-bold text-slate-900">
                      {CAMPUS_BENEFITS[benefitIdx].title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
                            i === benefitIdx ? 'w-6 bg-[#0F2942]' : 'w-2 bg-slate-300'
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
                      className="text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Request Partner Chapter Details on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Dedicated Sections Directory */}
          <section className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  Platform Directory
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  Explore InteractUp Sections
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Navigate directly to any program area, partnership overview, or speaking tool.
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
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-blue-600"
                    >
                      <div>
                        <Icon className="h-5 w-5 text-blue-700" aria-hidden="true" />
                        <h3 className="mt-3 text-sm font-bold text-slate-900">{card.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {card.desc}
                        </p>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700">
                        <span>Open Section</span>
                        <ArrowRight
                          className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Public Speaking Guide & FAQ */}
          <section id="faq" className="border-b border-slate-200 bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Public Speaking Guide &amp; FAQ
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Key details on participating in speaking circles, international meets, and campus or
                brand partnerships.
              </p>

              <div className="mt-8 space-y-3">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-slate-200 bg-slate-50"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-slate-900"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-blue-700' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-200 bg-white px-5 py-4 text-sm leading-relaxed text-slate-600">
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
        <div className="min-h-[75vh] bg-slate-50">
          {renderEnhancedPostersGrid(false)}

          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
              <BackToHomeButton />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                Community Media Archive
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Leader Talks, Debates &amp; Meetups
              </h1>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Session highlights from speaker talks, mock press formats, speaking battles, and city
                chapters.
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
                    className={`min-h-[42px] whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                      galleryFilter === tab.key
                        ? 'border-[#0F2942] bg-[#0F2942] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600'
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
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-colors hover:border-blue-600"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                      {item.type === 'video' ? (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[#0F2942] text-white">
                          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0F2942]">
                            <Play className="h-5 w-5 fill-[#0F2942]" aria-hidden="true" />
                          </span>
                          <span className="mt-2 text-xs font-semibold tracking-wide text-blue-100">
                            Play Video Clip
                          </span>
                        </div>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain bg-slate-100 p-1.5 transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <div className="text-xs font-semibold text-blue-700">{item.tag}</div>
                      <h2 className="mt-1 text-base font-bold text-slate-900">{item.title}</h2>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {/* DEDICATED VIEW: MATCHMAKER */}
      {view === 'matchmaker' && (
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                3-Step Circle Matchmaker
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold text-slate-900">
                Find Your Right Circle
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Answer 3 brief questions to identify which InteractUp initiatives fit your goals.
              </p>

              <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-blue-700 transition-all duration-300"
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
                  <h2 className="text-lg font-bold text-slate-900">
                    1. What is your current profile?
                  </h2>
                  {[
                    { val: 'student', label: 'Undergraduate Student (All Streams & Disciplines)' },
                    { val: 'mba-ca', label: 'Postgraduate or Specialized Degree (Any Field)' },
                    { val: 'founder', label: 'Early Stage Founder or Entrepreneur' },
                    { val: 'professional', label: 'Working Professional' },
                    { val: 'creative', label: 'Creative Writer, Actor, or Artist' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, profile: opt.val }));
                        setQuizStep(2);
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-blue-600 hover:bg-blue-50/40"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 2 && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    2. What is your primary development goal?
                  </h2>
                  {[
                    { val: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
                    { val: 'branding', label: 'Personal Branding & LinkedIn Networks' },
                    { val: 'friendship', label: 'Peer Support & Authentic Connections' },
                    { val: 'casing', label: 'Structured Problem-Solving & Analytical Skills' },
                    { val: 'startup', label: 'Venture Building & Startup Pitching' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, priority: opt.val }));
                        setQuizStep(3);
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-blue-600 hover:bg-blue-50/40"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 3 && (
                <div className="mt-6 space-y-2.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    3. What is your weekly availability?
                  </h2>
                  {[
                    { val: 'consistent', label: 'Consistent: Active weekly sessions' },
                    { val: 'flexible', label: 'Flexible: Bi-weekly workshops & panels' },
                    { val: 'casual', label: 'Weekend debates & open community channels' },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizAnswers((p) => ({ ...p, commitment: opt.val }));
                        setQuizStep('results');
                      }}
                      className="flex min-h-[48px] w-full items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-left text-sm font-medium text-slate-800 hover:border-blue-600 hover:bg-blue-50/40"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {quizStep === 'results' && (
                <div className="mt-6">
                  <h2 className="text-xl font-bold text-slate-900">Recommended Initiatives</h2>
                  <div className="mt-4 space-y-3">
                    {quizRecommendations.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <strong className="text-base text-slate-900">{item.name}</strong>
                          <span className="font-semibold text-blue-700">{item.cost || 'Free'}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.desc}</p>
                        {item.applyUrl && (
                          <a
                            href={item.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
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
                    className="mt-5 min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-blue-600"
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
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Verified Records
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              Updates &amp; Documented Highlights
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Verified records from our documented 2026 events and summits.
            </p>

            <div className="mt-8 space-y-4">
              {ANNOUNCEMENTS.map((ann) => (
                <article
                  key={ann.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{ann.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ann.date}</span>
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-slate-900">{ann.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{ann.desc}</p>
                  {ann.ctaUrl.startsWith('#') ? (
                    <button
                      type="button"
                      onClick={() =>
                        onSelectSection(
                          ann.ctaUrl.replace(/^#/, '') as WorkspaceSectionId
                        )
                      }
                      className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{ann.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={ann.ctaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      <span>{ann.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: CORE COMMITTEE */}
      {view === 'committee' && (
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
                  Leadership &amp; Governance · Tenure 2026 - 2027
                </p>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  National Core Committee Members
                </h1>
                <p className="mt-2 text-base text-slate-600">
                  Meet the leaders coordinating operations, nurturing student talent, and running
                  national initiatives across campuses.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setShowCommitteeBenefits((p) => !p)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                >
                  <span>
                    {showCommitteeBenefits
                      ? 'Back to Core Committee Directory'
                      : 'Core Committee Benefits'}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setVolunteerModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
                >
                  <span>Volunteer Inquiry</span>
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
                      className={`min-h-[42px] whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                        committeeRoleFilter === tab.key
                          ? 'border-[#0F2942] bg-[#0F2942] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600'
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
                      className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
                    >
                      <img
                        src={member.image}
                        alt={`${member.name} — ${member.desc}`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-cover"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-blue-700">{member.desc}</div>
                        <h2 className="truncate text-base font-bold text-slate-900">
                          {member.name}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                          {member.trait}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Executive &amp; Volunteer Charter
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Benefits of National Core Committee Member
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Structured privileges provided to active members and volunteers of the National
                  Core Committee.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {COMMITTEE_BENEFITS.map((b) => (
                    <div
                      key={b.title}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="text-xs font-semibold text-blue-700">{b.kicker}</div>
                      <h3 className="mt-1 text-base font-bold text-slate-900">{b.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{b.desc}</p>
                      <div className="mt-3 text-[11px] font-medium text-slate-500">{b.meta}</div>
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
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Builders Ecosystem
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold text-slate-900">Startup Launchpad</h1>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                Co-create early-stage products, gather user feedback, and pitch ventures inside a
                collaborative environment.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h2 className="text-base font-bold text-[#0F2942]">MVP Testing</h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Test functional prototypes and gather structured early-adopter feedback from
                    peers.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h2 className="text-base font-bold text-[#0F2942]">Co-Founder Matchmaking</h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Connect with peers across engineering, medical, law, design, and business who
                    complement your skills.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h2 className="text-base font-bold text-[#0F2942]">Venture Pitching</h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Present decks and business outlines in constructive showcase sessions.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_LINKS.blueprintSyndicateForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163A5C]"
                >
                  <span>Apply via Blueprint Syndicate</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectSection('home', '#live-projects')}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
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
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Peer Intellectual Hub
              </p>
              <h1 className="mt-1.5 text-3xl font-extrabold text-slate-900">Mind Nutrients</h1>
              <p className="mt-2 text-base leading-relaxed text-slate-600">
                Weekly groups of 6–7 members research modern topics (AI workflows, policy &amp; law,
                valuation, systems, strategy) and teach them concisely in 10-minute slots.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  Sharpens rapid thought structuring under strict time limits.
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  Accelerates applied understanding by teaching concepts to peers.
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  Builds supportive, non-transactional professional networks.
                </li>
              </ul>

              <div className="mt-7">
                <a
                  href={SITE_LINKS.mindNutrientsForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163A5C]"
                >
                  <span>Apply for Mind Nutrients</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: IMPACT & BRAND */}
      {view === 'impact' && (
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              {IMPACT_CONTENT.heroTag}
            </p>
            <h1 className="mt-1.5 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {IMPACT_CONTENT.heroTitle}
            </h1>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
              {IMPACT_CONTENT.heroLead}
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
                {IMPACT_CONTENT.metrics.map((m) => (
                  <div key={m.label} className="p-5">
                    <div className="font-mono-tabular text-3xl font-extrabold text-[#0F2942]">
                      {m.num}
                    </div>
                    <div className="mt-1 text-xs font-bold text-slate-900">{m.label}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">{m.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {IMPACT_CONTENT.pillars.map((p) => (
                <div
                  key={p.index}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-blue-700">
                    {p.index}
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">{p.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">
              Documented 2026 Highlights
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {IMPACT_CONTENT.hallOfFame.map((h) => (
                <div key={h.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="text-xs font-semibold text-blue-700">{h.tag}</div>
                  <div className="mt-1 text-base font-bold text-slate-900">{h.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{h.desc}</p>
                </div>
              ))}
            </div>

            <h2 className="mt-10 text-2xl font-bold text-slate-900">Featured Summit Remark</h2>
            <blockquote className="mt-4 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                {IMPACT_CONTENT.guestHighlight.event}
              </div>
              <p className="mt-2 text-lg font-semibold leading-snug text-slate-900">
                &quot;{IMPACT_CONTENT.guestHighlight.quote}&quot;
              </p>
              <footer className="mt-3 text-xs text-slate-600">
                <strong className="text-slate-900">{IMPACT_CONTENT.guestHighlight.name}</strong> —{' '}
                {IMPACT_CONTENT.guestHighlight.role}
              </footer>
            </blockquote>
          </div>
        </section>
      )}

      {/* DEDICATED VIEW: CENTRALIZED APPLICATION PORTAL */}
      {view === 'portal' && (
        <section className="min-h-[75vh] bg-slate-50 py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <BackToHomeButton />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              All 9 Open Forms &amp; Channels
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              Centralized Application Portal
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Access official registration links and community groups in one place.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PORTAL_FORMS.map((form) => (
                <div
                  key={form.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{form.name}</h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{form.desc}</p>
                  </div>
                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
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

      {/* MODAL: Our Impact & Mission */}
      {impactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="InteractUp Mission & Verified Metrics"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6"
          onClick={() => setImpactOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  {IMPACT_CONTENT.heroTag}
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                  {IMPACT_CONTENT.heroTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setImpactOpen(false)}
                aria-label="Close Mission Report"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">{IMPACT_CONTENT.heroLead}</p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {IMPACT_CONTENT.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="font-mono-tabular text-xl font-extrabold text-[#0F2942]">
                    {m.num}
                  </div>
                  <div className="mt-0.5 text-xs font-bold text-slate-900">{m.label}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{m.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {IMPACT_CONTENT.pillars.map((p) => (
                <div key={p.index} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-mono-tabular text-xs font-semibold text-blue-700">
                    {p.index}
                  </div>
                  <h4 className="mt-1 text-base font-bold text-slate-900">{p.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>

            <h4 className="mt-6 text-lg font-bold text-slate-900">Documented 2026 Highlights</h4>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {IMPACT_CONTENT.hallOfFame.map((h) => (
                <div key={h.title} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-[11px] font-semibold text-blue-700">{h.tag}</div>
                  <div className="mt-1 text-sm font-bold text-slate-900">{h.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{h.desc}</p>
                </div>
              ))}
            </div>

            <blockquote className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold text-blue-700">
                {IMPACT_CONTENT.guestHighlight.event}
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                &quot;{IMPACT_CONTENT.guestHighlight.quote}&quot;
              </p>
              <footer className="mt-2 text-xs text-slate-600">
                <strong className="text-slate-900">{IMPACT_CONTENT.guestHighlight.name}</strong> —{' '}
                {IMPACT_CONTENT.guestHighlight.role}
              </footer>
            </blockquote>
          </div>
        </div>
      )}

      {/* MODAL: All Open Competitions & Circles */}
      {allEventsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Community Competitions & Circles"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4"
          onClick={() => setAllEventsOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Community Competitions &amp; Circles
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Recurring speaking formats, wellness sessions, and problem-solving rounds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAllEventsOpen(false)}
                aria-label="Close list"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {ACTIVE_COMPETITIONS.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-blue-700">{ev.badge}</div>
                    <h4 className="text-base font-bold text-slate-900">{ev.title}</h4>
                    <p className="mt-1 text-xs text-slate-600">{ev.desc}</p>
                  </div>
                  <a
                    href={ev.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
                  >
                    <span>Join</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Gallery Lightbox (Media Archive) */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <div className="text-xs font-semibold text-blue-700">{lightboxItem.tag}</div>
                <h3 className="text-lg font-bold text-slate-900">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-100 p-4 text-center">
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="mx-auto max-h-[60vh] w-full rounded object-contain"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[60vh] w-auto rounded object-contain"
                />
              )}
            </div>

            <div className="px-6 py-4 text-sm text-slate-600">{lightboxItem.desc}</div>
          </div>
        </div>
      )}

      {/* MODAL: Enhanced 2026 Event Poster Lightbox with Prev / Next */}
      {posterLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={posterLightbox.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setPosterLightbox(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div className="min-w-0 pr-4">
                <div className="text-[11px] font-semibold text-blue-700">
                  {posterLightbox.displayDate} · {posterLightbox.category} ({posterIdx + 1}/
                  {ATTACHED_MEDIA_GALLERY.length})
                </div>
                <div className="truncate text-sm font-bold text-slate-900">
                  {posterLightbox.caption}
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => stepPosterLightbox(-1)}
                  aria-label="Previous visual"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPosterLightbox(1)}
                  aria-label="Next visual"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPosterLightbox(null)}
                  aria-label="Close lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto bg-slate-100 p-4 text-center">
              <img
                src={posterLightbox.src}
                alt={posterLightbox.alt}
                className="mx-auto max-h-[76vh] w-auto rounded-lg object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Volunteer Inquiry Confirmation */}
      {volunteerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Confirm Volunteering Inquiry"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4"
          onClick={() => setVolunteerModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold text-slate-900">Confirm Volunteering Inquiry</h3>
              <button
                type="button"
                onClick={() => setVolunteerModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Proceed to WhatsApp (+91 83838 48516) to inquire about volunteering and Round 1 of the
              National Core Committee selection process.
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <div className="font-semibold text-slate-900">Pre-filled WhatsApp Message</div>
              <p className="mt-1 italic">
                &quot;I want to volunteer for the NGO, please let me know if there is any space and
                also let me know Round 1 of selection process.&quot;
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setVolunteerModalOpen(false)}
                className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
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
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
              >
                <span>Proceed to WhatsApp</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
