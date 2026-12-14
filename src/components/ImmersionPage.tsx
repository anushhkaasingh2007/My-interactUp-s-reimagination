import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, X } from 'lucide-react';
import {
  DELHI_FEATURED_MONUMENTS,
  DELHI_MORE_PLACES,
  IMMERSION_COVERAGE,
  IMMERSION_EVENINGS,
  IMMERSION_HERO,
  IMMERSION_ITINERARY,
  IMMERSION_MARKET_CHALLENGE,
  IMMERSION_MIND_GAMES,
  IMMERSION_OUTCOMES,
  IMMERSION_PEDAGOGY,
  IMMERSION_WORKSHOPS,
  MindGameItem,
} from '../content/immersionContent';
import { SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface ImmersionPageProps {
  onSelectSection: (id: WorkspaceSectionId) => void;
}

const STARTING_RATE = 3000;

export const ImmersionPage: React.FC<ImmersionPageProps> = ({ onSelectSection }) => {
  const [gameCat, setGameCat] = useState<'all' | MindGameItem['cat']>('all');
  const [selectedGameTitle, setSelectedGameTitle] = useState(IMMERSION_MIND_GAMES[0].title);
  const [showMoreDelhi, setShowMoreDelhi] = useState(false);
  const [activeDay, setActiveDay] = useState<'1' | '2' | '3' | 'ext'>('1');

  const [students, setStudents] = useState(20);
  const [days, setDays] = useState(2);

  const [modalOpen, setModalOpen] = useState(false);
  const [univName, setUnivName] = useState('');
  const [coordName, setCoordName] = useState('');
  const [coordEmail, setCoordEmail] = useState('');
  const [coordPhone, setCoordPhone] = useState('');
  const [prefMonth, setPrefMonth] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen]);

  const filteredGames = useMemo(() => {
    if (gameCat === 'all') return IMMERSION_MIND_GAMES;
    return IMMERSION_MIND_GAMES.filter((g) => g.cat === gameCat);
  }, [gameCat]);

  const activeGame = useMemo(() => {
    return (
      filteredGames.find((g) => g.title === selectedGameTitle) ||
      filteredGames[0] ||
      IMMERSION_MIND_GAMES[0]
    );
  }, [filteredGames, selectedGameTitle]);

  const currentItinerary =
    IMMERSION_ITINERARY.find((d) => d.key === activeDay) || IMMERSION_ITINERARY[0];

  const perStudent = STARTING_RATE * days;
  const totalEstimate = perStudent * students;

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const est = totalEstimate.toLocaleString('en-IN');
    const msg =
      `New InteractUp Immersion Inquiry\n` +
      `Institution: ${univName.trim()}\n` +
      `Coordinator: ${coordName.trim()} (${coordPhone.trim()}, ${coordEmail.trim()})\n` +
      `Cohort: ${students} students | Duration: ${days} days\n` +
      `Preferred Month: ${prefMonth.trim() || 'Upcoming Term'}\n` +
      `Starting Estimate: ₹${est}`;
    const url = `https://api.whatsapp.com/send?phone=${SITE_LINKS.whatsappNumber}&text=${encodeURIComponent(msg)}`;
    setSubmittedWaUrl(url);
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Immersion Hero */}
      <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectSection('home')}
            className="mb-6 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Overview</span>
          </button>

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            {IMMERSION_HERO.eyebrow}
          </p>
          <h1 className="mt-2 max-w-4xl text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-5xl">
            {IMMERSION_HERO.headline}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {IMMERSION_HERO.lead}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setSubmittedWaUrl(null);
                setModalOpen(true);
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white hover:bg-[#163A5C]"
            >
              <span>Partner With Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href="#investment"
              className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
            >
              Estimate Cohort Investment
            </a>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <div className="grid grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x lg:grid-cols-4 lg:divide-y-0">
              {IMMERSION_HERO.stats.map((st) => (
                <div key={st.label} className="p-5">
                  <div className="text-xs text-slate-500">{st.label}</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                    {st.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {IMMERSION_HERO.photos.map((photo) => (
              <div
                key={photo.src}
                className="aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs font-medium text-slate-500">{IMMERSION_HERO.tagline}</p>
        </div>
      </section>

      {/* 01 — Pedagogical Architecture */}
      <section id="pedagogy" className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            {IMMERSION_PEDAGOGY.kicker}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
            {IMMERSION_PEDAGOGY.title}
          </h2>
          <p className="mt-2 max-w-3xl text-base text-slate-600">{IMMERSION_PEDAGOGY.subtitle}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMMERSION_PEDAGOGY.stages.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="font-mono-tabular text-xs font-bold text-blue-700">{s.num}</div>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900">
              Core Competencies &amp; Technical Capabilities
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              {IMMERSION_PEDAGOGY.competenciesSubtitle}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {IMMERSION_PEDAGOGY.competencies.map((comp, idx) => (
                <div
                  key={comp}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800"
                >
                  <span className="font-mono-tabular mr-2 text-blue-700">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  {comp}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Workshops & Assessment */}
      <section id="workshops" className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            {IMMERSION_WORKSHOPS.kicker}
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
            {IMMERSION_WORKSHOPS.title}
          </h2>
          <p className="mt-2 max-w-3xl text-base text-slate-600">{IMMERSION_WORKSHOPS.subtitle}</p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {IMMERSION_WORKSHOPS.items.map((w) => (
              <div key={w.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">{w.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{w.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#0F2942] p-6 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
              {IMMERSION_WORKSHOPS.assessmentKicker}
            </p>
            <h3 className="mt-1 text-2xl font-bold">{IMMERSION_WORKSHOPS.assessmentTitle}</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-200">
              {IMMERSION_WORKSHOPS.assessmentDesc}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {IMMERSION_WORKSHOPS.assessmentDimensions.map((dim) => (
                <div
                  key={dim}
                  className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white"
                >
                  {dim}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 03 — Flagship Field Simulation & Curated Mind Games */}
      <section id="simulations" className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              {IMMERSION_MARKET_CHALLENGE.kicker}
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
              {IMMERSION_MARKET_CHALLENGE.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {IMMERSION_MARKET_CHALLENGE.desc}
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {IMMERSION_MARKET_CHALLENGE.skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Strategic &amp; Technical Competitions
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
              Curated Mind Games &amp; Applied Arenas
            </h2>

            <div className="mt-5 flex flex-wrap gap-2">
              {(
                [
                  { key: 'all', label: 'All (10)' },
                  { key: 'strategy', label: 'Strategy & Logic' },
                  { key: 'technical', label: 'Technical & Market' },
                  { key: 'leadership', label: 'Leadership & Ethics' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setGameCat(tab.key)}
                  className={`min-h-[42px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    gameCat === tab.key
                      ? 'border-[#0F2942] bg-[#0F2942] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-6">
                {filteredGames.map((g, idx) => {
                  const isSel = g.title === activeGame.title;
                  return (
                    <button
                      key={g.title}
                      type="button"
                      onClick={() => setSelectedGameTitle(g.title)}
                      className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-xs transition-colors ${
                        isSel
                          ? 'border-[#0F2942] bg-[#0F2942] text-white'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-blue-600'
                      }`}
                    >
                      <span className="truncate font-semibold">
                        {String(idx + 1).padStart(2, '0')}. {g.title}
                      </span>
                      <span
                        className={`shrink-0 text-[11px] font-semibold ${
                          isSel ? 'text-blue-200' : 'text-blue-700'
                        }`}
                      >
                        {g.focus}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-blue-700">{activeGame.focus}</span>
                    <span className="text-slate-500">Fit: {activeGame.fit}</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{activeGame.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{activeGame.desc}</p>
                </div>
                <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  Custom formats can be calibrated to your department&apos;s academic goals before
                  your cohort arrives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Delhi Sightseeing & Cultural Exposure */}
      <section id="delhi" className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            04 — City &amp; Cultural Exposure
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
            Delhi Sightseeing &amp; Iconic Landmarks
          </h2>
          <p className="mt-2 max-w-3xl text-base text-slate-600">
            Curated heritage, governance, and commercial landmarks across New Delhi—tailored to your
            cohort&apos;s academic focus and immersion schedule.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {DELHI_FEATURED_MONUMENTS.map((m, idx) => (
              <div
                key={m.name}
                className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 sm:flex-row ${
                  idx === 4 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="h-44 shrink-0 sm:h-auto sm:w-48">
                  <img
                    src={m.img}
                    alt={m.name}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-5">
                  <span className="text-xs font-semibold text-blue-700">{m.tag}</span>
                  <h3 className="mt-1 text-lg font-bold text-slate-900">{m.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowMoreDelhi((p) => !p)}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
          >
            <span>
              {showMoreDelhi ? 'Show Fewer Destinations' : 'See More Destinations (+7)'}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform ${showMoreDelhi ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          {showMoreDelhi && (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DELHI_MORE_PLACES.map((p) => (
                <div key={p.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-semibold text-blue-700">{p.tag}</div>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Evenings & Post-Immersion Pathways */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Evenings &amp; Celebration
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">{IMMERSION_EVENINGS.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {IMMERSION_EVENINGS.items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Beyond The Immersion
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {IMMERSION_EVENINGS.pathwaysTitle}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {IMMERSION_EVENINGS.pathways.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-slate-500">{IMMERSION_EVENINGS.footnote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Modular Schedule */}
      <section id="itinerary" className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            05 — Modular Schedule
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">
            Flexible &amp; Extendable Programme Structure
          </h2>
          <p className="mt-2 max-w-3xl text-base text-slate-600">
            Start with our signature 2-day core or extend up to 7 days with industry visits,
            technical sprints, and deeper Delhi circuits.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {IMMERSION_ITINERARY.map((day) => (
              <button
                key={day.key}
                type="button"
                onClick={() => setActiveDay(day.key)}
                className={`min-h-[42px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                  activeDay === day.key
                    ? 'border-[#0F2942] bg-[#0F2942] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-600'
                }`}
              >
                {day.tabLabel}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {currentItinerary.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
              {currentItinerary.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 06 — Cohort Budget Estimator */}
      <section id="investment" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
            06 — Institutional Investment
          </p>
          <h2 className="mt-1.5 text-3xl font-extrabold text-slate-900">Cohort Budget Estimator</h2>
          <p className="mt-2 text-base text-slate-600">
            All-inclusive programmes starting from ₹3,000 per student per day.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:col-span-6">
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm font-semibold">
                    <label htmlFor="calc-students">Cohort Size</label>
                    <span className="font-mono-tabular text-blue-700">{students} students</span>
                  </div>
                  <input
                    id="calc-students"
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={students}
                    onChange={(e) => setStudents(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-700"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold">
                    <label htmlFor="calc-days">Immersion Duration (Extendable)</label>
                    <span className="font-mono-tabular text-blue-700">{days} days</span>
                  </div>
                  <input
                    id="calc-days"
                    type="range"
                    min={2}
                    max={7}
                    step={1}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="mt-2 w-full accent-blue-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5">
                  <div>
                    <div className="text-xs text-slate-500">Starting rate per student</div>
                    <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-slate-900">
                      ₹{perStudent.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500">Estimated Cohort Total (Starting)</div>
                    <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                      ₹{totalEstimate.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-500">
                  Final institutional quotes scale with accommodation tier, custom technical
                  workshops, and extended Delhi/NCR industry visits.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedWaUrl(null);
                    setModalOpen(true);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white hover:bg-[#163A5C]"
                >
                  Request Tailored Proposal
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  All-Inclusive Programme Coverage
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  {IMMERSION_COVERAGE.map((c) => (
                    <li key={c}>· {c}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Institutional &amp; Student Learning Outcomes
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  {IMMERSION_OUTCOMES.map((o) => (
                    <li key={o}>· {o}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proposal Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Request University Proposal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  For Institutions
                </p>
                <h3 className="text-xl font-bold text-slate-900">Request University Proposal</h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!submittedWaUrl ? (
              <form onSubmit={handleProposalSubmit} className="mt-4 space-y-3">
                <p className="text-xs text-slate-600">
                  Share your cohort details to receive a customized itinerary and institutional quote.
                </p>
                <input
                  required
                  type="text"
                  value={univName}
                  onChange={(e) => setUnivName(e.target.value)}
                  placeholder="University / College Name"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <input
                  required
                  type="text"
                  value={coordName}
                  onChange={(e) => setCoordName(e.target.value)}
                  placeholder="Faculty / Coordinator"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    required
                    type="email"
                    value={coordEmail}
                    onChange={(e) => setCoordEmail(e.target.value)}
                    placeholder="Official Email"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    value={coordPhone}
                    onChange={(e) => setCoordPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="number"
                    min={20}
                    max={500}
                    value={students}
                    onChange={(e) => setStudents(Number(e.target.value) || 20)}
                    placeholder="Cohort Size"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={prefMonth}
                    onChange={(e) => setPrefMonth(e.target.value)}
                    placeholder="Preferred Month"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A5C]"
                >
                  Continue to WhatsApp
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-4">
                <h4 className="text-lg font-bold text-slate-900">Proposal Details Ready</h4>
                <p className="text-sm text-slate-600">
                  Click the button below to send your cohort details directly on WhatsApp.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={submittedWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0F2942] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#163A5C]"
                  >
                    Open WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="min-h-[44px] rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Back to Page
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
