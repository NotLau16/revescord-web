import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RevesCordLogo } from './RevesCordLogo';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [year, setYear] = useState(1985);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1200;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setYear(Math.round(1985 + eased * (2026 - 1985)));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, 680);
    }, 1500);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#090706]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.15 } }}
        >
          {/* Split architectural curtains */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#090706] border-b border-[#C99B63]/15"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#090706] border-t border-[#C99B63]/15"
            exit={{ y: '100%' }}
            transition={{ duration: 0.76, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* ETERNA-inspired rotating geometric halo ring */}
          <motion.svg
            viewBox="0 0 320 320"
            fill="none"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute w-[290px] sm:w-[360px] opacity-30"
          >
            <circle cx="160" cy="160" r="145" stroke="#C99B63" strokeWidth="0.75" strokeDasharray="3 7" />
            <circle cx="160" cy="160" r="118" stroke="#C8332B" strokeWidth="0.85" strokeOpacity="0.6" />
            <rect
              x="60"
              y="60"
              width="200"
              height="200"
              stroke="#C99B63"
              strokeWidth="0.6"
              strokeOpacity="0.45"
              transform="rotate(45 160 160)"
            />
          </motion.svg>

          <motion.div
            className="relative z-10 flex flex-col items-center text-center px-6"
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.32 } }}
          >
            <RevesCordLogo size="lg" animated />

            <div className="mt-8 w-64 sm:w-80 h-[2px] bg-[#F6F1E9]/10 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C8332B] via-[#E0443B] to-[#C99B63]"
                initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="mt-4 flex items-center gap-4 text-xs tracking-[0.18em] text-[#C99B63]/90 uppercase font-medium">
              <span>Córdoba</span>
              <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
              <span className="tabular-nums text-[#F6F1E9] font-semibold">{year}</span>
              <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
              <span>La Marca del Parquet</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="mt-8 text-[11px] uppercase tracking-[0.18em] text-[#F6F1E9]/45 hover:text-[#F6F1E9]/90 transition-colors cursor-pointer"
            >
              Ingresar →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
