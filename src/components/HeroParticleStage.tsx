import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Hand, ArrowRight, Sparkles, Orbit } from 'lucide-react';
import { HERO_CONTENT, SITE_LINKS } from '../content/siteContent';
import { WorkspaceSectionId } from './SidebarNav';
import { playStageChime } from '../utils/stageAudio';

interface HeroParticleStageProps {
  onVoiceEnergyChange: (energy: number) => void;
  onSelectSection: (id: WorkspaceSectionId, hash?: string) => void;
}

type Stage3DMode = 'wave' | 'orbital' | 'helix';

export const HeroParticleStage: React.FC<HeroParticleStageProps> = ({
  onVoiceEnergyChange,
  onSelectSection,
}) => {
  const threeMountRef = useRef<HTMLDivElement>(null);
  const fallbackCanvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback2D, setUseFallback2D] = useState(false);

  const [isHolding, setIsHolding] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [energy, setEnergy] = useState(0.15);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [stageMode, setStageMode] = useState<Stage3DMode>('wave');

  const energyRef = useRef(0.15);
  const holdingRef = useRef(false);
  const micEnergyRef = useRef(0);
  const pointerEnergyRef = useRef(0);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });
  const stageModeRef = useRef<Stage3DMode>('wave');
  const morphWeightsRef = useRef({ orbital: 0, helix: 0 });
  const micCleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stageModeRef.current = stageMode;
  }, [stageMode]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_CONTENT.hologramSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      pointerEnergyRef.current *= 0.94;
      const target = Math.max(
        0.16,
        holdingRef.current ? 0.94 : 0.16,
        micEnergyRef.current,
        pointerEnergyRef.current
      );
      energyRef.current += (target - energyRef.current) * 0.14;
      setEnergy(Number(energyRef.current.toFixed(2)));
      onVoiceEnergyChange(energyRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onVoiceEnergyChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.code === 'Space' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && tag !== 'BUTTON') {
        holdingRef.current = true;
        setIsHolding(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        holdingRef.current = false;
        setIsHolding(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const toggleMic = async () => {
    if (micActive) {
      micCleanupRef.current?.();
      micCleanupRef.current = null;
      micEnergyRef.current = 0;
      setMicActive(false);
      return;
    }
    setMicError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Microphone unavailable in this browser. Press & hold the wave button instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      let active = true;
      let rafId = 0;
      const sample = () => {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / (data.length * 255);
        micEnergyRef.current = Math.min(1, avg * 3.2);
        rafId = requestAnimationFrame(sample);
      };
      rafId = requestAnimationFrame(sample);

      micCleanupRef.current = () => {
        active = false;
        cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
      };
      setMicActive(true);
    } catch {
      setMicError('Mic permission declined. Press & hold the wave button to activate the voice field.');
    }
  };

  useEffect(() => {
    return () => {
      micCleanupRef.current?.();
    };
  }, []);

  // Lazy-load Three.js Champagne-to-Royal-Gold particle stage ribbon
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setUseFallback2D(true);
      return;
    }

    let cancelled = false;
    let disposeScene: (() => void) | null = null;

    const initThree = async () => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
        if (!gl) {
          setUseFallback2D(true);
          return;
        }
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const rendererName = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
        const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererName);
        gl.getExtension('WEBGL_lose_context')?.loseContext();

        const THREE = await import('three');
        if (cancelled || !threeMountRef.current) return;

        const container = threeMountRef.current;
        const width = container.clientWidth || 1200;
        const height = container.clientHeight || 560;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
        camera.position.set(0, 0.35, 7.6);

        const renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const count = isSoftwareGl ? 440 : 1080;
        const positions = new Float32Array(count * 3);
        const orbitalTargets = new Float32Array(count * 3);
        const helixTargets = new Float32Array(count * 3);
        const seeds = new Float32Array(count);
        const colors = new Float32Array(count * 3);

        const champagne = new THREE.Color('#FFF3C4');
        const royalGold = new THREE.Color('#D4AF37');
        const mixed = new THREE.Color();

        for (let i = 0; i < count; i++) {
          const t = i / count;
          const x = (t - 0.5) * 15;
          const z = (Math.random() - 0.5) * 2.5;
          const y = (Math.random() - 0.5) * 0.45;
          positions[i * 3] = x;
          positions[i * 3 + 1] = y;
          positions[i * 3 + 2] = z;

          // Target 2: 3D Tilted Orbital Stage & Spotlight Core
          const ringGroup = i % 3;
          const angle = t * Math.PI * 16 + ringGroup * 2.094;
          const radius = ringGroup === 0 ? 1.55 + (Math.random() - 0.5) * 0.35 : ringGroup === 1 ? 3.25 + (Math.random() - 0.5) * 0.45 : 4.85 + (Math.random() - 0.5) * 0.5;
          const tilt = ringGroup === 0 ? 0.55 : ringGroup === 1 ? -0.38 : 0.24;
          const ox = Math.cos(angle) * radius * 1.15;
          const ozRaw = Math.sin(angle) * radius;
          const oy = ozRaw * Math.sin(tilt) + (Math.random() - 0.5) * 0.25;
          const oz = ozRaw * Math.cos(tilt);
          orbitalTargets[i * 3] = ox;
          orbitalTargets[i * 3 + 1] = oy;
          orbitalTargets[i * 3 + 2] = oz;

          // Target 3: Ascending Stage Double-Helix Halo
          const strand = i % 2 === 0 ? 1 : -1;
          const hAngle = t * Math.PI * 10 + (strand === -1 ? Math.PI : 0);
          const hRadius = 2.65 + (Math.random() - 0.5) * 0.4;
          helixTargets[i * 3] = (t - 0.5) * 13.5;
          helixTargets[i * 3 + 1] = Math.sin(hAngle) * hRadius * 0.72;
          helixTargets[i * 3 + 2] = Math.cos(hAngle) * hRadius;

          seeds[i] = Math.random() * Math.PI * 2;

          mixed.copy(champagne).lerp(royalGold, t);
          colors[i * 3] = mixed.r;
          colors[i * 3 + 1] = mixed.g;
          colors[i * 3 + 2] = mixed.b;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('aOrbital', new THREE.BufferAttribute(orbitalTargets, 3));
        geometry.setAttribute('aHelix', new THREE.BufferAttribute(helixTargets, 3));
        geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          vertexColors: true,
          uniforms: {
            uTime: { value: 0 },
            uEnergy: { value: 0.2 },
            uPointSize: { value: isSoftwareGl ? 3.5 : 4.2 },
            uMorphOrbital: { value: 0 },
            uMorphHelix: { value: 0 },
            uPointerTilt: { value: new THREE.Vector2(0, 0) },
          },
          vertexShader: `
            attribute float aSeed;
            attribute vec3 aOrbital;
            attribute vec3 aHelix;
            varying vec3 vColor;
            uniform float uTime;
            uniform float uEnergy;
            uniform float uPointSize;
            uniform float uMorphOrbital;
            uniform float uMorphHelix;
            uniform vec2 uPointerTilt;

            vec3 rotateY(vec3 v, float a) {
              float c = cos(a);
              float s = sin(a);
              return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
            }
            vec3 rotateX(vec3 v, float a) {
              float c = cos(a);
              float s = sin(a);
              return vec3(v.x, v.y * c - v.z * s, v.y * s + v.z * c);
            }

            void main() {
              vColor = color;
              float waveWeight = max(0.0, 1.0 - uMorphOrbital - uMorphHelix);

              vec3 wavePos = position;
              float wave1 = sin(wavePos.x * 1.15 + uTime * 2.1 + aSeed * 0.25) * (0.28 + uEnergy * 1.18);
              float wave2 = cos(wavePos.x * 2.35 - uTime * 1.55) * (0.14 + uEnergy * 0.48);
              wavePos.y += wave1 + wave2;

              vec3 orbPos = rotateY(aOrbital, uTime * (0.35 + uEnergy * 0.55) + aSeed * 0.04);
              orbPos *= (0.88 + uEnergy * 0.26);

              vec3 helPos = rotateX(aHelix, uTime * (0.85 + uEnergy * 0.7));
              helPos.y += sin(helPos.x * 0.9 + uTime * 2.0) * (0.18 + uEnergy * 0.4);

              vec3 pos = wavePos * waveWeight + orbPos * uMorphOrbital + helPos * uMorphHelix;
              pos = rotateY(pos, uPointerTilt.x * 0.22);
              pos = rotateX(pos, uPointerTilt.y * 0.16);

              vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
              gl_PointSize = uPointSize * (6.2 / max(1.2, -mvPosition.z));
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            varying vec3 vColor;
            void main() {
              float d = length(gl_PointCoord - vec2(0.5));
              if (d > 0.5) discard;
              float alpha = smoothstep(0.5, 0.08, d) * 0.86;
              gl_FragColor = vec4(vColor, alpha);
            }
          `,
        });

        const points = new THREE.Points(geometry, material);
        scene.add(points);

        const clock = new THREE.Clock();
        let rafId = 0;
        let timeoutId = 0;

        const afterDraw = (cb: () => void) => {
          const context = renderer.getContext() as WebGL2RenderingContext;
          if (!context || typeof context.fenceSync !== 'function') {
            timeoutId = window.setTimeout(cb, 80);
            return;
          }
          const sync = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
          context.flush();
          const poll = () => {
            const state = sync && context.getSyncParameter(sync, context.SYNC_STATUS);
            if (state === context.UNSIGNALED) {
              timeoutId = window.setTimeout(poll, 5);
            } else {
              if (sync) context.deleteSync(sync);
              timeoutId = window.setTimeout(cb, 80);
            }
          };
          timeoutId = window.setTimeout(poll, 5);
        };

        const tick = () => {
          if (cancelled) return;
          const elapsed = clock.getElapsedTime();
          const targetOrb = stageModeRef.current === 'orbital' ? 1 : 0;
          const targetHel = stageModeRef.current === 'helix' ? 1 : 0;
          morphWeightsRef.current.orbital += (targetOrb - morphWeightsRef.current.orbital) * 0.08;
          morphWeightsRef.current.helix += (targetHel - morphWeightsRef.current.helix) * 0.08;

          material.uniforms.uTime.value = elapsed;
          material.uniforms.uEnergy.value = energyRef.current;
          material.uniforms.uMorphOrbital.value = morphWeightsRef.current.orbital;
          material.uniforms.uMorphHelix.value = morphWeightsRef.current.helix;
          material.uniforms.uPointerTilt.value.set(
            pointerOffsetRef.current.x,
            pointerOffsetRef.current.y
          );
          renderer.render(scene, camera);
          if (isSoftwareGl) {
            afterDraw(tick);
          } else {
            rafId = requestAnimationFrame(tick);
          }
        };

        tick();

        const onResize = () => {
          if (!threeMountRef.current) return;
          const w = threeMountRef.current.clientWidth || 1200;
          const h = threeMountRef.current.clientHeight || 560;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        disposeScene = () => {
          window.removeEventListener('resize', onResize);
          cancelAnimationFrame(rafId);
          clearTimeout(timeoutId);
          geometry.dispose();
          material.dispose();
          renderer.dispose();
        };
      } catch {
        setUseFallback2D(true);
      }
    };

    initThree();

    return () => {
      cancelled = true;
      disposeScene?.();
    };
  }, []);

  useEffect(() => {
    if (!useFallback2D || !fallbackCanvasRef.current) return;
    const canvas = fallbackCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let t = 0;

    const draw = () => {
      const w = (canvas.width = canvas.clientWidth || 900);
      const h = (canvas.height = canvas.clientHeight || 360);
      ctx.clearRect(0, 0, w, h);

      const amp = 18 + energyRef.current * 55;
      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#FFF3C4');
      grad.addColorStop(0.5, '#F5D061');
      grad.addColorStop(1, '#D4AF37');

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;

      if (stageModeRef.current === 'orbital') {
        const cx = w * 0.5;
        const cy = h * 0.5;
        [0.18, 0.3, 0.42].forEach((scale, idx) => {
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy,
            w * scale * (0.9 + energyRef.current * 0.14),
            h * scale * 0.55,
            (idx === 1 ? -0.3 : 0.25) + t * 0.15,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        });
      } else if (stageModeRef.current === 'helix') {
        [1, -1].forEach((phase) => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const y = h * 0.5 + Math.sin(x * 0.018 + t * phase) * (amp * 0.9 * phase);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      } else {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y =
            h * 0.5 +
            Math.sin(x * 0.014 + t) * amp +
            Math.cos(x * 0.028 - t * 0.8) * (amp * 0.4);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        t += 0.04;
        raf = requestAnimationFrame(draw);
      }
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [useFallback2D]);

  const currentSlide = HERO_CONTENT.hologramSlides[activeSlideIdx];

  const handleEntryClick = (id: string) => {
    playStageChime('star');
    if (id === 'student') {
      const el = document.getElementById('initiatives');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else onSelectSection('matchmaker');
    } else if (id === 'college') {
      const el = document.getElementById('campus-collab');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else onSelectSection('immersion');
    } else {
      const el = document.getElementById('live-projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else onSelectSection('startup');
    }
  };

  return (
    <section
      id="hero-stage"
      onPointerMove={(e) => {
        pointerEnergyRef.current = Math.max(pointerEnergyRef.current, 0.52);
        const rect = e.currentTarget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          pointerOffsetRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          pointerOffsetRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }
      }}
      className="stage-spotlight-bg relative overflow-hidden border-b border-slate-900/10 bg-[#FAF8F4] pt-8 pb-16 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:pt-12 sm:pb-20"
    >
      {/* Subtle architectural obsidian grid */}
      <div aria-hidden="true" className="obsidian-grid-overlay pointer-events-none absolute inset-0" />

      {/* Background Gold Particle / Wave Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 dark:opacity-85"
      >
        {!useFallback2D ? (
          <div ref={threeMountRef} className="h-full w-full" />
        ) : (
          <canvas ref={fallbackCanvasRef} className="h-full w-full" />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Clean Eyebrow */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-3 dark:border-[#D4AF37]/15">
          <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
            {HERO_CONTENT.eyebrow}
          </p>
          <span className="font-mono-tabular text-[11px] font-medium text-slate-600 dark:text-stone-400">
            From Silence to Stage · 100% Free Global Ecosystem
          </span>
        </div>

        {/* Main Hero 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Monumental mixed geometric display + Instrument Serif italic emphasis */}
              <h1 className="font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-slate-950 text-balance dark:text-white sm:text-5xl lg:text-[3.35rem]">
                YOU DON&apos;T HAVE TO BE GREAT{' '}
                <span className="font-editorial text-[1.12em] font-normal accent-gradient-text">
                  TO START,
                </span>{' '}
                BUT YOU HAVE TO START{' '}
                <span className="font-editorial text-[1.12em] font-normal accent-gradient-text">
                  TO BE GREAT.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-stone-300 sm:text-lg">
                {HERO_CONTENT.subheadline}
              </p>

              {/* Interactive Voice-Wave Activation */}
              <div className="mt-7 rounded-2xl border border-slate-900/10 bg-white/90 p-4 backdrop-blur-md dark:border-[#D4AF37]/25 dark:bg-[#0B0C10]/90">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>From Silence to Stage — Interactive Voice Wave</span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-stone-400">
                      Move cursor, enable mic, or press &amp; hold (or hold Spacebar) to energize the gold particle wave.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onPointerDown={() => {
                        holdingRef.current = true;
                        setIsHolding(true);
                      }}
                      onPointerUp={() => {
                        holdingRef.current = false;
                        setIsHolding(false);
                      }}
                      onPointerLeave={() => {
                        holdingRef.current = false;
                        setIsHolding(false);
                      }}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        isHolding
                          ? 'text-[#050507] accent-gradient-bg scale-[0.98]'
                          : 'border border-slate-900/15 bg-slate-900 text-white hover:bg-slate-800 dark:border-[#D4AF37]/30 dark:bg-[#12141C] dark:text-[#FDE68A] dark:hover:bg-[#1A1D28]'
                      }`}
                    >
                      <Hand className="h-4 w-4" aria-hidden="true" />
                      <span>{isHolding ? 'Wave Energized' : 'Press & Hold to Speak'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleMic}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                        micActive
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-amber-900 dark:text-[#FDE68A]'
                          : 'border-slate-900/15 text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10'
                      }`}
                    >
                      {micActive ? <Mic className="h-4 w-4" aria-hidden="true" /> : <MicOff className="h-4 w-4" aria-hidden="true" />}
                      <span>{micActive ? 'Mic Active' : 'Enable Mic'}</span>
                    </button>
                  </div>
                </div>

                {/* Live Energy Bar + 3D Stage Geometry Switcher */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-[180px] flex-1 items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
                      <div
                        className="h-full rounded-full accent-gradient-bg transition-all duration-75"
                        style={{ width: `${Math.min(100, Math.round(energy * 100))}%` }}
                      />
                    </div>
                    <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-stone-400">
                      Signal {Math.round(energy * 100)}%
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="3D Stage Geometry Mode">
                    <Orbit className="h-3.5 w-3.5 text-amber-800 dark:text-[#F5D061]" aria-hidden="true" />
                    {(
                      [
                        { id: 'wave', label: 'Voice Ribbon' },
                        { id: 'orbital', label: '3D Orbital Stage' },
                        { id: 'helix', label: 'Double Helix' },
                      ] as { id: Stage3DMode; label: string }[]
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          playStageChime('star');
                          setStageMode(mode.id);
                        }}
                        className={`min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                          stageMode === mode.id
                            ? 'accent-gradient-bg text-[#050507] shadow-xs'
                            : 'border border-slate-900/10 text-slate-600 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>
                {micError && (
                  <p className="mt-2 text-xs text-amber-700 dark:text-[#F5D061]" role="status">
                    {micError}
                  </p>
                )}
              </div>

              {/* Primary CTA + Direct Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSection('matchmaker')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-[#050507] accent-gradient-bg shadow-md transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D061]"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectSection('booth')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/15 bg-white/85 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900/30 dark:border-[#D4AF37]/30 dark:bg-[#0B0C10]/85 dark:text-[#FDE68A] dark:hover:border-[#F5D061]"
                >
                  <Mic className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Try 30s Speaker Booth</span>
                </button>

                <a
                  href={SITE_LINKS.whatsappOfficial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 bg-white/80 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900/30 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]/80 dark:text-stone-200 dark:hover:border-[#D4AF37]/50"
                >
                  Join Official WhatsApp
                </a>

                <a
                  href={SITE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-900/5 dark:border-[#D4AF37]/15 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10"
                >
                  Follow on LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hologram Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-900/10 bg-[#0B0C10] text-white shadow-2xl dark:border-[#D4AF37]/25">
              {HERO_CONTENT.hologramSlides.map((slide, idx) => (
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
                    idx === activeSlideIdx ? 'opacity-75' : 'pointer-events-none opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/50 to-transparent" />

              <div className="relative z-10 flex items-center justify-between p-5">
                <span className="text-xs font-semibold text-[#FDE68A]">
                  {HERO_CONTENT.memberIndicator}
                </span>
                <div className="flex items-center gap-1.5">
                  {HERO_CONTENT.hologramSlides.map((s, idx) => (
                    <button
                      key={s.question}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      aria-label={`Show preview ${idx + 1}: ${s.question}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeSlideIdx ? 'w-6 bg-[#F5D061]' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative z-10 p-6">
                <h2 className="font-display text-2xl font-bold text-white">
                  {currentSlide.question}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone-200">
                  {currentSlide.sub}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Entry Strip (Single gallery plinth across all 4 audience pathways) */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-slate-900/10 bg-slate-900/10 backdrop-blur-md dark:border-[#D4AF37]/20 dark:bg-[#D4AF37]/15">
          <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-4">
            {HERO_CONTENT.entryPaths.map((path, idx) => (
              <button
                key={path.id}
                type="button"
                onClick={() => handleEntryClick(path.id)}
                className="group flex flex-col justify-between bg-white/95 p-6 text-left transition-colors duration-150 hover:bg-[#FAF8F4] dark:bg-[#0B0C10]/95 dark:hover:bg-[#12141C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-stone-400">
                    <span className="font-editorial text-lg italic text-amber-800 dark:text-[#F5D061]">
                      0{idx + 1}
                    </span>
                    <span className="font-mono-tabular uppercase tracking-wider text-[10px]">
                      {path.subtitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                    {path.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-stone-300">
                    {path.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-[#F5D061]">
                  <span>Explore pathway</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
