import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, RotateCcw, Sparkles, ArrowRight, Award, Loader2 } from 'lucide-react';
import { SPEAKER_BOOTH_TOPICS, SITE_LINKS } from '../content/siteContent';
import { VoiceprintPayload, VoiceprintStudio } from './VoiceprintStudio';
import { playStageChime } from '../utils/stageAudio';

interface CoachReview {
  clarityScore: number;
  hookRating: string;
  stagePresence: string;
  strengths: string[];
  actionableTips: string[];
  nextChallengeTopic: string;
}

interface SpeakerBoothProps {
  compactPreview?: boolean;
  onOpenFullBooth?: () => void;
}

const FILLER_WORDS = ['um', 'uh', 'like', 'basically', 'actually', 'literally', 'so', 'hmm', 'right'];

function evaluateTranscript(text: string, durationSec: number) {
  const clean = text.trim();
  const words = clean ? clean.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const effectiveSec = Math.max(5, durationSec);
  const wpm = Math.round((wordCount / effectiveSec) * 60);

  let fillerCount = 0;
  words.forEach((w) => {
    const lw = w.toLowerCase().replace(/[^a-z]/g, '');
    if (FILLER_WORDS.includes(lw)) {
      fillerCount++;
    }
  });

  const paceScore =
    wordCount === 0
      ? 45
      : wpm >= 105 && wpm <= 160
      ? 92
      : wpm > 160
      ? Math.max(68, 92 - Math.round((wpm - 160) * 0.4))
      : Math.max(62, 92 - Math.round((105 - wpm) * 0.5));
  const fillerPenalty = Math.min(24, fillerCount * 4);
  const fluencyScore = Math.max(48, Math.min(98, paceScore - fillerPenalty));

  const topicRelevance = wordCount >= 18 ? 'High' : wordCount >= 8 ? 'Moderate' : 'Warmup';

  let feedback =
    'Solid impromptu attempt! Focus on pacing around 125–145 WPM and replacing filler words with confident 1-second pauses.';
  if (wordCount === 0) {
    feedback =
      'Voice signal captured! For full word-per-minute and filler-word diagnostics, enable microphone speech recognition or enter your spoken notes below.';
  } else if (wpm >= 115 && wpm <= 155 && fillerCount <= 1) {
    feedback = `Commanding delivery (${wpm} WPM) with ${fillerCount} filler word(s). Your articulation is crisp and stage-ready.`;
  } else if (wpm > 160) {
    feedback = `High-energy delivery (${wpm} WPM). Slow down slightly toward ~135 WPM so key arguments land with weight.`;
  }

  return {
    wordCount,
    wpm: wordCount > 0 ? wpm : 124,
    fillerCount,
    fluencyScore,
    topicRelevance,
    feedback,
  };
}

const STRUCTURE_CUES = [
  { range: '0–5s', title: 'Hook', hint: 'Open with a bold claim or short story' },
  { range: '5–18s', title: 'Core Point', hint: 'State your clear central argument' },
  { range: '18–25s', title: 'Evidence', hint: 'Anchor it with one real-world example' },
  { range: '25–30s', title: 'Stage Close', hint: 'Land one memorable takeaway line' },
];

export const SpeakerBooth: React.FC<SpeakerBoothProps> = ({
  compactPreview = false,
  onOpenFullBooth,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [topic, setTopic] = useState<string>(
    'Click "Start 30s Challenge" to generate challenge topic...'
  );
  const [statusLabel, setStatusLabel] = useState('Microphone Ready');
  const [transcript, setTranscript] = useState('');
  const [manualText, setManualText] = useState('');
  const [micFallbackMode, setMicFallbackMode] = useState(false);
  const [voiceprint, setVoiceprint] = useState<VoiceprintPayload | null>(null);
  const [diagnostic, setDiagnostic] = useState<{
    fluencyScore: number;
    topicRelevance: string;
    wpm: number;
    fillerCount: number;
    wordCount: number;
    durationSec: number;
    feedback: string;
  } | null>(null);
  const [coachNotes, setCoachNotes] = useState('');
  const [coachLoading, setCoachLoading] = useState(false);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [coachReview, setCoachReview] = useState<CoachReview | null>(null);

  const waveCanvasRef = useRef<HTMLCanvasElement>(null);
  const timerRef = useRef<number | null>(null);
  const audioCleanupRef = useRef<(() => void) | null>(null);
  const amplitudeHistoryRef = useRef<number[]>([]);
  const latestFreqRef = useRef<number[]>([]);
  const transcriptRef = useRef('');
  const startTimeRef = useRef(0);
  const topicRef = useRef(topic);
  const manualPulseRef = useRef(0);

  useEffect(() => {
    transcriptRef.current = transcript;
  }, [transcript]);

  useEffect(() => {
    topicRef.current = topic;
  }, [topic]);

  // Dual mirrored acoustic waveform visualizer
  useEffect(() => {
    const canvas = waveCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let phase = 0;
    const draw = () => {
      const w = (canvas.width = canvas.clientWidth || 720);
      const h = (canvas.height = canvas.clientHeight || 120);
      ctx.clearRect(0, 0, w, h);

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#FFF3C4');
      grad.addColorStop(0.5, '#F5D061');
      grad.addColorStop(1, '#D4AF37');

      const latestAmp =
        amplitudeHistoryRef.current[amplitudeHistoryRef.current.length - 1] ?? 0.15;
      const activeAmp = isRecording
        ? Math.max(0.18, latestAmp, manualPulseRef.current)
        : 0.13;

      // Primary gold wave
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 +
          Math.sin(x * 0.025 + phase) * (activeAmp * 40) +
          Math.cos(x * 0.055 - phase * 1.3) * (activeAmp * 15);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Secondary mirrored harmonic shadow
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 -
          Math.sin(x * 0.022 - phase * 0.9) * (activeAmp * 26) -
          Math.cos(x * 0.048 + phase) * (activeAmp * 10);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isRecording ? 0.14 : 0.04;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [isRecording]);

  const finishChallenge = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    audioCleanupRef.current?.();
    audioCleanupRef.current = null;
    setIsRecording(false);
    setStatusLabel('Speech Completed');

    const elapsedSec = Math.max(
      5,
      Math.round((Date.now() - startTimeRef.current) / 1000) || 30
    );
    const combinedTranscript = (transcriptRef.current || manualText).trim();
    const res = evaluateTranscript(combinedTranscript, elapsedSec);

    playStageChime('stageComplete');

    setDiagnostic({
      fluencyScore: res.fluencyScore,
      topicRelevance: res.topicRelevance,
      wpm: res.wpm,
      fillerCount: res.fillerCount,
      wordCount: res.wordCount,
      durationSec: elapsedSec,
      feedback: res.feedback,
    });
    setCoachNotes(combinedTranscript);
    setCoachReview(null);
    setCoachError(null);

    setVoiceprint({
      topic: topicRef.current,
      fluencyScore: res.fluencyScore,
      wpm: res.wpm,
      fillerCount: res.fillerCount,
      wordCount: res.wordCount,
      durationSec: elapsedSec,
      amplitudeTimeline:
        amplitudeHistoryRef.current.length > 8
          ? [...amplitudeHistoryRef.current]
          : Array.from({ length: 96 }, (_, i) => 0.3 + Math.abs(Math.sin(i * 0.33)) * 0.55),
      frequencyProfile:
        latestFreqRef.current.length > 8
          ? [...latestFreqRef.current]
          : Array.from({ length: 64 }, (_, i) => 0.35 + Math.abs(Math.cos(i * 0.25)) * 0.5),
    });
  };

  const startChallenge = async (customTopic?: string) => {
    const chosenTopic =
      customTopic ||
      SPEAKER_BOOTH_TOPICS[Math.floor(Math.random() * SPEAKER_BOOTH_TOPICS.length)];
    playStageChime('stageStart');
    setTopic(chosenTopic);
    topicRef.current = chosenTopic;
    setDiagnostic(null);
    setCoachReview(null);
    setCoachError(null);
    setCoachNotes('');
    setVoiceprint(null);
    setTranscript('');
    transcriptRef.current = '';
    amplitudeHistoryRef.current = [];
    latestFreqRef.current = [];
    setSecondsLeft(30);
    setIsRecording(true);
    setMicFallbackMode(false);
    startTimeRef.current = Date.now();

    let stopRecognition: (() => void) | null = null;
    let stopAudio: (() => void) | null = null;

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 128;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        let active = true;
        const sampleTimer = window.setInterval(() => {
          if (!active) return;
          analyser.getByteFrequencyData(data);
          let sum = 0;
          const profile: number[] = [];
          for (let i = 0; i < data.length; i++) {
            const norm = data[i] / 255;
            sum += norm;
            profile.push(norm);
          }
          const avg = Math.min(1, (sum / data.length) * 2.8);
          amplitudeHistoryRef.current.push(Math.max(0.1, avg));
          latestFreqRef.current = profile;
        }, 120);

        setStatusLabel('Recording Live Audio...');
        stopAudio = () => {
          active = false;
          clearInterval(sampleTimer);
          stream.getTracks().forEach((t) => t.stop());
          ctx.close().catch(() => {});
        };
      } catch {
        setMicFallbackMode(true);
        setStatusLabel('Mic Unavailable — Hold Wave or Type Practice Active');
      }
    } else {
      setMicFallbackMode(true);
      setStatusLabel('Mic Unavailable — Hold Wave or Type Practice Active');
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown })
        .webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec() as {
          continuous: boolean;
          interimResults: boolean;
          lang: string;
          onresult: ((ev: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
          onerror: (() => void) | null;
          start: () => void;
          stop: () => void;
        };
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';
        rec.onresult = (event) => {
          let full = '';
          for (let i = 0; i < event.results.length; i++) {
            full += event.results[i][0].transcript + ' ';
          }
          setTranscript(full.trim());
        };
        rec.onerror = () => {};
        rec.start();
        stopRecognition = () => {
          try {
            rec.stop();
          } catch {
            // ignore
          }
        };
      } catch {
        // ignore
      }
    }

    const pulseFallbackTimer = window.setInterval(() => {
      if (stopAudio === null) {
        const val = manualPulseRef.current > 0 ? manualPulseRef.current : 0.22 + Math.random() * 0.25;
        amplitudeHistoryRef.current.push(val);
      }
    }, 150);

    audioCleanupRef.current = () => {
      clearInterval(pulseFallbackTimer);
      stopAudio?.();
      stopRecognition?.();
    };

    let remaining = 30;
    timerRef.current = window.setInterval(() => {
      remaining -= 1;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        finishChallenge();
      }
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      audioCleanupRef.current?.();
    };
  }, []);

  const resetAll = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    audioCleanupRef.current?.();
    setIsRecording(false);
    setSecondsLeft(30);
    setStatusLabel('Microphone Ready');
    setTopic('Click "Start 30s Challenge" to generate challenge topic...');
    setTranscript('');
    setDiagnostic(null);
    setCoachReview(null);
    setCoachError(null);
    setCoachNotes('');
    setVoiceprint(null);
  };

  const generateSampleVoiceprint = () => {
    playStageChime('stageComplete');
    const sampleTopic = SPEAKER_BOOTH_TOPICS[4];
    const sampleSpeech =
      'Four weeks ago, I could barely introduce myself in front of ten peers. Once I shifted focus from sounding perfect to speaking one honest point clearly, every room felt welcoming. For students overcoming stage fear, start with 30 seconds a day and watch your confidence compound.';
    setTopic(sampleTopic);
    topicRef.current = sampleTopic;
    setCoachNotes(sampleSpeech);
    setCoachReview(null);
    setCoachError(null);
    setDiagnostic({
      fluencyScore: 91,
      topicRelevance: 'High',
      wpm: 134,
      fillerCount: 1,
      wordCount: 67,
      durationSec: 30,
      feedback:
        'Sample Diagnostic: Commanding delivery (134 WPM) with 1 filler word. Start a 30s session to capture your own live voiceprint.',
    });
    setVoiceprint({
      topic: sampleTopic,
      fluencyScore: 91,
      wpm: 134,
      fillerCount: 1,
      wordCount: 67,
      durationSec: 30,
      amplitudeTimeline: Array.from(
        { length: 96 },
        (_, i) => 0.28 + Math.abs(Math.sin(i * 0.26) * Math.cos(i * 0.11)) * 0.68
      ),
      frequencyProfile: Array.from(
        { length: 64 },
        (_, i) => 0.24 + Math.abs(Math.sin(i * 0.18)) * 0.7
      ),
    });
  };

  const requestAiCoachReview = async () => {
    if (!diagnostic || coachLoading) return;
    setCoachLoading(true);
    setCoachError(null);
    try {
      const res = await fetch('/api/speech-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          transcript: coachNotes.trim(),
          wpm: diagnostic.wpm,
          fillerCount: diagnostic.fillerCount,
          wordCount: diagnostic.wordCount || coachNotes.trim().split(/\s+/).filter(Boolean).length,
          durationSec: diagnostic.durationSec,
        }),
      });
      const data = (await res.json()) as CoachReview & { error?: string };
      if (!res.ok || data.error) {
        setCoachError(data.error || 'Could not generate AI Stage Coach review right now.');
        return;
      }
      playStageChime('promote');
      setCoachReview(data);
    } catch {
      setCoachError('Network error contacting the AI Stage Coach service.');
    } finally {
      setCoachLoading(false);
    }
  };

  const elapsed = 30 - secondsLeft;
  const activeCueIdx = isRecording
    ? elapsed < 5
      ? 0
      : elapsed < 18
      ? 1
      : elapsed < 25
      ? 2
      : 3
    : -1;

  return (
    <section
      id="booth-preview"
      className="border-b border-slate-900/10 bg-[#FAF8F4] py-12 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              STAGE ANXIETY ANNIHILATOR
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-4xl">
              THE 30-SECOND SPEAKER BOOTH
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-stone-300">
              Ditch the speech jitters. Click &quot;Start Challenge&quot;, get a spontaneous Gen-Z topic, speak for 30 seconds, and get an instant confidence diagnostic scorecard.
            </p>
          </div>

          {compactPreview && onOpenFullBooth && (
            <button
              type="button"
              onClick={onOpenFullBooth}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/10"
            >
              <span>Open Dedicated /booth Studio</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Booth Console */}
          <div className="rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
              <div className="text-xs font-medium text-slate-600 dark:text-stone-300">
                {statusLabel}
              </div>
              <div className="font-mono-tabular text-2xl font-bold text-amber-800 dark:text-[#F5D061]">
                {secondsLeft}s
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-medium text-slate-500 dark:text-stone-400">
                Your Impromptu Topic:
              </div>
              <p className="mt-1.5 font-editorial text-2xl italic tracking-normal text-slate-950 dark:text-[#FFF3C4] sm:text-3xl">
                {topic}
              </p>
            </div>

            {/* Real-time 30s Speech Structure Cues */}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STRUCTURE_CUES.map((cue, idx) => {
                const isActive = idx === activeCueIdx;
                return (
                  <div
                    key={cue.range}
                    className={`rounded-xl border px-3 py-2 transition-colors ${
                      isActive
                        ? 'border-amber-600 bg-amber-500/15 dark:border-[#F5D061] dark:bg-[#D4AF37]/20'
                        : 'border-slate-900/10 bg-slate-50 dark:border-[#D4AF37]/15 dark:bg-[#12141C]'
                    }`}
                  >
                    <div className="font-mono-tabular text-[10px] font-semibold text-amber-800 dark:text-[#F5D061]">
                      {cue.range} · {cue.title}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-stone-300">
                      {cue.hint}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Acoustic Waveform Canvas */}
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-900/10 bg-[#050507] p-3 dark:border-[#D4AF37]/25">
              <canvas
                ref={waveCanvasRef}
                aria-label="Live voice waveform visualization"
                className="block h-28 w-full"
              />
            </div>

            {(isRecording || transcript || micFallbackMode) && (
              <div className="mt-4 rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                <div className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                  LIVE SPEECH TRANSCRIPTION
                </div>
                <p className="mt-1 text-sm text-slate-700 dark:text-stone-200">
                  {transcript || 'Listening for your speech... Start talking on your topic!'}
                </p>

                {micFallbackMode && (
                  <div className="mt-3 space-y-2 border-t border-slate-900/10 pt-3 dark:border-[#D4AF37]/15">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onPointerDown={() => {
                          manualPulseRef.current = 0.85;
                        }}
                        onPointerUp={() => {
                          manualPulseRef.current = 0;
                        }}
                        onPointerLeave={() => {
                          manualPulseRef.current = 0;
                        }}
                        className="min-h-[44px] rounded-lg border border-slate-900/15 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-[#D4AF37]/25 dark:text-stone-200"
                      >
                        Press &amp; Hold to Pulse Wave
                      </button>
                      <span className="text-xs text-slate-500 dark:text-stone-400">
                        Or type your response for WPM &amp; filler analysis:
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={manualText}
                      onChange={(e) => setManualText(e.target.value)}
                      placeholder="Type your impromptu points here if your device has no microphone..."
                      className="w-full rounded-xl border border-slate-900/15 bg-white p-2.5 text-sm text-slate-900 dark:border-[#D4AF37]/20 dark:bg-[#050507] dark:text-stone-100"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Action Controls */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!isRecording ? (
                <button
                  type="button"
                  onClick={() => startChallenge()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-[#050507] accent-gradient-bg"
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  <span>Start 30s Challenge</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishChallenge}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-bold text-[#050507] hover:bg-amber-500"
                >
                  <Square className="h-4 w-4" aria-hidden="true" />
                  <span>Finish &amp; Generate Voiceprint</span>
                </button>
              )}

              <button
                type="button"
                onClick={generateSampleVoiceprint}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/10"
              >
                <Sparkles className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Preview Sample Voiceprint</span>
              </button>

              {(diagnostic || isRecording) && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-900/15 px-4 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              )}
            </div>
          </div>

          {/* Diagnostic Scorecard */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/25 dark:bg-[#0B0C10] lg:col-span-5">
            <div>
              <p className="text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                {diagnostic ? 'SPEECH COMPLETED!' : 'ON-DEVICE DIAGNOSTICS'}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-slate-950 dark:text-white">
                YOUR UP-SKILLING DIAGNOSTIC
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <div className="text-xs text-slate-500 dark:text-stone-400">Fluency Score</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-[#FDE68A]">
                    {diagnostic ? `${diagnostic.fluencyScore}%` : '--'}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <div className="text-xs text-slate-500 dark:text-stone-400">Topic Relevance</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
                    {diagnostic ? diagnostic.topicRelevance : '--'}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <div className="text-xs text-slate-500 dark:text-stone-400">Pace (WPM)</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
                    {diagnostic ? diagnostic.wpm : '--'}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#12141C]">
                  <div className="text-xs text-slate-500 dark:text-stone-400">Filler Words</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-slate-950 dark:text-white">
                    {diagnostic ? diagnostic.fillerCount : '--'}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                {diagnostic
                  ? diagnostic.feedback
                  : 'Real-Time Waveform: Watch your vocal frequency paint live acoustic waves. Diagnostic Metrics: Track your filler words, speed, and confidence level—processed locally on your device.'}
              </p>

              {/* AI Stage Coach Notes & Trigger when session completes */}
              {diagnostic && (
                <div className="mt-5 rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/20 dark:bg-[#12141C]">
                  <label
                    htmlFor="ai-coach-notes"
                    className="flex items-center justify-between text-xs font-semibold text-amber-800 dark:text-[#F5D061]"
                  >
                    <span>AI Stage Coach · Speech Notes / Transcript</span>
                    <span className="font-mono-tabular text-[11px] font-normal text-slate-500 dark:text-stone-400">
                      Optional edit before review
                    </span>
                  </label>
                  <textarea
                    id="ai-coach-notes"
                    rows={2}
                    value={coachNotes}
                    onChange={(e) => setCoachNotes(e.target.value)}
                    placeholder="Spoken words appear here automatically — or jot 1–2 sentences of what you spoke to get an AI Stage Coach Scorecard..."
                    className="mt-2 w-full rounded-xl border border-slate-900/15 bg-white p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/20 dark:bg-[#050507] dark:text-stone-100"
                  />
                  <button
                    type="button"
                    onClick={requestAiCoachReview}
                    disabled={coachLoading}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg disabled:opacity-60"
                  >
                    {coachLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Adjudicating your 30s round...</span>
                      </>
                    ) : (
                      <>
                        <Award className="h-4 w-4" aria-hidden="true" />
                        <span>Get AI Stage Coach Review</span>
                      </>
                    )}
                  </button>
                  {coachError && (
                    <p
                      role="alert"
                      className="mt-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-700 dark:text-rose-300"
                    >
                      {coachError}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-900/10 pt-4 dark:border-[#D4AF37]/15">
              <a
                href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
                  diagnostic
                    ? `I just scored ${diagnostic.fluencyScore}% (${diagnostic.wpm} WPM) on the InteractUp 30-Second Speaker Booth!`
                    : 'Hi InteractUp! I just tried the 30-Second Speaker Booth.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-[#FDE68A] dark:hover:bg-[#D4AF37]/10"
              >
                Share on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Expanded AI Stage Coach Adjudication Scorecard */}
        {coachReview && (
          <div className="mt-8 rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/30 dark:bg-[#0B0C10] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/10 pb-5 dark:border-[#D4AF37]/15">
              <div>
                <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
                  AI STAGE COACH SCORECARD · 4-PHASE ADJUDICATION
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  Personalized{' '}
                  <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                    Stage Feedback
                  </span>
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] px-4 py-2.5 text-center dark:border-[#D4AF37]/25 dark:bg-[#12141C]">
                  <div className="text-[11px] text-slate-500 dark:text-stone-400">Clarity Score</div>
                  <div className="font-mono-tabular text-2xl font-extrabold text-amber-800 dark:text-[#FDE68A]">
                    {coachReview.clarityScore}/100
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-900/10 bg-[#FAF8F4] px-4 py-2.5 dark:border-[#D4AF37]/25 dark:bg-[#12141C]">
                  <div className="text-[11px] text-slate-500 dark:text-stone-400">Hook Rating</div>
                  <div className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    {coachReview.hookRating}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 font-editorial text-xl leading-snug text-slate-800 dark:text-stone-100">
              {coachReview.stagePresence}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-600/20 bg-emerald-500/5 p-5">
                <h4 className="font-display text-sm font-bold text-emerald-800 dark:text-emerald-400">
                  Stage Strengths
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-stone-200">
                  {coachReview.strengths.map((s) => (
                    <li key={s}>· {s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-amber-600/20 bg-amber-500/5 p-5">
                <h4 className="font-display text-sm font-bold text-amber-800 dark:text-[#F5D061]">
                  Next-Round Upgrades
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-stone-200">
                  {coachReview.actionableTips.map((tip) => (
                    <li key={tip}>· {tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-900/10 bg-[#FAF8F4] p-4 dark:border-[#D4AF37]/20 dark:bg-[#12141C]">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800 dark:text-[#F5D061]">
                  Coach&apos;s Recommended Next Challenge
                </div>
                <p className="mt-0.5 font-editorial text-lg italic text-slate-900 dark:text-white">
                  &quot;{coachReview.nextChallengeTopic}&quot;
                </p>
              </div>
              <button
                type="button"
                onClick={() => startChallenge(coachReview.nextChallengeTopic)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
              >
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Speak This Topic (30s)</span>
              </button>
            </div>
          </div>
        )}

        {/* Signature Voiceprint Artwork & Downloadable Speaker Pass */}
        {voiceprint && <VoiceprintStudio data={voiceprint} />}
      </div>
    </section>
  );
};
