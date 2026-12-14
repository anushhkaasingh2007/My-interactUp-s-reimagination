import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, RotateCcw, AudioWaveform, ArrowRight, Award, Loader2 } from 'lucide-react';
import { SPEAKER_BOOTH_TOPICS, SITE_LINKS } from '../content/siteContent';
import { VoiceprintPayload, VoiceprintStudio } from './VoiceprintStudio';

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
    'Steady impromptu attempt. Aim for a calm pace between 125–145 WPM and replace filler words with brief 1-second pauses.';
  if (wordCount === 0) {
    feedback =
      'Audio signal captured. For word-per-minute and filler-word metrics, enable browser speech recognition or enter your spoken summary below.';
  } else if (wpm >= 115 && wpm <= 155 && fillerCount <= 1) {
    feedback = `Clear delivery (${wpm} WPM) with ${fillerCount} filler word(s). Pacing and articulation are stage-ready.`;
  } else if (wpm > 160) {
    feedback = `Fast-paced delivery (${wpm} WPM). Slow down slightly toward ~135 WPM so key arguments carry weight.`;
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
  { range: '0–5s', title: 'Hook', hint: 'Open with a clear premise or short example' },
  { range: '5–18s', title: 'Core Point', hint: 'State your central argument cleanly' },
  { range: '18–25s', title: 'Evidence', hint: 'Anchor it with one concrete scenario' },
  { range: '25–30s', title: 'Stage Close', hint: 'Land one concise takeaway sentence' },
];

export const SpeakerBooth: React.FC<SpeakerBoothProps> = ({
  compactPreview = false,
  onOpenFullBooth,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [topic, setTopic] = useState<string>(
    'Select "Start 30s Challenge" to draw an impromptu prompt...'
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
      grad.addColorStop(0, '#93C5FD');
      grad.addColorStop(0.5, '#3B82F6');
      grad.addColorStop(1, '#60A5FA');

      const latestAmp =
        amplitudeHistoryRef.current[amplitudeHistoryRef.current.length - 1] ?? 0.14;
      const activeAmp = isRecording
        ? Math.max(0.18, latestAmp, manualPulseRef.current)
        : 0.12;

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 +
          Math.sin(x * 0.024 + phase) * (activeAmp * 36) +
          Math.cos(x * 0.052 - phase * 1.2) * (activeAmp * 14);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y =
          h / 2 -
          Math.sin(x * 0.022 - phase * 0.9) * (activeAmp * 24) -
          Math.cos(x * 0.048 + phase) * (activeAmp * 9);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += isRecording ? 0.12 : 0.03;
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

        setStatusLabel('Recording Audio...');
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
    setTopic('Select "Start 30s Challenge" to draw an impromptu prompt...');
    setTranscript('');
    setDiagnostic(null);
    setCoachReview(null);
    setCoachError(null);
    setCoachNotes('');
    setVoiceprint(null);
  };

  const generateSampleVoiceprint = () => {
    const sampleTopic = SPEAKER_BOOTH_TOPICS[4];
    const sampleSpeech =
      'Four weeks ago, I could barely introduce myself in front of ten peers. Once I shifted focus from sounding perfect to speaking one honest point clearly, every room felt welcoming. For students overcoming stage fear, start with 30 seconds a day and watch your confidence build.';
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
        'Sample Diagnostic: Steady delivery (134 WPM) with 1 filler word. Start a 30-second session to measure your own speaking pace.',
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
        setCoachError(data.error || 'Could not generate Stage Coach review right now.');
        return;
      }
      setCoachReview(data);
    } catch {
      setCoachError('Network error contacting the Stage Coach service.');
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
      className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-700">
              Impromptu Practice Studio
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              The 30-Second Speaker Booth
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Draw an impromptu speaking prompt, practice structured 30-second delivery, and track your pace and filler words directly on your device.
            </p>
          </div>

          {compactPreview && onOpenFullBooth && (
            <button
              type="button"
              onClick={onOpenFullBooth}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
            >
              <span>Open Full Speaker Booth</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Booth Console */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="text-xs font-semibold text-slate-600">{statusLabel}</div>
              <div className="font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                {secondsLeft}s
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Impromptu Topic Prompt
              </div>
              <p className="mt-1.5 text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                {topic}
              </p>
            </div>

            {/* Real-time 30s Speech Structure Cues */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {STRUCTURE_CUES.map((cue, idx) => {
                const isActive = idx === activeCueIdx;
                return (
                  <div
                    key={cue.range}
                    className={`rounded-xl border px-3 py-2.5 transition-colors ${
                      isActive
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 bg-slate-50'
                    }`}
                  >
                    <div className="font-mono-tabular text-[11px] font-bold text-blue-700">
                      {cue.range} · {cue.title}
                    </div>
                    <div className="mt-0.5 text-[11px] leading-snug text-slate-600">
                      {cue.hint}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Acoustic Waveform Canvas */}
            <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-[#0F2942] p-3">
              <canvas
                ref={waveCanvasRef}
                aria-label="Live voice waveform monitor"
                className="block h-28 w-full"
              />
            </div>

            {(isRecording || transcript || micFallbackMode) && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Live Speech Transcript
                </div>
                <p className="mt-1 text-sm text-slate-700">
                  {transcript || 'Listening for speech. Begin speaking on the prompt above.'}
                </p>

                {micFallbackMode && (
                  <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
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
                        className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                      >
                        Press &amp; Hold to Simulate Signal
                      </button>
                      <span className="text-xs text-slate-500">
                        Or enter your spoken summary for WPM &amp; filler check:
                      </span>
                    </div>
                    <textarea
                      rows={2}
                      value={manualText}
                      onChange={(e) => setManualText(e.target.value)}
                      placeholder="Type your response notes here..."
                      className="w-full rounded-xl border border-slate-300 bg-white p-2.5 text-sm text-slate-900"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#163A5C]"
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  <span>Start 30s Challenge</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finishChallenge}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  <Square className="h-4 w-4" aria-hidden="true" />
                  <span>Finish &amp; Generate Voiceprint</span>
                </button>
              )}

              <button
                type="button"
                onClick={generateSampleVoiceprint}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-700"
              >
                <AudioWaveform className="h-4 w-4 text-blue-700" aria-hidden="true" />
                <span>Preview Sample Diagnostic</span>
              </button>

              {(diagnostic || isRecording) && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Diagnostic Scorecard */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                {diagnostic ? 'Session Complete' : 'On-Device Diagnostics'}
              </p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                Speaking Diagnostic Scorecard
              </h3>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Fluency Score</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                    {diagnostic ? `${diagnostic.fluencyScore}%` : '--'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Topic Relevance</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-slate-900">
                    {diagnostic ? diagnostic.topicRelevance : '--'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Pace (WPM)</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-slate-900">
                    {diagnostic ? diagnostic.wpm : '--'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs text-slate-500">Filler Words</div>
                  <div className="mt-1 font-mono-tabular text-2xl font-extrabold text-slate-900">
                    {diagnostic ? diagnostic.fillerCount : '--'}
                  </div>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                {diagnostic
                  ? diagnostic.feedback
                  : 'Track your speaking speed, filler-word frequency, and vocal rhythm locally in your browser without sending audio recordings to external servers.'}
              </p>

              {diagnostic && (
                <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <label
                    htmlFor="ai-coach-notes"
                    className="flex items-center justify-between text-xs font-semibold text-slate-900"
                  >
                    <span>Stage Coach · Transcript Notes</span>
                    <span className="font-normal text-slate-500">Editable before review</span>
                  </label>
                  <textarea
                    id="ai-coach-notes"
                    rows={2}
                    value={coachNotes}
                    onChange={(e) => setCoachNotes(e.target.value)}
                    placeholder="Add 1–2 sentences summarizing what you spoke..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={requestAiCoachReview}
                    disabled={coachLoading}
                    className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C] disabled:opacity-60"
                  >
                    {coachLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Reviewing your 30s round...</span>
                      </>
                    ) : (
                      <>
                        <Award className="h-4 w-4" aria-hidden="true" />
                        <span>Request Stage Coach Feedback</span>
                      </>
                    )}
                  </button>
                  {coachError && (
                    <p
                      role="alert"
                      className="mt-2.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
                    >
                      {coachError}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-4">
              <a
                href={`${SITE_LINKS.whatsappDirect}?text=${encodeURIComponent(
                  diagnostic
                    ? `I scored ${diagnostic.fluencyScore}% (${diagnostic.wpm} WPM) on the InteractUp 30-Second Speaker Booth.`
                    : 'Hi InteractUp, I would like to join the next Fluency & Speaking session.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-blue-600 hover:text-blue-700"
              >
                Share Result on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* AI Stage Coach Scorecard */}
        {coachReview && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Stage Coach Scorecard · 4-Phase Assessment
                </p>
                <h3 className="mt-1 text-2xl font-extrabold text-slate-900">
                  Structured Speaking Feedback
                </h3>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
                  <div className="text-[11px] font-medium text-slate-500">Clarity Score</div>
                  <div className="font-mono-tabular text-2xl font-extrabold text-[#0F2942]">
                    {coachReview.clarityScore}/100
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                  <div className="text-[11px] font-medium text-slate-500">Hook Rating</div>
                  <div className="text-sm font-bold text-slate-900">{coachReview.hookRating}</div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-base font-medium leading-relaxed text-slate-800">
              {coachReview.stagePresence}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="text-sm font-bold text-[#0F2942]">Strengths</h4>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700">
                  {coachReview.strengths.map((s) => (
                    <li key={s}>· {s}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="text-sm font-bold text-blue-700">Actionable Improvements</h4>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700">
                  {coachReview.actionableTips.map((tip) => (
                    <li key={tip}>· {tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  Recommended Follow-Up Prompt
                </div>
                <p className="mt-0.5 text-sm font-semibold text-slate-900">
                  &quot;{coachReview.nextChallengeTopic}&quot;
                </p>
              </div>
              <button
                type="button"
                onClick={() => startChallenge(coachReview.nextChallengeTopic)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
              >
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Practice This Prompt</span>
              </button>
            </div>
          </div>
        )}

        {voiceprint && <VoiceprintStudio data={voiceprint} />}
      </div>
    </section>
  );
};
