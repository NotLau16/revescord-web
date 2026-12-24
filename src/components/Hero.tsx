import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/revescord';

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // 100% GPU-composited transforms (only transform & opacity — zero layout/paint jank!)
  const portalScale = useTransform(scrollYProgress, [0, 0.65], [0.9, 1]);
  const innerImgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.0]);
  const frameOpacity = useTransform(scrollYProgress, [0.42, 0.7], [1, 0]);

  // Subtle ambient background glow fade (zero CSS blur repaint cost)
  const backdropOpacity = useTransform(scrollYProgress, [0, 0.58], [1, 0]);

  // Phase 1 Hero content (sharp immediate fade-up on scroll)
  const phase1Opacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const phase1Y = useTransform(scrollYProgress, [0, 0.35], [0, -48]);
  const phase1Pointer = useTransform(scrollYProgress, (v) => (v > 0.36 ? 'none' : 'auto'));

  // Phase 2 Full-bleed Reveal
  const phase2Opacity = useTransform(scrollYProgress, [0.44, 0.72], [0, 1]);
  const phase2Y = useTransform(scrollYProgress, [0.44, 0.72], [32, 0]);
  const phase2Scale = useTransform(scrollYProgress, [0.44, 0.72], [0.97, 1]);
  const phase2Pointer = useTransform(scrollYProgress, (v) => (v > 0.45 ? 'auto' : 'none'));

  return (
    <section
      id="inicio"
      ref={trackRef}
      className="relative h-[160svh] bg-[#090706]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Lightweight Zero-Blur Studio Radial Backdrop */}
        <motion.div
          style={{
            opacity: backdropOpacity,
            background:
              'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(201,155,99,0.16) 0%, rgba(200,51,43,0.08) 40%, rgba(9,7,6,0) 74%)',
          }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none will-change-[opacity]"
        >
          {/* Minimalist ambient architectural frame lines (no slow -webkit-text-stroke repaint) */}
          <div className="w-[92%] h-[88%] rounded-[28px] border border-[#C99B63]/16 pointer-events-none" />
          <div className="absolute bottom-[5.5vh] left-1/2 -translate-x-1/2 w-[50vw] max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#E2C193]/55 to-transparent" />
        </motion.div>

        {/* Silky GPU-Only Portal Expansion (no animated border-radius or box-shadow repaint) */}
        <motion.div
          style={{ scale: portalScale }}
          className="relative z-10 w-full h-full overflow-hidden bg-[#0E0B09] will-change-transform transform-gpu"
        >
          {/* Full-bleed Parquet Architecture Photo (zero CSS filter for pure 60fps GPU scaling) */}
          <motion.img
            src="/images/hero-parquet.jpg"
            alt="Piso parquet espiga de roble miel por RevesCord en Córdoba"
            decoding="async"
            fetchPriority="high"
            style={{ scale: innerImgScale }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform transform-gpu"
          />
          <div className="pointer-events-none absolute inset-0 bg-[#0E0B09]/36" />

          {/* Sculpted vignettes */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0B09]/92 via-[#0E0B09]/56 to-[#0E0B09]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B09]/95 via-transparent to-[#0E0B09]/60" />

          {/* Crisp fading hairline frame (replaces expensive animated border-radius) */}
          <motion.div
            style={{ opacity: frameOpacity }}
            className="pointer-events-none absolute inset-0 border border-[#C99B63]/35"
          />

          {/* PHASE 1: INITIAL EDITORIAL HERO COPY & DIRECT CTAs */}
          <motion.div
            style={{
              opacity: phase1Opacity,
              y: phase1Y,
              pointerEvents: phase1Pointer,
            }}
            className="keep-dark absolute inset-0 z-20 flex items-center will-change-transform"
          >
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 pt-14">
              <div className="max-w-3xl">
                <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[5rem] leading-[0.98] tracking-[-0.025em] text-[#F6F1E9]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.78, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Venta, colocación
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block italic font-light text-[#E2C193]"
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.78, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="not-italic font-normal text-[#F6F1E9]">y</span>{' '}
                      restauración{' '}
                      <span className="not-italic font-normal text-[#F6F1E9] whitespace-nowrap">
                        de pisos.
                      </span>
                    </motion.span>
                  </span>
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.45 }}
                  className="mt-6 sm:mt-7 flex items-start gap-5 max-w-2xl"
                >
                  <motion.div
                    initial={{ scaleX: 0, transformOrigin: 'left' }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.55 }}
                    className="hidden sm:block mt-3 h-[2px] w-12 shrink-0 bg-[#C8332B]"
                  />
                  <p className="text-base sm:text-lg leading-relaxed text-[#F6F1E9]/84 font-light">
                    <strong className="font-semibold text-[#F6F1E9]">
                      Parquet, entablonados, pisos vinílicos SPC y flotantes
                    </strong>{' '}
                    en Córdoba. Pulido e hidrolaqueado{' '}
                    <strong className="font-semibold text-[#E2C193]">sin polvillo</strong> y
                    distribución oficial <strong className="font-semibold text-[#F6F1E9]">Kekol</strong>.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.6 }}
                  className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
                >
                  <a
                    href={buildWhatsAppLink(
                      'Hola RevesCord! Estuve viendo su página web y quiero hacerles una consulta directa.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#C8332B] px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold tracking-wide text-[#F6F1E9] shadow-[0_14px_34px_rgba(200,51,43,0.4)] transition-all hover:bg-[#E0443B] hover:-translate-y-0.5"
                  >
                    <span>Consultá Directo por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="#showroom"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#F6F1E9]/25 bg-[#17120E]/75 px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-medium text-[#F6F1E9] transition-all hover:border-[#C99B63] hover:bg-[#17120E]/95"
                  >
                    <span>Acercate al Local · Libertad 190</span>
                    <ArrowDownRight className="w-4 h-4 text-[#C99B63] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </motion.div>
              </div>
            </div>

            {/* Bottom scroll invitation indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.95, duration: 0.7 }}
              className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#F6F1E9]/62"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                Deslizá para explorar
              </span>
              <div className="w-[1px] h-8 bg-[#F6F1E9]/20 overflow-hidden">
                <motion.div
                  className="w-full h-1/2 bg-[#E2C193]"
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* PHASE 2: FULL-BLEED ARCHITECTURAL IMMERSION STATEMENT */}
          <motion.div
            style={{
              opacity: phase2Opacity,
              y: phase2Y,
              scale: phase2Scale,
              pointerEvents: phase2Pointer,
            }}
            className="keep-dark absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 will-change-transform"
          >
            <div className="max-w-4xl mx-auto">
              <div className="font-serif uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight select-none">
                <span className="block text-[#E2C193]/90 font-light italic text-2xl sm:text-4xl lg:text-5xl mb-2 tracking-wide normal-case">
                  Nobleza en cada veta
                </span>
                <span className="block text-[#F6F1E9]">
                  Más de <span className="italic font-light text-[#E2C193]">41 años</span> de oficio
                </span>
              </div>
              <p className="mt-5 text-base sm:text-lg text-[#F6F1E9]/82 max-w-xl mx-auto font-light leading-relaxed">
                Explorá nuestras maderas, pisos vinílicos y sistemas oficiales Kekol en el escenario
                interactivo 3D.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#coleccion-3d"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-7 py-3.5 text-sm font-semibold text-[#F6F1E9] shadow-[0_14px_34px_rgba(200,51,43,0.42)] transition-all"
                >
                  <span>Entrar al Escenario 3D</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
