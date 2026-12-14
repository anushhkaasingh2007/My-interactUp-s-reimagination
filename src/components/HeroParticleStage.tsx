import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Mic } from 'lucide-react';
import { HERO_CONTENT, SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';

interface HeroParticleStageProps {
  onVoiceEnergyChange?: (energy: number) => void;
  onSelectSection: (id: WorkspaceSectionId, hash?: string) => void;
}

export const HeroParticleStage: React.FC<HeroParticleStageProps> = ({
  onSelectSection,
}) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_CONTENT.heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_CONTENT.heroSlides[activeSlideIdx];

  const handleEntryClick = (id: string) => {
    if (id === 'student') {
      onSelectSection('initiatives');
    } else if (id === 'college' || id === 'companies') {
      onSelectSection('partners');
    } else {
      const el = document.getElementById('live-projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else onSelectSection('partners');
    }
  };

  return (
    <section
      id="hero-stage"
      className="border-b border-slate-200 bg-white pt-10 pb-16 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Clean Eyebrow */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {HERO_CONTENT.eyebrow}
          </p>
          <span className="text-xs font-medium text-slate-600">
            From Silence to Stage · Public Speaking, Live Projects &amp; Global Diplomacy
          </span>
        </div>

        {/* Main Hero 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <h1 className="max-w-2xl text-3xl font-extrabold leading-[1.12] tracking-tight text-slate-900 text-balance sm:text-5xl">
              You Don&apos;t Have to Be Great to Start, But You Have to Start to Be Great.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>

            {/* Disciplined Corporate Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectSection('matchmaker')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2942] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163A5C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectSection('partners')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span>Partner with Us</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectSection('booth')}
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-700"
              >
                <Mic className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Speaker Booth</span>
              </button>

              <a
                href={SITE_LINKS.whatsappOfficial}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
              >
                <span>Official WhatsApp</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Real InteractUp Campus & Event Photo Showcase */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[340px] flex-col justify-end overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 text-white shadow-xs">
              {HERO_CONTENT.heroSlides.map((slide, idx) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={slide.question}
                  loading="eager"
                  decoding={idx === 0 ? 'sync' : 'async'}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  referrerPolicy="no-referrer"
                  aria-hidden={idx !== activeSlideIdx}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    idx === activeSlideIdx ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />

              <div className="relative z-10 p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    {HERO_CONTENT.memberIndicator}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {HERO_CONTENT.heroSlides.map((s, idx) => (
                      <button
                        key={s.question}
                        type="button"
                        onClick={() => setActiveSlideIdx(idx)}
                        aria-label={`Show photo ${idx + 1}: ${s.question}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeSlideIdx ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {currentSlide.question}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {currentSlide.sub}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Audience Pathway Strip */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-200">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {HERO_CONTENT.entryPaths.map((path, idx) => (
              <button
                key={path.id}
                type="button"
                onClick={() => handleEntryClick(path.id)}
                className="group flex flex-col justify-between bg-slate-50 p-6 text-left transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono-tabular font-bold text-blue-700">
                      0{idx + 1}
                    </span>
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-slate-500">
                      {path.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-bold text-slate-900">
                    {path.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {path.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                  <span>Explore pathway</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
