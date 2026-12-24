import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RevesCordLogo } from './RevesCordLogo';

interface PreloaderProps {
  onComplete: () => void;
}

type Phase = 'enter' | 'polish' | 'beam' | 'logo' | 'exit';

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<Phase>('enter');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Choreographed GPU-composited timeline (~4.0s total):
    // 1. enter:  0.00s - 0.95s  polisher smoothly rises from bottom into center
    // 2. polish: 0.95s - 2.30s  polisher glides from center toward the right wiping the veil
    // 3. beam:   2.30s - 3.00s  warm studio light reflection sweep
    // 4. logo:   3.00s - 3.90s  original RevesCord logo reveal
    // 5. exit:   3.90s - 4.30s  smooth fade out
    const tPolish = window.setTimeout(() => setPhase('polish'), 950);
    const tBeam = window.setTimeout(() => setPhase('beam'), 2300);
    const tLogo = window.setTimeout(() => setPhase('logo'), 3000);
    const tExit = window.setTimeout(() => setPhase('exit'), 3900);
    const tHide = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 480);
    }, 4250);

    return () => {
      clearTimeout(tPolish);
      clearTimeout(tBeam);
      clearTimeout(tLogo);
      clearTimeout(tExit);
      clearTimeout(tHide);
    };
  }, [onComplete]);

  const showPolisher = phase === 'enter' || phase === 'polish';
  const showLight = phase === 'beam';
  const showLogo = phase === 'logo' || phase === 'exit';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="keep-dark fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#080605]"
          initial={{ opacity: 1 }}
          animate={
            phase === 'exit'
              ? { opacity: 0, transition: { duration: 0.52, ease: [0.76, 0, 0.24, 1] } }
              : { opacity: 1 }
          }
          exit={{ opacity: 0, transition: { duration: 0.3 } }}
        >
          {/* FULLSCREEN PARQUET INSTALLATION STAGE (single GPU-composited image, zero CSS filters!) */}
          <motion.div
            className="pointer-events-none absolute inset-0 overflow-hidden will-change-[transform,opacity] transform-gpu"
            initial={{ opacity: 0.96, scale: 1.06 }}
            animate={{
              opacity:
                phase === 'enter' || phase === 'polish'
                  ? 0.95
                  : phase === 'beam'
                    ? 1
                    : phase === 'logo'
                      ? 0.22
                      : 0.04,
              scale: phase === 'exit' ? 1.0 : 1.02,
            }}
            transition={{
              opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 4.1, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <img
              src="/images/preloader-instalacion.jpg"
              alt=""
              aria-hidden="true"
              decoding="async"
              fetchPriority="high"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          {/* UNPOLISHED VEIL wiping away from center toward the right once the polisher starts moving */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-[#14100D]/62 origin-right will-change-transform transform-gpu"
            initial={{ scaleX: 1 }}
            animate={{ scaleX: phase === 'enter' ? 1 : 0 }}
            transition={{ duration: phase === 'enter' ? 0 : 1.38, ease: [0.32, 0.08, 0.2, 1] }}
          />

          {/* Subtle dark vignette framing the floor */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,transparent_18%,rgba(8,6,5,0.72)_76%,rgba(8,6,5,0.95)_100%)]" />

          {/* REAL REVESCORD DRUM SANDER: rises smoothly from below to center, then polishes to the right */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center pb-[18svh] sm:pb-[16svh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: showPolisher ? 1 : 0 }}
            transition={{ duration: 0.32 }}
          >
            <motion.div
              className="relative flex flex-col items-center will-change-transform transform-gpu"
              initial={{ x: '0vw', y: '54vh', scale: 0.9, rotate: 0 }}
              animate={
                phase === 'enter'
                  ? { x: '0vw', y: '0vh', scale: 1, rotate: 1 }
                  : { x: '68vw', y: '0vh', scale: 1, rotate: -1 }
              }
              transition={
                phase === 'enter'
                  ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 1.35, ease: [0.32, 0.08, 0.2, 1] }
              }
            >
              {/* Soft zero-cost radial ground contact shadow */}
              <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 w-56 sm:w-72 h-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.78)_0%,rgba(0,0,0,0.28)_48%,transparent_76%)]" />

              {/* Soft zero-cost warm reflection pool under the drum */}
              <div className="pointer-events-none absolute -bottom-4 left-[62%] -translate-x-1/2 w-48 sm:w-64 h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,193,147,0.68)_0%,rgba(200,51,43,0.18)_46%,transparent_75%)]" />

              {/* Subtle golden glints trailing behind the drum (pure transform + opacity) */}
              <motion.div
                animate={{ opacity: [0.35, 1, 0.35], x: [-4, -18, -4] }}
                transition={{ duration: 0.48, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute bottom-6 left-4 sm:left-6 flex gap-2 will-change-transform"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6E4C1]" />
                <span className="w-1 h-1 mt-2 rounded-full bg-[#E2C193]" />
                <span className="w-1.5 h-1.5 -mt-1 rounded-full bg-white/85" />
              </motion.div>

              {/* Photorealistic RevesCord Drum Sander Cutout (540x540 optimized, pure translateY vibration) */}
              <motion.img
                src="/images/revescord-pulidora.png"
                alt=""
                aria-hidden="true"
                decoding="async"
                fetchPriority="high"
                animate={{ y: [0, -1.5, 0, -1.1, 0] }}
                transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
                className="relative w-52 sm:w-72 md:w-80 h-auto select-none will-change-transform transform-gpu"
              />
            </motion.div>
          </motion.div>

          {/* WARM STUDIO LIGHT BEAM sweeping & reflecting (pure feathered gradients, ZERO blur-2xl/blur-xl!) */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden will-change-opacity"
            initial={{ opacity: 0 }}
            animate={{ opacity: showLight ? 1 : 0 }}
            transition={{ duration: showLight ? 0.35 : 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Feathered diagonal volumetric ray */}
            <motion.div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] sm:w-[820px] h-[125%] bg-[linear-gradient(115deg,transparent_12%,rgba(246,225,180,0.08)_28%,rgba(246,225,180,0.42)_46%,rgba(226,193,147,0.58)_52%,rgba(200,51,43,0.12)_64%,transparent_86%)] will-change-transform transform-gpu"
              initial={{ x: '-55%', rotate: -8 }}
              animate={{ x: showLight ? '4%' : '55%', rotate: -8 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Bright floor reflection hotspot */}
            <motion.div
              className="absolute bottom-[14%] left-1/2 -translate-x-1/2 w-[380px] sm:w-[680px] h-32 sm:h-40 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,218,0.72)_0%,rgba(226,193,147,0.34)_38%,transparent_72%)] will-change-transform transform-gpu"
              initial={{ scale: 0.65, opacity: 0 }}
              animate={{ scale: showLight ? 1.15 : 1.38, opacity: showLight ? 1 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* Subtle progress bar along the bottom edge */}
          <motion.div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-[#F6F1E9]/10 z-30"
            animate={{ opacity: phase === 'exit' ? 0 : 1 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#C8332B] via-[#E2C193] to-[#C8332B] will-change-transform transform-gpu"
              initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3.85, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* LOGO REVEAL emerging out of the fading reflection */}
          <motion.div
            className="pointer-events-none relative z-30 flex flex-col items-center text-center px-6 will-change-transform transform-gpu"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={
              showLogo
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.92, y: 12 }
            }
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Soft dark halo so logo pops cleanly against fading wood sheen */}
            <div className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(8,6,5,0.82)_0%,rgba(8,6,5,0.34)_52%,transparent_78%)]" />

            <div className="relative z-10 flex flex-col items-center">
              <RevesCordLogo variant="dark" size="lg" animated />

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={showLogo ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 flex flex-col items-center gap-1.5"
              >
                <div className="flex items-center gap-3 text-xs tracking-[0.2em] text-[#E2C193] uppercase font-medium">
                  <span>Córdoba</span>
                  <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
                  <span className="tabular-nums text-[#F6F1E9] font-semibold">1985–2026</span>
                </div>
                <span className="text-[11px] tracking-[0.22em] text-[#F6F1E9]/72 uppercase">
                  La Marca del Parquet
                </span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
