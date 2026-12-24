import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RevesCordLogo } from './RevesCordLogo';

interface PreloaderProps {
  onComplete: () => void;
}

type Phase = 'polish' | 'beam' | 'logo' | 'exit';

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<Phase>('polish');
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Choreographed After-Effects-style timeline (~3.0s total)
    const tBeam = window.setTimeout(() => setPhase('beam'), 1250);
    const tLogo = window.setTimeout(() => setPhase('logo'), 1950);
    const tExit = window.setTimeout(() => setPhase('exit'), 2850);
    const tHide = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 480);
    }, 3200);

    return () => {
      clearTimeout(tBeam);
      clearTimeout(tLogo);
      clearTimeout(tExit);
      clearTimeout(tHide);
    };
  }, [onComplete]);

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
              ? { opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }
              : { opacity: 1 }
          }
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          {/* FULLSCREEN PARQUET STAGE: Raw dull layer (before polishing) */}
          <motion.div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{
              opacity: phase === 'polish' ? 0.52 : phase === 'beam' ? 0.28 : 0.08,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/images/preloader-instalacion.jpg"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center grayscale-[70%] brightness-[0.55] contrast-[0.9]"
            />
          </motion.div>

          {/* POLISHED PARQUET LAYER: Revealed left -> right right behind the polisher */}
          <motion.div
            className="pointer-events-none absolute inset-0 overflow-hidden will-change-[clip-path,opacity]"
            initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0.95 }}
            animate={{
              clipPath: 'inset(0 0% 0 0)',
              opacity:
                phase === 'polish'
                  ? 0.92
                  : phase === 'beam'
                    ? 1
                    : phase === 'logo'
                      ? 0.22
                      : 0.05,
            }}
            transition={{
              clipPath: { duration: 1.45, ease: [0.32, 0.08, 0.2, 1] },
              opacity: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <motion.img
              src="/images/preloader-instalacion.jpg"
              alt=""
              aria-hidden="true"
              initial={{ scale: 1.08 }}
              animate={{ scale: phase === 'exit' ? 1.0 : 1.03 }}
              transition={{ duration: 3.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center brightness-[0.92] contrast-[1.08] saturate-[1.15]"
            />
          </motion.div>

          {/* Subtle dark vignette framing the floor */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_62%,transparent_18%,rgba(8,6,5,0.78)_78%,rgba(8,6,5,0.96)_100%)]" />

          {/* FLOOR POLISHER MACHINE gliding left -> right across the parquet */}
          <motion.div
            className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'polish' ? 1 : 0 }}
            transition={{ duration: 0.35 }}
          >
            <motion.div
              className="absolute bottom-[20%] sm:bottom-[18%] -translate-x-1/2 flex flex-col items-center will-change-transform"
              initial={{ left: '-8%', rotate: 2 }}
              animate={{ left: '108%', rotate: -1 }}
              transition={{ duration: 1.5, ease: [0.32, 0.08, 0.2, 1] }}
            >
              {/* Realistic contact shadow + warm reflection pool under the drum sander */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 sm:w-64 h-8 rounded-full bg-black/75 blur-md" />
              <div className="absolute -bottom-3 left-[62%] -translate-x-1/2 w-40 sm:w-52 h-14 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(226,193,147,0.72)_0%,rgba(200,51,43,0.2)_48%,transparent_75%)] blur-md" />

              {/* Subtle golden dust-free glints trailing behind the drum */}
              <motion.div
                animate={{ opacity: [0.45, 1, 0.45], x: [-6, -24, -6] }}
                transition={{ duration: 0.48, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 left-4 sm:left-6 flex gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6E4C1] shadow-[0_0_8px_#E2C193]" />
                <span className="w-1 h-1 mt-2 rounded-full bg-[#E2C193] shadow-[0_0_6px_#E2C193]" />
                <span className="w-1.5 h-1.5 -mt-1 rounded-full bg-[#FFFFFF]/85 shadow-[0_0_8px_#FFFFFF]" />
              </motion.div>

              {/* Photorealistic RevesCord Drum Sander Cutout with subtle working vibration */}
              <motion.img
                src="/images/revescord-pulidora.png"
                alt=""
                aria-hidden="true"
                animate={{ y: [0, -1.6, 0, -1.2, 0] }}
                transition={{ duration: 0.16, repeat: Infinity, ease: 'linear' }}
                className="relative w-52 sm:w-72 md:w-80 h-auto select-none drop-shadow-[0_22px_36px_rgba(0,0,0,0.72)]"
              />
            </motion.div>
          </motion.div>

          {/* WARM STUDIO LIGHT BEAM sweeping & reflecting off the polished parquet (eST-inspired) */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{
              opacity: showLight ? 1 : 0,
            }}
            transition={{ duration: showLight ? 0.35 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Diagonal volumetric light ray */}
            <motion.div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] sm:w-[760px] h-[125%] bg-[linear-gradient(115deg,transparent_18%,rgba(246,225,180,0.48)_44%,rgba(226,193,147,0.72)_50%,rgba(200,51,43,0.16)_60%,transparent_82%)] blur-2xl will-change-transform"
              initial={{ x: '-55%', rotate: -8 }}
              animate={{ x: showLight ? '4%' : '55%', rotate: -8 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Bright floor reflection hotspot */}
            <motion.div
              className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-[360px] sm:w-[640px] h-28 sm:h-36 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,218,0.85)_0%,rgba(226,193,147,0.45)_42%,transparent_76%)] blur-xl"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: showLight ? 1.15 : 1.4, opacity: showLight ? 1 : 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* Subtle progress bar along the bottom edge */}
          <motion.div
            className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-[#F6F1E9]/10 z-30"
            animate={{ opacity: phase === 'exit' ? 0 : 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-[#C8332B] via-[#E2C193] to-[#C8332B]"
              initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 2.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* LOGO REVEAL emerging out of the fading reflection */}
          <motion.div
            className="pointer-events-none relative z-30 flex flex-col items-center text-center px-6"
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={
              showLogo
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.92, y: 12 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Soft dark halo so logo pops cleanly against fading wood sheen */}
            <div className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(8,6,5,0.8)_0%,rgba(8,6,5,0.35)_52%,transparent_78%)]" />

            <div className="relative z-10 flex flex-col items-center">
              <RevesCordLogo variant="dark" size="lg" animated />

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={showLogo ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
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
