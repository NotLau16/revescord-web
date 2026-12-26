import { useEffect, useRef } from 'react';
import { RevesCordLogo } from './RevesCordLogo';

interface PreloaderProps {
  onComplete: () => void;
}

const TOTAL_MS = 4050;
const T_ENTER_END = 850;
const T_POLISH_END = 2250;
const T_LIGHT_START = 2000;
const T_LIGHT_END = 2980;
const T_LOGO_START = 2760;
const T_EXIT_START = 3580;

// Exact horizontal center of the front sanding drum inside revescord-pulidora.png (540x540)
const DRUM_CENTER_RATIO = 0.6824;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutSine(t: number) {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function easePass(t: number) {
  // Subtle startup inertia so the machine feels weighted as it pushes across the floor
  return t < 0.18
    ? (t / 0.18) * (t / 0.18) * 0.12
    : 0.12 + ((t - 0.18) / 0.82) * 0.88;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const machineRef = useRef<HTMLDivElement>(null);
  const lightLayerRef = useRef<HTMLDivElement>(null);
  const coronaRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const logoGroupRef = useRef<HTMLDivElement>(null);
  const logoSheenRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    let finished = false;
    const startTs = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTs;
      const globalP = Math.min(1, elapsed / TOTAL_MS);

      const root = rootRef.current;
      const photoWrap = photoWrapRef.current;
      const veil = veilRef.current;
      const seam = seamRef.current;
      const machine = machineRef.current;
      const lightLayer = lightLayerRef.current;
      const corona = coronaRef.current;
      const flare = flareRef.current;
      const logoGroup = logoGroupRef.current;
      const logoSheen = logoSheenRef.current;
      const progressBar = progressBarRef.current;
      const progressTrack = progressTrackRef.current;

      if (!root || !photoWrap || !veil || !seam || !machine) return;

      const W = root.clientWidth || window.innerWidth;
      const H = root.clientHeight || window.innerHeight;
      const machineW = machine.offsetWidth || 260;
      const drumOffset = machineW * DRUM_CENTER_RATIO;

      // Start from bottom-center with the sanding drum and dividing seam aligned at 50%
      const startDrumX = W * 0.5;
      const endDrumX = W + drumOffset * 0.72;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${globalP.toFixed(4)})`;
      }

      // Gentle cinematic scale settle on the original parquet photo
      const photoScale = 1.06 - easeOutCubic(globalP) * 0.05;
      photoWrap.style.transform = `scale(${photoScale.toFixed(4)})`;

      // 1. ENTER (bottom-center -> straight up to starting seam at 50%) & 2. POLISH (center -> right in 1:1 lockstep)
      if (elapsed <= T_ENTER_END) {
        const p = Math.min(1, elapsed / T_ENTER_END);
        const e = easeOutCubic(p);
        const machineLeft = startDrumX - drumOffset;
        const offsetY = (1 - e) * (H * 0.54);

        machine.style.opacity = String(Math.min(1, p * 2.4));
        machine.style.transform = `translate3d(${machineLeft.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) rotate(${((1 - e) * 1.4).toFixed(2)}deg)`;

        veil.style.transform = `translate3d(${startDrumX.toFixed(1)}px, 0, 0)`;
        veil.style.opacity = '1';
        seam.style.transform = `translate3d(${startDrumX.toFixed(1)}px, 0, 0)`;
        seam.style.opacity = String(e * 0.88);
      } else if (elapsed <= T_POLISH_END) {
        const p = Math.min(1, (elapsed - T_ENTER_END) / (T_POLISH_END - T_ENTER_END));
        const e = easePass(p);
        const drumX = startDrumX + e * (endDrumX - startDrumX);
        const machineLeft = drumX - drumOffset;
        const fadeOut = p > 0.86 ? Math.max(0, (1 - p) / 0.14) : 1;

        machine.style.opacity = fadeOut.toFixed(3);
        machine.style.transform = `translate3d(${machineLeft.toFixed(1)}px, 0, 0) rotate(-0.8deg)`;

        veil.style.transform = `translate3d(${drumX.toFixed(1)}px, 0, 0)`;
        veil.style.opacity = '1';
        seam.style.transform = `translate3d(${drumX.toFixed(1)}px, 0, 0)`;
        seam.style.opacity = (fadeOut * 0.92).toFixed(3);
      } else {
        machine.style.opacity = '0';
        veil.style.opacity = '0';
        seam.style.opacity = '0';
      }

      // 3. PREMIUM STUDIO CORONA + ANAMORPHIC CHAMPAGNE FLARE (Luz 3)
      if (lightLayer && corona && flare) {
        if (elapsed >= T_LIGHT_START && elapsed <= T_LIGHT_END) {
          const lp = (elapsed - T_LIGHT_START) / (T_LIGHT_END - T_LIGHT_START);
          const env =
            lp < 0.28
              ? easeOutCubic(lp / 0.28)
              : lp > 0.68
                ? Math.max(0, (1 - lp) / 0.32)
                : 1;
          lightLayer.style.opacity = env.toFixed(3);
          const s = 0.72 + easeOutCubic(lp) * 0.56;
          corona.style.transform = `scale(${s.toFixed(3)})`;
          const fx = 0.16 + Math.sin(lp * Math.PI) * 1.04;
          flare.style.transform = `scaleX(${fx.toFixed(3)})`;
        } else {
          lightLayer.style.opacity = '0';
        }
      }

      // 4. ORIGINAL LOGO REVEAL + masked satin sheen sweeping ONLY across logo pixels
      if (logoGroup) {
        if (elapsed >= T_LOGO_START) {
          const gp = Math.min(1, (elapsed - T_LOGO_START) / 560);
          const ge = easeOutCubic(gp);
          photoWrap.style.opacity = (1 - ge * 0.78).toFixed(3);
          logoGroup.style.opacity = ge.toFixed(3);
          logoGroup.style.transform = `translate3d(0, ${((1 - ge) * 10).toFixed(1)}px, 0) scale(${(0.92 + ge * 0.08).toFixed(3)})`;

          if (logoSheen) {
            const sp = Math.max(0, Math.min(1, (elapsed - (T_LOGO_START + 180)) / 680));
            const sEnv = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI) * 0.68 : 0;
            logoSheen.style.opacity = sEnv.toFixed(3);
            logoSheen.style.transform = `translate3d(${(-120 + sp * 250).toFixed(1)}%, 0, 0) skewX(-20deg)`;
          }
        } else {
          photoWrap.style.opacity = '1';
          logoGroup.style.opacity = '0';
          if (logoSheen) logoSheen.style.opacity = '0';
        }
      }

      // 5. CLEAN EXIT FADE
      if (elapsed >= T_EXIT_START) {
        const ep = Math.min(1, (elapsed - T_EXIT_START) / (TOTAL_MS - T_EXIT_START));
        const alpha = 1 - easeInOutSine(ep);
        root.style.opacity = alpha.toFixed(3);
        if (progressTrack) progressTrack.style.opacity = (1 - ep).toFixed(3);
      } else {
        root.style.opacity = '1';
        if (progressTrack) progressTrack.style.opacity = '1';
      }

      if (elapsed < TOTAL_MS) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        onComplete();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="keep-dark fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#080605]"
      style={{ willChange: 'opacity' }}
    >
      {/* FULLSCREEN ORIGINAL PARQUET PHOTO (full warm color, zero desaturation / zero CSS filters) */}
      <div
        ref={photoWrapRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-[transform,opacity] transform-gpu"
        style={{ transform: 'scale(1.06)' }}
      >
        <img
          src="/images/preloader-instalacion.jpg"
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* ORIGINAL WARM UNPOLISHED VEIL moving in exact 1:1 lockstep with the sanding drum */}
      <div
        ref={veilRef}
        className="pointer-events-none absolute inset-y-0 left-0 w-[130vw] bg-[#14100D]/62 will-change-transform transform-gpu"
      />

      {/* Fine warm champagne dividing seam pinned right beneath the sanding drum */}
      <div
        ref={seamRef}
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[2px] will-change-[transform,opacity] transform-gpu"
        style={{
          opacity: 0,
          background:
            'linear-gradient(180deg, transparent 8%, rgba(246,225,180,0.42) 46%, rgba(255,246,225,0.78) 76%, transparent 98%)',
          boxShadow: '0 0 18px 4px rgba(246,225,180,0.22)',
        }}
      />

      {/* Subtle dark vignette framing the original warm floor */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,transparent_18%,rgba(8,6,5,0.7)_76%,rgba(8,6,5,0.95)_100%)]" />

      {/* REAL REVESCORD DRUM SANDER: rises from bottom-center, then glides right locked to the seam */}
      <div
        ref={machineRef}
        className="pointer-events-none absolute bottom-[18svh] sm:bottom-[14svh] left-0 z-20 w-48 sm:w-64 md:w-72 will-change-[transform,opacity] transform-gpu"
        style={{ opacity: 0 }}
      >
        {/* Soft radial ground contact shadow */}
        <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-[108%] h-10 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.3)_48%,transparent_76%)]" />

        {/* Subtle warm sheen pool directly beneath the front sanding drum (68% across PNG) */}
        <div className="pointer-events-none absolute -bottom-3 left-[68%] -translate-x-1/2 w-[74%] h-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,218,0.68)_0%,rgba(226,193,147,0.28)_44%,transparent_76%)]" />

        <img
          src="/images/revescord-pulidora.png"
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
          className="relative w-full h-auto select-none"
        />
      </div>

      {/* LUZ 3: Studio warm corona + ultra-fine horizontal anamorphic champagne flare */}
      <div
        ref={lightLayerRef}
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden will-change-opacity"
        style={{ opacity: 0 }}
      >
        <div
          ref={coronaRef}
          className="absolute w-[78vw] sm:w-[62vw] max-w-[780px] aspect-square rounded-full will-change-transform transform-gpu"
          style={{
            background:
              'radial-gradient(circle, rgba(246,225,180,0.32) 0%, rgba(201,155,99,0.16) 36%, rgba(200,51,43,0.05) 58%, transparent 76%)',
          }}
        />
        <div
          ref={flareRef}
          className="relative w-full h-[1.5px] will-change-transform transform-gpu"
          style={{
            background:
              'linear-gradient(90deg, transparent 8%, rgba(226,193,147,0.28) 30%, rgba(255,248,232,0.92) 50%, rgba(226,193,147,0.28) 70%, transparent 92%)',
            boxShadow: '0 0 22px 4px rgba(246,225,180,0.38)',
          }}
        />
      </div>

      {/* Subtle progress bar along the bottom edge */}
      <div
        ref={progressTrackRef}
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-[#F6F1E9]/10 z-30"
      >
        <div
          ref={progressBarRef}
          className="h-full bg-gradient-to-r from-[#C8332B] via-[#E2C193] to-[#C8332B] will-change-transform transform-gpu"
          style={{ transformOrigin: '0% 50%', transform: 'scaleX(0)' }}
        />
      </div>

      {/* ORIGINAL LOGO REVEAL emerging out of the studio corona */}
      <div
        ref={logoGroupRef}
        className="pointer-events-none relative z-30 flex flex-col items-center text-center px-6 will-change-[transform,opacity] transform-gpu"
        style={{ opacity: 0 }}
      >
        {/* Soft dark halo so logo pops cleanly against fading wood sheen */}
        <div className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(8,6,5,0.82)_0%,rgba(8,6,5,0.34)_52%,transparent_78%)]" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="relative overflow-hidden">
            <RevesCordLogo variant="dark" size="lg" />
            {/* Satin sheen clipped strictly to the logo's opaque pixels */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                maskImage: 'url(/images/revescord-logo-dark.png)',
                WebkitMaskImage: 'url(/images/revescord-logo-dark.png)',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
                maskPosition: 'center',
                WebkitMaskPosition: 'center',
              }}
            >
              <div
                ref={logoSheenRef}
                className="h-full w-[42%] bg-gradient-to-r from-transparent via-[#FFF8E6]/85 to-transparent will-change-[transform,opacity] transform-gpu"
                style={{ opacity: 0 }}
              />
            </div>
          </div>

          <div className="mt-5 flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#E2C193] uppercase font-medium">
              <span>Córdoba</span>
              <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
              <span className="tabular-nums text-[#F6F1E9] font-semibold">1985–2026</span>
            </div>
            <span className="text-[11px] tracking-[0.22em] text-[#F6F1E9]/72 uppercase">
              La Marca del Parquet
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
