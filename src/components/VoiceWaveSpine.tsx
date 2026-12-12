import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface VoiceWaveSpineProps {
  voiceEnergy: number;
}

const CHAPTERS = [
  { id: 'hero-stage', label: '01. Silence to Signal', hint: 'Voice Wave' },
  { id: 'live-projects', label: '02. Pan-India Cities', hint: '45+ City Hubs' },
  { id: 'initiatives', label: '03. 13 Ecosystems', hint: 'Constellation' },
  { id: 'booth-preview', label: '04. Speaker Booth', hint: '30s + AI Coach' },
  { id: 'streak', label: '05. Streak Ladder', hint: 'Certificates' },
  { id: 'campus-collab', label: '06. Campus Chapters', hint: 'Partnerships' },
  { id: 'faq', label: '07. Speaking Guide', hint: 'FAQ & Stage' },
];

export const VoiceWaveSpine: React.FC<VoiceWaveSpineProps> = ({ voiceEnergy }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const glowPathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const progressRef = useRef(0);
  const energyRef = useRef(voiceEnergy);

  useEffect(() => {
    energyRef.current = voiceEnergy;
  }, [voiceEnergy]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const nextIdx = Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length));
        setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
        if (dotRef.current) {
          dotRef.current.setAttribute(
            'cy',
            String(Math.max(12, Math.min(588, self.progress * 600)).toFixed(1))
          );
        }
      },
    });

    if (prefersReduced) {
      return () => trigger.kill();
    }

    let rafId = 0;
    let phase = 0;

    const renderWave = () => {
      phase += 0.045 + energyRef.current * 0.08;
      const e = 0.25 + energyRef.current * 1.45;
      const scrollMorph = progressRef.current;

      const pts: string[] = [];
      const steps = 36;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = t * 600;
        const baseOsc = Math.sin(t * Math.PI * (3 + scrollMorph * 4) + phase) * 14 * e;
        const harmonic = Math.cos(t * Math.PI * 9 - phase * 1.3) * 6 * e;
        const ladderStep = scrollMorph > 0.65 ? Math.floor(t * 6) * 2.5 - 7 : 0;
        const x = 32 + baseOsc + harmonic + ladderStep;
        pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      const d = pts.join(' ');
      if (pathRef.current) pathRef.current.setAttribute('d', d);
      if (glowPathRef.current) glowPathRef.current.setAttribute('d', d);

      rafId = requestAnimationFrame(renderWave);
    };

    rafId = requestAnimationFrame(renderWave);

    return () => {
      cancelAnimationFrame(rafId);
      trigger.kill();
    };
  }, []);

  const handleJumpChapter = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      aria-label="From Silence to Stage voice wave progress"
      className="pointer-events-none fixed right-3 top-24 z-30 hidden 2xl:flex flex-col items-end gap-2 select-none"
    >
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          onClick={() => handleJumpChapter(CHAPTERS[activeIdx]?.id || 'hero-stage')}
          className="pointer-events-auto rounded-lg border border-slate-900/10 bg-[#FAF8F4]/90 px-2.5 py-1.5 text-right backdrop-blur-sm transition-colors hover:border-[#D4AF37] dark:border-[#D4AF37]/25 dark:bg-[#0B0C10]/90"
        >
          <div className="font-mono-tabular text-[11px] font-semibold text-amber-800 dark:text-[#F5D061]">
            {CHAPTERS[activeIdx]?.label}
          </div>
          <div className="text-[11px] text-slate-600 dark:text-stone-400">
            {CHAPTERS[activeIdx]?.hint}
          </div>
        </button>

        <svg
          width="58"
          height="240"
          viewBox="0 0 64 600"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="voiceSpineGoldGrad" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F5D061" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
          <path
            ref={glowPathRef}
            d="M32,0 L32,600"
            stroke="url(#voiceSpineGoldGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.22"
          />
          <path
            ref={pathRef}
            d="M32,0 L32,600"
            stroke="url(#voiceSpineGoldGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle ref={dotRef} cx="32" cy="12" r="6" fill="#F5D061" />
        </svg>
      </div>
    </div>
  );
};
