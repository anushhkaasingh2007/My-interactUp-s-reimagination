import React, { useEffect, useRef, useState } from 'react';
import { Download, Share2, Check, Palette, BadgeCheck, AudioWaveform } from 'lucide-react';

export interface VoiceprintPayload {
  topic: string;
  fluencyScore: number;
  wpm: number;
  fillerCount: number;
  wordCount: number;
  durationSec: number;
  amplitudeTimeline: number[];
  frequencyProfile: number[];
}

interface VoiceprintStudioProps {
  data: VoiceprintPayload;
}

type VoiceprintEdition = 'obsidian' | 'bronze' | 'ivory';
type StudioArtifactMode = 'voiceprint' | 'pass';

const EDITION_CYCLE: Record<VoiceprintEdition, VoiceprintEdition> = {
  obsidian: 'bronze',
  bronze: 'ivory',
  ivory: 'obsidian',
};

const EDITION_LABEL: Record<VoiceprintEdition, string> = {
  obsidian: 'Obsidian Gold Edition',
  bronze: 'Royal Bronze Edition',
  ivory: 'Warm Ivory Edition',
};

const CIRCLE_TRACKS = [
  'Speaking & Debate Circle',
  'Connect Circle (Wellness)',
  'Live Projects Cohort',
  'Startup Launchpad',
  'Campus Chapter Leader',
];

function drawRadialVoiceprint(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseRadius: number,
  scale: number,
  data: VoiceprintPayload,
  edition: VoiceprintEdition,
  surface: string,
  muted: string,
  hairline: string
) {
  const isDark = edition !== 'ivory';
  const isBronze = edition === 'bronze';

  const timeline =
    data.amplitudeTimeline.length > 0
      ? data.amplitudeTimeline
      : Array.from({ length: 96 }, (_, i) => 0.35 + Math.sin(i * 0.28) * 0.25);
  const freq =
    data.frequencyProfile.length > 0
      ? data.frequencyProfile
      : Array.from({ length: 64 }, (_, i) => 0.4 + Math.cos(i * 0.2) * 0.3);

  [baseRadius - 35 * scale, baseRadius, baseRadius + 95 * scale, baseRadius + 165 * scale].forEach(
    (r, idx) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = hairline;
      ctx.lineWidth = idx === 1 ? 1.5 : 1;
      ctx.stroke();
    }
  );

  const spokes = 144;
  const spokeGrad = ctx.createLinearGradient(
    cx - 280 * scale,
    cy - 280 * scale,
    cx + 280 * scale,
    cy + 280 * scale
  );
  if (isBronze) {
    spokeGrad.addColorStop(0, '#FED7AA');
    spokeGrad.addColorStop(0.5, '#F59E0B');
    spokeGrad.addColorStop(1, '#C2410C');
  } else if (isDark) {
    spokeGrad.addColorStop(0, '#FFF3C4');
    spokeGrad.addColorStop(0.5, '#F5D061');
    spokeGrad.addColorStop(1, '#D4AF37');
  } else {
    spokeGrad.addColorStop(0, '#D97706');
    spokeGrad.addColorStop(0.5, '#B45309');
    spokeGrad.addColorStop(1, '#78350F');
  }

  for (let i = 0; i < spokes; i++) {
    const angle = (i / spokes) * Math.PI * 2 - Math.PI / 2;
    const ampIdx = Math.floor((i / spokes) * timeline.length);
    const freqIdx = i % freq.length;
    const amp = Math.max(0.08, Math.min(1, timeline[ampIdx] * 0.7 + freq[freqIdx] * 0.35));

    const rInner = baseRadius - 18 * scale * amp;
    const rOuter = baseRadius + (30 + amp * 135) * scale;

    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * rInner, cy + Math.sin(angle) * rInner);
    ctx.lineTo(cx + Math.cos(angle) * rOuter, cy + Math.sin(angle) * rOuter);
    ctx.strokeStyle = spokeGrad;
    ctx.lineWidth = Math.max(1.8, 2.6 * scale);
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.beginPath();
  for (let i = 0; i <= spokes; i++) {
    const idx = i % spokes;
    const angle = (idx / spokes) * Math.PI * 2 - Math.PI / 2;
    const ampIdx = Math.floor((idx / spokes) * timeline.length);
    const amp = timeline[ampIdx] ?? 0.35;
    const r = baseRadius + (55 + amp * 85) * scale;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.strokeStyle = isBronze
    ? 'rgba(253, 186, 116, 0.65)'
    : isDark
    ? 'rgba(253, 230, 138, 0.65)'
    : 'rgba(180, 83, 9, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = surface;
  ctx.beginPath();
  ctx.arc(cx, cy, baseRadius - 42 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = isBronze ? '#FED7AA' : isDark ? '#FFF3C4' : '#0F172A';
  ctx.font = `800 ${Math.round(54 * scale)}px "Syne", sans-serif`;
  ctx.fillText(`${data.fluencyScore}%`, cx, cy + Math.round(8 * scale));
  ctx.fillStyle = muted;
  ctx.font = `600 ${Math.round(15 * scale)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('FLUENCY SCORE', cx, cy + Math.round(36 * scale));
  ctx.textAlign = 'left';
}

export const VoiceprintStudio: React.FC<VoiceprintStudioProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [edition, setEdition] = useState<VoiceprintEdition>('obsidian');
  const [mode, setMode] = useState<StudioArtifactMode>('voiceprint');
  const [speakerName, setSpeakerName] = useState('');
  const [circleTrack, setCircleTrack] = useState(CIRCLE_TRACKS[0]);
  const [sharedCopied, setSharedCopied] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1600;
    const H = 1000;
    canvas.width = W;
    canvas.height = H;

    const isDark = edition !== 'ivory';
    const isBronze = edition === 'bronze';

    const bg = isBronze ? '#0D0806' : isDark ? '#050507' : '#FAF8F4';
    const surface = isBronze ? '#170E0A' : isDark ? '#0B0C10' : '#FFFFFF';
    const ink = isDark ? '#FAFAF9' : '#0F172A';
    const muted = isDark ? '#A8A29E' : '#475569';
    const accent = isBronze ? '#FDBA74' : isDark ? '#F5D061' : '#92400E';
    const hairline = isBronze
      ? 'rgba(234, 150, 92, 0.30)'
      : isDark
      ? 'rgba(212, 175, 55, 0.28)'
      : 'rgba(180, 83, 9, 0.22)';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const glowX = mode === 'pass' ? W * 0.28 : W * 0.5;
    const glowY = mode === 'pass' ? H * 0.5 : H * 0.44;
    const glow = ctx.createRadialGradient(glowX, glowY, 40, glowX, glowY, 480);
    glow.addColorStop(
      0,
      isBronze
        ? 'rgba(234, 150, 92, 0.18)'
        : isDark
        ? 'rgba(245, 208, 97, 0.16)'
        : 'rgba(212, 175, 55, 0.14)'
    );
    glow.addColorStop(0.55, isDark ? 'rgba(212, 175, 55, 0.07)' : 'rgba(180, 83, 9, 0.05)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = hairline;
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, W - 96, H - 96);

    const dateStr = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (mode === 'voiceprint') {
      ctx.fillStyle = accent;
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTUP VOICEPRINT  ·  PROCESSED ON-DEVICE', 92, 108);

      ctx.fillStyle = muted;
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`${dateStr}  ·  ${data.durationSec}s SESSION`, W - 92, 108);
      ctx.textAlign = 'left';

      drawRadialVoiceprint(
        ctx,
        W * 0.5,
        H * 0.45,
        155,
        1,
        data,
        edition,
        surface,
        muted,
        hairline
      );

      ctx.fillStyle = muted;
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('IMPROMPTU TOPIC', 92, H - 180);

      ctx.fillStyle = ink;
      ctx.font = 'italic 400 32px "Instrument Serif", Georgia, serif';
      const topicText =
        data.topic.length > 74 ? `${data.topic.slice(0, 71)}...` : data.topic;
      ctx.fillText(`"${topicText}"`, 92, H - 140);

      const metrics = [
        { label: 'PACE', val: `${data.wpm} WPM` },
        { label: 'WORDS', val: `${data.wordCount}` },
        { label: 'FILLERS', val: `${data.fillerCount}` },
        { label: 'STAGE', val: 'SILENCE TO STAGE' },
      ];
      metrics.forEach((m, idx) => {
        const mx = 92 + idx * 355;
        ctx.fillStyle = muted;
        ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.label, mx, H - 96);
        ctx.fillStyle = ink;
        ctx.font = '600 20px "JetBrains Mono", monospace';
        ctx.fillText(m.val, mx, H - 68);
      });
    } else {
      // InteractUp Official Speaker Pass Mode
      ctx.fillStyle = accent;
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTUP OFFICIAL SPEAKER PASS  ·  FROM SILENCE TO STAGE', 92, 108);

      ctx.fillStyle = muted;
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(`PASS #IU-${data.fluencyScore}${data.wpm}  ·  ${dateStr}`, W - 92, 108);
      ctx.textAlign = 'left';

      // Vertical architectural divider separating radial voiceprint seal from identity card
      ctx.beginPath();
      ctx.moveTo(645, 148);
      ctx.lineTo(645, H - 108);
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Left Miniature Voiceprint Seal
      drawRadialVoiceprint(
        ctx,
        350,
        515,
        122,
        0.78,
        data,
        edition,
        surface,
        muted,
        hairline
      );

      // Right Collector Pass Identity
      const rx = 710;
      ctx.fillStyle = accent;
      ctx.font = '600 15px "JetBrains Mono", monospace';
      ctx.fillText('VERIFIED COMMUNITY SPEAKER CREDENTIAL', rx, 225);

      const cleanName = speakerName.trim() || 'InteractUp Builder';
      ctx.fillStyle = ink;
      ctx.font = 'italic 400 84px "Instrument Serif", Georgia, serif';
      ctx.fillText(cleanName.length > 26 ? `${cleanName.slice(0, 24)}…` : cleanName, rx, 325);

      ctx.fillStyle = accent;
      ctx.font = '700 26px "Syne", sans-serif';
      ctx.fillText(circleTrack.toUpperCase(), rx, 385);

      // Topic plaque
      ctx.fillStyle = surface;
      ctx.fillRect(rx, 435, W - rx - 100, 170);
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx, 435, W - rx - 100, 170);

      ctx.fillStyle = muted;
      ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('STAGE CHALLENGE TOPIC', rx + 32, 478);

      ctx.fillStyle = ink;
      ctx.font = 'italic 400 30px "Instrument Serif", Georgia, serif';
      const topicClip = data.topic.length > 52 ? `${data.topic.slice(0, 49)}...` : data.topic;
      ctx.fillText(`"${topicClip}"`, rx + 32, 530);

      ctx.fillStyle = muted;
      ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('6,000+ Members  ·  45+ Campuses  ·  100% Free Global Ecosystem', rx + 32, 578);

      // Pass Metrics Strip
      const passMetrics = [
        { label: 'PACE', val: `${data.wpm} WPM` },
        { label: 'FLUENCY', val: `${data.fluencyScore}%` },
        { label: 'WORDS', val: `${data.wordCount}` },
        { label: 'FILLERS', val: `${data.fillerCount}` },
      ];
      passMetrics.forEach((m, idx) => {
        const mx = rx + idx * 195;
        ctx.fillStyle = muted;
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.label, mx, 695);
        ctx.fillStyle = idx === 1 ? accent : ink;
        ctx.font = '700 28px "JetBrains Mono", monospace';
        ctx.fillText(m.val, mx, 735);
      });

      // Official Seal Line
      ctx.fillStyle = muted;
      ctx.font = '500 15px "JetBrains Mono", monospace';
      ctx.fillText('INTERACTUP GLOBAL · ISSUED ON-DEVICE FOR PUBLIC SPEAKING EXCELLENCE', rx, H - 110);
    }
  }, [data, edition, mode, speakerName, circleTrack]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `interactup-${mode === 'pass' ? 'speaker-pass' : 'voiceprint'}-${Date.now()}.png`;
    a.click();
  };

  const handleShare = async () => {
    const who = speakerName.trim() || 'InteractUp Builder';
    const summary =
      mode === 'pass'
        ? `${who} earned an InteractUp Speaker Pass (${circleTrack}): ${data.fluencyScore}% Fluency · ${data.wpm} WPM on "${data.topic}".`
        : `My InteractUp 30-Second Speaker Booth Voiceprint: ${data.fluencyScore}% Fluency · ${data.wpm} WPM · ${data.fillerCount} filler words on "${data.topic}".`;
    const canvas = canvasRef.current;

    if (navigator.share && canvas) {
      try {
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, 'image/png')
        );
        if (blob) {
          const filename =
            mode === 'pass' ? 'interactup-speaker-pass.png' : 'interactup-voiceprint.png';
          const file = new File([blob], filename, { type: 'image/png' });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: mode === 'pass' ? 'My InteractUp Speaker Pass' : 'My InteractUp Voiceprint',
              text: summary,
              files: [file],
            });
            return;
          }
        }
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(summary);
      setSharedCopied(true);
      setTimeout(() => setSharedCopied(false), 2500);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="mt-8 rounded-3xl border border-slate-900/10 bg-white p-5 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
        <div>
          <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
            Signature Feature · Processed 100% on your device
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
            {mode === 'pass' ? (
              <>
                Your InteractUp{' '}
                <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                  Speaker Pass
                </span>
              </>
            ) : (
              <>
                Your{' '}
                <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                  Voiceprint Artwork
                </span>
              </>
            )}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-slate-900/15 p-1 dark:border-[#D4AF37]/25">
            <button
              type="button"
              onClick={() => setMode('voiceprint')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                mode === 'voiceprint'
                  ? 'accent-gradient-bg font-bold text-[#050507]'
                  : 'text-slate-600 dark:text-stone-300'
              }`}
            >
              <AudioWaveform className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voiceprint</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('pass')}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                mode === 'pass'
                  ? 'accent-gradient-bg font-bold text-[#050507]'
                  : 'text-slate-600 dark:text-stone-300'
              }`}
            >
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Speaker Pass</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setEdition((e) => EDITION_CYCLE[e])}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10"
          >
            <Palette className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>{EDITION_LABEL[edition]}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10"
          >
            {sharedCopied ? (
              <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{sharedCopied ? 'Summary Copied!' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Customizer Bar for Speaker Pass Mode */}
      {mode === 'pass' && (
        <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/20 dark:bg-[#12141C] sm:grid-cols-2">
          <div>
            <label
              htmlFor="speaker-pass-name"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-stone-400"
            >
              Your Name on Pass
            </label>
            <input
              id="speaker-pass-name"
              type="text"
              maxLength={36}
              value={speakerName}
              onChange={(e) => setSpeakerName(e.target.value)}
              placeholder="Enter your name (e.g. Aarav Verma)"
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-900/15 bg-white px-3 text-xs text-slate-900 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/20 dark:bg-[#050507] dark:text-white"
            />
          </div>
          <div>
            <label
              htmlFor="speaker-pass-track"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-stone-400"
            >
              Your Chosen Circle
            </label>
            <select
              id="speaker-pass-track"
              value={circleTrack}
              onChange={(e) => setCircleTrack(e.target.value)}
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-900/15 bg-white px-3 text-xs text-slate-900 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/20 dark:bg-[#050507] dark:text-white"
            >
              {CIRCLE_TRACKS.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="mt-5 overflow-hidden rounded-2xl border border-slate-900/10 dark:border-[#D4AF37]/20">
        <canvas
          ref={canvasRef}
          aria-label={`Generated ${mode === 'pass' ? 'InteractUp Speaker Pass' : 'Voiceprint artwork'} for topic ${data.topic}`}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
};
