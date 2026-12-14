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

type VoiceprintEdition = 'navy' | 'slate' | 'classic';
type StudioArtifactMode = 'voiceprint' | 'pass';

const EDITION_CYCLE: Record<VoiceprintEdition, VoiceprintEdition> = {
  navy: 'slate',
  slate: 'classic',
  classic: 'navy',
};

const EDITION_LABEL: Record<VoiceprintEdition, string> = {
  navy: 'Executive Navy',
  slate: 'Slate Graphite',
  classic: 'Classic Light',
};

const CIRCLE_TRACKS = [
  'Core Student Community',
  'Fluency & Weekend Sessions',
  'Connect Circle',
  'Mind Nutrients',
  'Start-Up Group',
  'InteractUp International',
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
  const isLight = edition === 'classic';
  const isSlate = edition === 'slate';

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
  if (isLight) {
    spokeGrad.addColorStop(0, '#1D4ED8');
    spokeGrad.addColorStop(0.5, '#0F2942');
    spokeGrad.addColorStop(1, '#334155');
  } else if (isSlate) {
    spokeGrad.addColorStop(0, '#93C5FD');
    spokeGrad.addColorStop(0.5, '#3B82F6');
    spokeGrad.addColorStop(1, '#1D4ED8');
  } else {
    spokeGrad.addColorStop(0, '#BFDBFE');
    spokeGrad.addColorStop(0.5, '#60A5FA');
    spokeGrad.addColorStop(1, '#2563EB');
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
  ctx.strokeStyle = isLight ? 'rgba(29, 78, 216, 0.5)' : 'rgba(147, 197, 253, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = surface;
  ctx.beginPath();
  ctx.arc(cx, cy, baseRadius - 42 * scale, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = hairline;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = isLight ? '#0F2942' : '#FFFFFF';
  ctx.font = `800 ${Math.round(52 * scale)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText(`${data.fluencyScore}%`, cx, cy + Math.round(8 * scale));
  ctx.fillStyle = muted;
  ctx.font = `600 ${Math.round(14 * scale)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillText('FLUENCY SCORE', cx, cy + Math.round(34 * scale));
  ctx.textAlign = 'left';
}

export const VoiceprintStudio: React.FC<VoiceprintStudioProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [edition, setEdition] = useState<VoiceprintEdition>('navy');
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

    const isLight = edition === 'classic';
    const isSlate = edition === 'slate';

    const bg = isLight ? '#F8FAFC' : isSlate ? '#0F172A' : '#0F2942';
    const surface = isLight ? '#FFFFFF' : isSlate ? '#1E293B' : '#163A5C';
    const ink = isLight ? '#0F172A' : '#F8FAFC';
    const muted = isLight ? '#475569' : '#94A3B8';
    const accent = isLight ? '#1D4ED8' : '#60A5FA';
    const hairline = isLight ? 'rgba(15, 41, 66, 0.16)' : 'rgba(148, 163, 184, 0.25)';

    ctx.fillStyle = bg;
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
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTUP VOICEPRINT  ·  ON-DEVICE DIAGNOSTIC', 92, 108);

      ctx.fillStyle = muted;
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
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
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('SPEAKING PROMPT', 92, H - 180);

      ctx.fillStyle = ink;
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      const topicText =
        data.topic.length > 74 ? `${data.topic.slice(0, 71)}...` : data.topic;
      ctx.fillText(`"${topicText}"`, 92, H - 140);

      const metrics = [
        { label: 'PACE', val: `${data.wpm} WPM` },
        { label: 'WORDS', val: `${data.wordCount}` },
        { label: 'FILLERS', val: `${data.fillerCount}` },
        { label: 'PROGRAM', val: 'SILENCE TO STAGE' },
      ];
      metrics.forEach((m, idx) => {
        const mx = 92 + idx * 355;
        ctx.fillStyle = muted;
        ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.label, mx, H - 96);
        ctx.fillStyle = ink;
        ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.val, mx, H - 68);
      });
    } else {
      ctx.fillStyle = accent;
      ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTUP SPEAKER PASS  ·  FROM SILENCE TO STAGE', 92, 108);

      ctx.fillStyle = muted;
      ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`PASS #IU-${data.fluencyScore}${data.wpm}  ·  ${dateStr}`, W - 92, 108);
      ctx.textAlign = 'left';

      ctx.beginPath();
      ctx.moveTo(645, 148);
      ctx.lineTo(645, H - 108);
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1.5;
      ctx.stroke();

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

      const rx = 710;
      ctx.fillStyle = accent;
      ctx.font = '700 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('ON-DEVICE PRACTICE CREDENTIAL', rx, 225);

      const cleanName = speakerName.trim() || 'InteractUp Member';
      ctx.fillStyle = ink;
      ctx.font = '800 64px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(cleanName.length > 22 ? `${cleanName.slice(0, 20)}...` : cleanName, rx, 315);

      ctx.fillStyle = accent;
      ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(circleTrack.toUpperCase(), rx, 375);

      ctx.fillStyle = surface;
      ctx.fillRect(rx, 430, W - rx - 100, 170);
      ctx.strokeStyle = hairline;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(rx, 430, W - rx - 100, 170);

      ctx.fillStyle = muted;
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('PRACTICE PROMPT', rx + 32, 475);

      ctx.fillStyle = ink;
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      const topicClip = data.topic.length > 52 ? `${data.topic.slice(0, 49)}...` : data.topic;
      ctx.fillText(`"${topicClip}"`, rx + 32, 525);

      ctx.fillStyle = muted;
      ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('6,000+ Members  ·  45+ Campuses  ·  InteractUp Community', rx + 32, 574);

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
        ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(m.val, mx, 735);
      });

      ctx.fillStyle = muted;
      ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('INTERACTUP  ·  GENERATED LOCALLY FOR PUBLIC SPEAKING PRACTICE', rx, H - 110);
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
    const who = speakerName.trim() || 'InteractUp Member';
    const summary =
      mode === 'pass'
        ? `${who} completed an InteractUp Speaker Pass (${circleTrack}): ${data.fluencyScore}% Fluency · ${data.wpm} WPM on "${data.topic}".`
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
              title: mode === 'pass' ? 'InteractUp Speaker Pass' : 'InteractUp Voiceprint',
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
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Generated Locally on Your Device
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
            {mode === 'pass' ? 'Your InteractUp Speaker Pass' : 'Your Session Voiceprint'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setMode('voiceprint')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                mode === 'voiceprint'
                  ? 'bg-[#0F2942] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <AudioWaveform className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voiceprint</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('pass')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                mode === 'pass'
                  ? 'bg-[#0F2942] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Speaker Pass</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setEdition((e) => EDITION_CYCLE[e])}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
          >
            <Palette className="h-4 w-4 text-blue-700" aria-hidden="true" />
            <span>{EDITION_LABEL[edition]}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
          >
            {sharedCopied ? (
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{sharedCopied ? 'Summary Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      {mode === 'pass' && (
        <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="speaker-pass-name"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600"
            >
              Name on Pass
            </label>
            <input
              id="speaker-pass-name"
              type="text"
              maxLength={36}
              value={speakerName}
              onChange={(e) => setSpeakerName(e.target.value)}
              placeholder="Enter your name"
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="speaker-pass-track"
              className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600"
            >
              Program Track
            </label>
            <select
              id="speaker-pass-track"
              value={circleTrack}
              onChange={(e) => setCircleTrack(e.target.value)}
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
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

      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
        <canvas
          ref={canvasRef}
          aria-label={`Generated ${mode === 'pass' ? 'InteractUp Speaker Pass' : 'Voiceprint visual'} for topic ${data.topic}`}
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
};
