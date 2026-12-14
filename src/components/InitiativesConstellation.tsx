import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { INITIATIVES_LIST, InitiativeItem } from '../content/siteContent';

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
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            13 Specialized Ecosystems
          </p>
          <h2 className="mt-2 text-2xl leading-[1.15] font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl">
            Everything Under <span className="text-blue-700">One Roof</span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            From conquering stage fear and financial valuation to live industry projects and global exchanges—every initiative is structured for practical capability building.
          </p>
        </div>

        {/* Clean Corporate Program Roadmap */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                01. The 13-Initiative Roadmap
              </h3>
              <p className="text-xs text-slate-500">
                Select any node to inspect the initiative pathway and application link.
              </p>
            </div>
            <div className="text-xs text-slate-600">
              <span>{activeStar.kicker}</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              <span className="font-semibold text-blue-700">{activeStar.cost || 'Free'}</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-3 lg:col-span-8">
              <svg
                viewBox="-15 0 1030 300"
                className="h-auto w-full"
                role="img"
                aria-label="Interactive roadmap connecting all 13 InteractUp initiatives"
              >
                <path
                  d={constellationPath}
                  fill="none"
                  stroke="#BFDBFE"
                  strokeWidth="2.4"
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
                      onClick={() => setSelectedId(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(item.id);
                        }
                      }}
                    >
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 16 : 10}
                        fill={isSelected ? '#1D4ED8' : '#3B82F6'}
                        opacity={isMatch ? (isSelected ? 0.18 : 0.08) : 0.03}
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 8 : 5.5}
                        fill={isSelected ? '#0F2942' : isMatch ? '#1D4ED8' : '#CBD5E1'}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={idx % 2 === 0 ? cy + 24 : cy - 16}
                        textAnchor="middle"
                        className="fill-slate-700 text-[10px] font-semibold"
                        opacity={isMatch ? 1 : 0.35}
                      >
                        {item.name.length > 18 ? `${item.name.slice(0, 16)}…` : item.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
              <div className="text-xs font-semibold text-blue-700">
                {activeStar.categoryLabel} · {activeStar.duration || 'Active'}
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                {activeStar.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {activeStar.desc}
              </p>
              {activeStar.applyUrl && (
                <a
                  href={activeStar.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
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
                className={`min-h-[44px] whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-[#0F2942] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-600 hover:bg-white'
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
              className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-150 ${
                selectedId === item.id
                  ? 'border-blue-700 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white">
                  {item.kicker}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-blue-700">{item.categoryLabel}</span>
                    {item.cost && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.cost}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>

                {item.applyUrl && (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <a
                      href={item.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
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
