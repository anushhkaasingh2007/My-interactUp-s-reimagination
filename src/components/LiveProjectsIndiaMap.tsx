import React, { useEffect, useState } from 'react';
import { ArrowRight, MapPin, X } from 'lucide-react';
import {
  LIVE_PROJECT_TRACKS,
  LIVE_PROJECTS_CITIES,
  SITE_LINKS,
} from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';
import { playStageChime } from '../utils/stageAudio';

interface LiveProjectsIndiaMapProps {
  onSelectSection: (id: WorkspaceSectionId) => void;
}

const PARTNER_OPTIONS = [
  {
    title: 'College Collaboration / Campus Chapter',
    desc: 'Host Immersion programs, speaking/casing cohorts & launch InteractUp on campus',
    waMsg: 'Hi InteractUp team! We want to explore launching an Official InteractUp College Chapter / Campus Collaboration.',
  },
  {
    title: 'Pan-India Live Project & Field Audits',
    desc: 'Mystery Audits, Fixed Asset Audits, Stock Audits & pan-India field research',
    waMsg: 'Hi InteractUp team! We would like to discuss a Pan-India Live Project (Mystery Audit / Fixed Asset / Stock Audit / Market Research).',
  },
  {
    title: 'Branded Competition & Youth Awareness',
    desc: 'End-to-end flagship competitions & authentic campus branding across India',
    waMsg: 'Hi InteractUp team! We want to collaborate on a Branded Competition & Youth Awareness campaign.',
  },
];

export const LiveProjectsIndiaMap: React.FC<LiveProjectsIndiaMapProps> = ({
  onSelectSection,
}) => {
  const [selectedTrackKey, setSelectedTrackKey] = useState(LIVE_PROJECT_TRACKS[0].key);
  const [selectedCityName, setSelectedCityName] = useState(LIVE_PROJECTS_CITIES[0].name);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);

  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.key === selectedTrackKey) || LIVE_PROJECT_TRACKS[0];
  const activeCity =
    LIVE_PROJECTS_CITIES.find((c) => c.name === selectedCityName) || LIVE_PROJECTS_CITIES[0];

  useEffect(() => {
    if (!partnerModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPartnerModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [partnerModalOpen]);

  return (
    <section
      id="live-projects"
      className="border-b border-slate-900/10 bg-[#F3EFE6] py-16 dark:border-[#D4AF37]/15 dark:bg-[#08090D] sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              LIVE PROJECTS &amp; REAL-WORLD EXECUTION · Pan-India Reach (45+ Cities)
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-4xl">
              Hands-On Live Projects{' '}
              <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                Beyond Textbooks
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-stone-300">
              Bridging academics and the real corporate world—our vetted pan-India cohorts of multidisciplinary student leaders across all branches execute structured on-ground assignments across Indian cities.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Stylized Pan-India Cities Map + Active Track Spotlight */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <div className="rounded-3xl border border-slate-900/10 bg-[#050507] p-6 text-white dark:border-[#D4AF37]/25">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D4AF37]/15 pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Live-Project City Network
                  </h3>
                  <p className="text-xs text-stone-300">
                    Click any hub city to see active execution cohorts along the voice wave.
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-[#F5D061]">
                  45+ Cities
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
                <div className="md:col-span-7">
                  <svg
                    viewBox="0 0 108 100"
                    className="mx-auto h-64 w-full max-w-[320px]"
                    role="img"
                    aria-label="Pan-India map of InteractUp live project hubs"
                  >
                    <defs>
                      <linearGradient id="indiaGoldWave" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FDE68A" />
                        <stop offset="100%" stopColor="#D4AF37" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M36,10 L46,12 L51,22 L66,28 L77,32 L82,40 L72,49 L62,55 L52,70 L41,90 L33,76 L26,64 L18,48 L15,38 L24,30 L30,18 Z"
                      fill="rgba(212, 175, 55, 0.05)"
                      stroke="rgba(212, 175, 55, 0.25)"
                      strokeWidth="0.9"
                    />
                    {/* Animated Quadratic Bezier Route Arcs from Delhi NCR (37, 27) across India */}
                    {LIVE_PROJECTS_CITIES.slice(1).map((city, idx) => {
                      const origin = LIVE_PROJECTS_CITIES[0];
                      const midX = (origin.x + city.x) / 2 + (idx % 2 === 0 ? -5 : 6);
                      const midY = Math.min(origin.y, city.y) - 6;
                      const isActiveArc =
                        activeCity.name === city.name || activeTrack.cities.includes(city.name);
                      return (
                        <path
                          key={`arc-${city.name}`}
                          d={`M${origin.x},${origin.y} Q${midX},${midY} ${city.x},${city.y}`}
                          fill="none"
                          stroke="url(#indiaGoldWave)"
                          strokeWidth={isActiveArc ? '1.35' : '0.75'}
                          strokeDasharray="2.5 2.5"
                          opacity={isActiveArc ? '0.92' : '0.32'}
                          className="route-arc-flow"
                        />
                      );
                    })}
                    {LIVE_PROJECTS_CITIES.map((city) => {
                      const isTrackCity = activeTrack.cities.includes(city.name);
                      const isSelected = city.name === activeCity.name;
                      return (
                        <g
                          key={city.name}
                          role="button"
                          tabIndex={0}
                          aria-label={`Select ${city.name}: ${city.role}`}
                          className="cursor-pointer focus:outline-none"
                          onClick={() => {
                            playStageChime('star');
                            setSelectedCityName(city.name);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              playStageChime('star');
                              setSelectedCityName(city.name);
                            }
                          }}
                        >
                          <circle
                            cx={city.x}
                            cy={city.y}
                            r={isSelected ? 5.2 : 3.4}
                            fill={isSelected ? '#F5D061' : isTrackCity ? '#D4AF37' : '#78716C'}
                            opacity="0.3"
                          />
                          <circle
                            cx={city.x}
                            cy={city.y}
                            r={isSelected ? 2.6 : 1.9}
                            fill={isSelected ? '#FDE68A' : isTrackCity ? '#D4AF37' : '#A8A29E'}
                          />
                          <text
                            x={city.x + 3.5}
                            y={city.y + 1}
                            className="fill-stone-200 text-[3.8px] font-medium"
                          >
                            {city.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#0B0C10] p-4 md:col-span-5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5D061]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeCity.name}</span>
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-bold text-white">
                    {activeCity.role}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-300">
                    {activeCity.highlights}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {LIVE_PROJECTS_CITIES.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          playStageChime('star');
                          setSelectedCityName(c.name);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                          c.name === activeCity.name
                            ? 'accent-gradient-bg text-[#050507]'
                            : 'bg-white/10 text-stone-300 hover:bg-[#D4AF37]/20'
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-stone-400">
                <span className="font-semibold text-amber-800 dark:text-[#F5D061]">
                  {activeTrack.status}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTrack.cohort}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                {activeTrack.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                {activeTrack.desc}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-stone-400">
                {activeTrack.cities.map((c, idx) => (
                  <React.Fragment key={c}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => setSelectedCityName(c)}
                      className="hover:text-slate-900 dark:hover:text-[#F5D061]"
                    >
                      {c}
                    </button>
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setPartnerModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  <span>Explore Live Project Collaborations</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSection('committee')}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10"
                >
                  Meet National Committees
                </button>
              </div>
            </div>
          </div>

          {/* Right: 6 Clickable Live Project Tracks */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="mb-1 flex items-center justify-between text-xs text-slate-500 dark:text-stone-400">
              <span className="font-semibold text-slate-800 dark:text-stone-200">
                Past &amp; Active Live Project Tracks
              </span>
              <span>Click any track to preview</span>
            </div>

            {LIVE_PROJECT_TRACKS.map((track) => {
              const isSelected = track.key === activeTrack.key;
              return (
                <button
                  key={track.key}
                  type="button"
                  onClick={() => setSelectedTrackKey(track.key)}
                  className={`flex min-h-[72px] w-full flex-col justify-center rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isSelected
                      ? 'border-amber-600 bg-white shadow-sm dark:border-[#F5D061] dark:bg-[#12141C]'
                      : 'border-slate-900/10 bg-white/80 hover:bg-white dark:border-[#D4AF37]/15 dark:bg-[#0B0C10]/90 dark:hover:bg-[#12141C]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-950 dark:text-white">
                      {track.label}
                    </span>
                    <span className="text-[11px] font-semibold text-amber-800 dark:text-[#F5D061]">
                      {track.status.includes('Past') ? 'Past Live Project' : 'Pan-India Track'}
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-stone-400">
                    {track.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Collaborate With InteractUp Modal */}
      {partnerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Collaborate With InteractUp"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
          onClick={() => setPartnerModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-slate-900/10 bg-[#FAF8F4] p-6 shadow-2xl dark:border-[#D4AF37]/30 dark:bg-[#0B0C10]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  Collaborate With InteractUp
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-stone-300">
                  Choose how your college or organization would like to partner with InteractUp&apos;s pan-India network (6,000+ members across 45+ campuses):
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPartnerModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-900/5 dark:text-stone-400 dark:hover:bg-[#D4AF37]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {PARTNER_OPTIONS.map((opt) => (
                <a
                  key={opt.title}
                  href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(opt.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setPartnerModalOpen(false)}
                  className="block rounded-2xl border border-slate-900/10 bg-white p-4 transition-colors hover:border-amber-600 dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:hover:border-[#F5D061]"
                >
                  <div className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {opt.title}
                  </div>
                  <div className="mt-1 text-xs text-slate-600 dark:text-stone-300">
                    {opt.desc}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
