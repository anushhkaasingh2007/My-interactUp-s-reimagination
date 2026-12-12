// Lightweight on-device Web Audio synthesizer for subtle acoustic stage chimes.
// Triggered only on explicit user interaction and controlled by a user mute preference.

export type StageChimeKind = 'star' | 'promote' | 'pause' | 'stageStart' | 'stageComplete';

const STORAGE_KEY = 'interactup_stage_sound';

let sharedCtx: AudioContext | null = null;

export function isStageSoundEnabled(): boolean {
  if (typeof window === 'undefined') return true;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved !== 'muted';
}

export function setStageSoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'muted');
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain = 0.045,
  type: OscillatorType = 'sine'
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playStageChime(kind: StageChimeKind): void {
  if (!isStageSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (kind === 'star') {
      // Crisp champagne fifth (A4 -> E5)
      playTone(ctx, 440, 0, 0.16, 0.032, 'sine');
      playTone(ctx, 659.25, 0.055, 0.22, 0.024, 'triangle');
    } else if (kind === 'promote') {
      // Warm ascending major chord (C5 -> E5 -> G5 -> C6)
      playTone(ctx, 523.25, 0, 0.18, 0.038, 'sine');
      playTone(ctx, 659.25, 0.07, 0.2, 0.036, 'sine');
      playTone(ctx, 783.99, 0.14, 0.26, 0.035, 'triangle');
      playTone(ctx, 1046.5, 0.21, 0.36, 0.028, 'sine');
    } else if (kind === 'pause') {
      // Soft grounded step-down (G4 -> D4)
      playTone(ctx, 392, 0, 0.16, 0.028, 'sine');
      playTone(ctx, 293.66, 0.09, 0.24, 0.025, 'sine');
    } else if (kind === 'stageStart') {
      // Clean spotlight bell (E5 -> B5)
      playTone(ctx, 659.25, 0, 0.18, 0.036, 'sine');
      playTone(ctx, 987.77, 0.075, 0.28, 0.028, 'triangle');
    } else if (kind === 'stageComplete') {
      // Celebratory completion chime (G5 -> B5 -> D6)
      playTone(ctx, 783.99, 0, 0.18, 0.038, 'sine');
      playTone(ctx, 987.77, 0.075, 0.22, 0.035, 'sine');
      playTone(ctx, 1174.66, 0.15, 0.38, 0.032, 'triangle');
    }
  } catch {
    // Ignore audio context restrictions silently
  }
}
