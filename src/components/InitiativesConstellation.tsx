import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INITIATIVES_LIST, InitiativeItem } from '../content/siteContent';
import { playStageChime } from '../utils/stageAudio';

const FILTER_TABS: { key: 'all' | InitiativeItem['category']; label: string }[] = [
  { key: 'all', label: 'All Initiatives (13)' },
  { key: 'soft', label: 'Soft Skills & Stage' },
  { key: 'hard', label: 'Hard Skills & Careers' },
  { key: 'exec', label: 'Execution & Startups' },
  { key: 'community', label: 'Wellness & Global' },
];

const CONSTELLATION_COORDS: [number, number][] = [
  [70, 150],
  [145, 78],
  [220, 200],
  [300, 92],
  [375, 222],
  [455, 115],
  [530, 195],
  [605, 76],
  [680, 212],
  [755, 110],
  [825, 185],
  [895, 88],
  [945, 162],
];

export const InitiativesConstellation: React.FC = () => {
  const [filter, setFilter] = useState<'all' | InitiativeItem['category']>('all');
  const [selectedId, setSelectedId] = useState<string>(INITIATIVES_LIST[0].id);

  const filtered = useMemo(() => {
    if (filter === 'all') return INITIATIVES_LIST;
    return INITIATIVES_LIST.filter((item) => item.category === filter);
  }, [filter]);

  const activeStar = useMemo(() => {
    return INITIATIVES_LIST.find((i) => i.id === selectedId) || INITIATIVES_LIST[0];
  }, [selectedId]);

  const constellationPath = useMemo(() => {
    return CONSTELLATION_COORDS.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  }, []);

  return (
    <section
      id="initiatives"
      className="border-b border-slate-900/10 bg-[#FAF8F4] py-16 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
            13+ Specialized Ecosystems
          </p>
          <h2 className="mt-2 font-display text-[1.625rem] leading-[1.12] font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-4xl">
            EVERYTHING UNDER ONE{' '}
            <span className="font-editorial font-normal italic accent-gradient-text text-[1.15em]">
              ROOF
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-stone-300">
            From conquering stage fear and financial valuation to live industry projects and global exchanges—every initiative is built for holistic growth.
          </p>
        </div>

        {/* Interactive Gold Voice-Wave Constellation of the 13 Initiatives */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-900/10 bg-[#050507] p-5 text-white dark:border-[#D4AF37]/25 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4AF37]/15 pb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                01. The 13-Initiative Constellation
              </h3>
              <p className="text-xs text-stone-300">
                Select any star node along the voice wave to inspect the initiative pathway.
              </p>
            </div>
            <div className="text-xs text-stone-300">
              <span>{activeStar.kicker}</span>
              <span className="mx-2 text-stone-500" aria-hidden="true">·</span>
              <span className="text-[#F5D061] font-semibold">{activeStar.cost || 'Free'}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              <svg
                viewBox="-15 0 1030 300"
                className="h-auto w-full"
                role="img"
                aria-label="Interactive constellation connecting all 13 InteractUp initiatives"
              >
                <defs>
                  <linearGradient id="constellationGoldWave" x1="0" y1="0" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FDE68A" />
                    <stop offset="50%" stopColor="#F5D061" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </linearGradient>
                </defs>
                <path
                  d={constellationPath}
                  fill="none"
                  stroke="url(#constellationGoldWave)"
                  strokeWidth="2.4"
                  opacity="0.6"
                />
                {INITIATIVES_LIST.map((item, idx) => {
                  const [cx, cy] = CONSTELLATION_COORDS[idx] || [500, 150];
                  const isMatch = filter === 'all' || item.category === filter;
                  const isSelected = item.id === activeStar.id;
                  return (
                    <g
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${item.name} initiative`}
                      className="cursor-pointer focus:outline-none"
                      onClick={() => {
                        playStageChime('star');
                        setSelectedId(item.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          playStageChime('star');
                          setSelectedId(item.id);
                        }
                      }}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 18 : 11}
                        fill={isSelected ? '#FDE68A' : '#D4AF37'}
                        opacity={isMatch ? (isSelected ? 0.25 : 0.12) : 0.04}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 8 : 5.5}
                        fill={isSelected ? '#FDE68A' : isMatch ? '#D4AF37' : '#57534E'}
                        stroke="#050507"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={idx % 2 === 0 ? cy + 24 : cy - 16}
                        textAnchor="middle"
                        className="fill-stone-300 text-[10px] font-medium"
                        opacity={isMatch ? 0.95 : 0.35}
                      >
                        {item.name.length > 18 ? `${item.name.slice(0, 16)}…` : item.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="min-w-0 rounded-2xl border border-[#D4AF37]/25 bg-[#0B0C10] p-5 lg:col-span-4">
              <div className="text-xs font-medium text-[#F5D061]">
                {activeStar.categoryLabel} · {activeStar.duration || 'Active'}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                {activeStar.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-300">
                {activeStar.desc}
              </p>
              {activeStar.applyUrl && (
                <a
                  href={activeStar.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  <span>Join / Apply</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter initiatives by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`min-h-[44px] whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  active
                    ? 'text-[#050507] font-bold accent-gradient-bg'
                    : 'border border-slate-900/15 bg-white text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10] dark:text-stone-200 dark:hover:bg-[#D4AF37]/10'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Initiatives Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-150 hover:-translate-y-0.5 dark:bg-[#0B0C10] ${
                selectedId === item.id
                  ? 'border-amber-600 dark:border-[#F5D061]'
                  : 'border-slate-900/10 dark:border-[#D4AF37]/15'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050507]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#FDE68A]">
                  {item.kicker}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-stone-400">
                    <span>{item.categoryLabel}</span>
                    {item.cost && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.cost}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                    {item.desc}
                  </p>
                </div>

                {item.applyUrl && (
                  <div className="mt-4 pt-3 border-t border-slate-900/5 dark:border-[#D4AF37]/10">
                    <a
                      href={item.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline dark:text-[#F5D061]"
                    >
                      <span>Register / Connect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
