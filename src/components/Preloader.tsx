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
    const duration = 1150;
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
      window.setTimeout(onComplete, 650);
    }, 1450);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0E0B09]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1], delay: 0.15 } }}
        >
          {/* Split architectural parquet curtains */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0E0B09] border-b border-[#C99B63]/15"
            exit={{ y: '-100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0E0B09] border-t border-[#C99B63]/15"
            exit={{ y: '100%' }}
            transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Subtle blueprint background */}
          <div className="pointer-events-none absolute inset-0 architectural-grid opacity-60" />

          <motion.div
            className="relative z-10 flex flex-col items-center text-center px-6"
            exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.3 } }}
          >
            <RevesCordLogo size="lg" showFounder animated />

            {/* Expanding crimson precision beam */}
            <div className="mt-8 w-64 sm:w-80 h-[2px] bg-[#F6F1E9]/10 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-[#C8332B] via-[#E0443B] to-[#C99B63]"
                initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="mt-4 flex items-center gap-4 font-mono text-xs tracking-[0.22em] text-[#C99B63]/85 uppercase">
              <span>CÓRDOBA</span>
              <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
              <span className="tabular-nums text-[#F6F1E9] font-semibold">{year}</span>
              <span className="h-1 w-1 rounded-full bg-[#C8332B]" />
              <span>+41 AÑOS</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="mt-8 text-[11px] font-mono uppercase tracking-[0.2em] text-[#F6F1E9]/40 hover:text-[#F6F1E9]/85 transition-colors cursor-pointer"
            >
              Ingresar →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
