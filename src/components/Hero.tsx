import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/revescord';

export function Hero() {
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.0005,
  });

  // Portal expansion from framed floating 3D showcase -> 100% full-bleed cinema (CROWN effect)
  const portalScale = useTransform(smoothScroll, [0, 0.62], [0.87, 1]);
  const portalRadius = useTransform(smoothScroll, [0, 0.62], [34, 0]);
  const portalBorderOpacity = useTransform(smoothScroll, [0, 0.58], [0.42, 0]);
  const innerImgScale = useTransform(smoothScroll, [0, 0.85], [1.16, 1.02]);

  // Background ETERNA-style monumental layered typography drift
  const rowTopX = useTransform(smoothScroll, [0, 0.65], ['0%', '12%']);
  const rowMidX = useTransform(smoothScroll, [0, 0.65], ['0%', '-12%']);
  const rowBotX = useTransform(smoothScroll, [0, 0.65], ['0%', '10%']);
  const backdropOpacity = useTransform(smoothScroll, [0, 0.55], [1, 0]);

  // Phase 1 Hero content (visible immediately on load)
  const phase1Opacity = useTransform(smoothScroll, [0, 0.34], [1, 0]);
  const phase1Y = useTransform(smoothScroll, [0, 0.34], ['0%', '-12%']);
  const phase1Pointer = useTransform(smoothScroll, (v) => (v > 0.36 ? 'none' : 'auto'));

  // Phase 2 Full-bleed Cinema Reveal (appears once portal fills the screen)
  const phase2Opacity = useTransform(smoothScroll, [0.44, 0.64, 0.9, 1], [0, 1, 1, 0.85]);
  const phase2Y = useTransform(smoothScroll, [0.44, 0.66], ['26px', '0px']);
  const phase2Scale = useTransform(smoothScroll, [0.44, 0.72], [0.96, 1]);
  const phase2Pointer = useTransform(smoothScroll, (v) => (v > 0.46 ? 'auto' : 'none'));

  // Interactive 3D mouse tilt on initial floating portal
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springTiltX = useSpring(tiltX, { stiffness: 130, damping: 22 });
  const springTiltY = useSpring(tiltY, { stiffness: 130, damping: 22 });
  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(50);
  const smoothCursorX = useSpring(cursorX, { stiffness: 120, damping: 24 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 120, damping: 24 });

  // Fade out 3D tilt smoothly as portal locks into full screen
  const activeRotateX = useTransform(
    [springTiltX, smoothScroll],
    ([rx, s]) => (rx as number) * Math.max(0, 1 - (s as number) * 2.2)
  );
  const activeRotateY = useTransform(
    [springTiltY, smoothScroll],
    ([ry, s]) => (ry as number) * Math.max(0, 1 - (s as number) * 2.2)
  );

  const portalBorderColor = useMotionTemplate`rgba(201, 155, 99, ${portalBorderOpacity})`;
  const spotlightOverlay = useMotionTemplate`radial-gradient(640px circle at ${smoothCursorX}% ${smoothCursorY}%, rgba(255, 236, 200, 0.16), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1
    cursorX.set(nx * 100);
    cursorY.set(ny * 100);
    tiltY.set((nx - 0.5) * 7);
    tiltX.set((0.5 - ny) * 5.5);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="inicio"
      ref={trackRef}
      className="relative h-[195svh] bg-[#090706]"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center perspective-stage"
      >
        {/* STUDIO AMBIENT BACKDROP + ETERNA LAYERED MONUMENTAL TYPOGRAPHY */}
        <motion.div
          style={{ opacity: backdropOpacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none overflow-hidden"
        >
          {/* Warm studio radial halo behind floating card */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] h-[68vh] rounded-full bg-gradient-to-tr from-[#C8332B]/18 via-[#C99B63]/14 to-transparent blur-[110px]" />

          {/* Stacked kinetic outline typography behind the portal */}
          <motion.div
            style={{ x: rowTopX }}
            className="font-serif font-semibold uppercase text-[17vw] leading-[0.82] tracking-[-0.04em] text-outline-ivory whitespace-nowrap opacity-70"
          >
            REVESCORD
          </motion.div>
          <motion.div
            style={{ x: rowMidX }}
            className="font-serif italic font-light uppercase text-[16vw] leading-[0.82] tracking-[-0.03em] text-outline-gold whitespace-nowrap opacity-80"
          >
            PARQUET &amp; MADERA
          </motion.div>
          <motion.div
            style={{ x: rowBotX }}
            className="font-serif font-semibold uppercase text-[17vw] leading-[0.82] tracking-[-0.04em] text-outline-ivory whitespace-nowrap opacity-65"
          >
            CÓRDOBA
          </motion.div>

          {/* Glowing 3D Studio Pedestal Floor Ring under floating card */}
          <div className="absolute bottom-[4.5vh] left-1/2 -translate-x-1/2 w-[68vw] max-w-4xl h-14 rounded-[100%] bg-gradient-to-r from-transparent via-[#C99B63]/28 to-transparent blur-xl" />
          <div className="absolute bottom-[6vh] left-1/2 -translate-x-1/2 w-[48vw] max-w-2xl h-[1.5px] bg-gradient-to-r from-transparent via-[#E2C193]/55 to-transparent" />
        </motion.div>

        {/* FLOATING 3D PORTAL -> EXPANDING TO FULL-BLEED CINEMA */}
        <motion.div
          style={{
            scale: portalScale,
            borderRadius: portalRadius,
            rotateX: activeRotateX,
            rotateY: activeRotateY,
            borderColor: portalBorderColor,
          }}
          className="relative z-10 w-full h-full overflow-hidden border shadow-[0_40px_120px_rgba(0,0,0,0.88)] will-change-transform bg-[#0E0B09]"
        >
          {/* High-res Parquet Architecture Photo with counter-zoom */}
          <motion.img
            src="/images/hero-parquet.jpg"
            alt="Piso parquet espiga de roble miel por RevesCord en Córdoba"
            style={{ scale: innerImgScale }}
            className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.62] contrast-[1.06] will-change-transform"
          />

          {/* Interactive cursor studio light reflection */}
          <motion.div
            style={{ background: spotlightOverlay }}
            className="pointer-events-none absolute inset-0 mix-blend-screen"
          />

          {/* Sculpted vignettes */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0B09]/92 via-[#0E0B09]/56 to-[#0E0B09]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B09]/95 via-transparent to-[#0E0B09]/60" />

          {/* PHASE 1: INITIAL EDITORIAL HERO COPY & DIRECT CTAs */}
          <motion.div
            style={{
              opacity: phase1Opacity,
              y: phase1Y,
              pointerEvents: phase1Pointer,
            }}
            className="absolute inset-0 z-20 flex items-center"
          >
            <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 pt-14">
              <div className="max-w-3xl">
                <h1 className="font-serif text-[2.7rem] sm:text-6xl lg:text-[5.35rem] leading-[0.97] tracking-[-0.025em] text-[#F6F1E9]">
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    >
                      La marca del
                    </motion.span>
                  </span>
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block italic font-light text-[#E2C193]"
                      initial={{ y: '108%' }}
                      animate={{ y: '0%' }}
                      transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      parquet{' '}
                      <span className="not-italic font-normal text-[#F6F1E9]">en Córdoba.</span>
                    </motion.span>
                  </span>
                </h1>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.52 }}
                  className="mt-6 sm:mt-7 flex items-start gap-5 max-w-2xl"
                >
                  <motion.div
                    initial={{ scaleX: 0, transformOrigin: 'left' }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.62 }}
                    className="hidden sm:block mt-3 h-[2px] w-12 shrink-0 bg-[#C8332B]"
                  />
                  <p className="text-base sm:text-lg leading-relaxed text-[#F6F1E9]/84 font-light">
                    Venta, colocación y restauración artesanal de{' '}
                    <strong className="font-semibold text-[#F6F1E9]">
                      parquet, entablonados, pisos vinílicos SPC y flotantes
                    </strong>
                    . Pulido e hidrolaqueado{' '}
                    <strong className="font-semibold text-[#E2C193]">sin polvillo</strong> y
                    distribución oficial <strong className="font-semibold text-[#F6F1E9]">Kekol</strong>.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.68 }}
                  className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3.5 sm:gap-4"
                >
                  <a
                    href={buildWhatsAppLink(
                      'Hola RevesCord! Estuve viendo su página web y quiero hacerles una consulta directa.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#C8332B] px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold tracking-wide text-[#F6F1E9] shadow-[0_14px_40px_rgba(200,51,43,0.45)] transition-all hover:bg-[#E0443B] hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Consultá Directo por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="#showroom"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-[#F6F1E9]/25 bg-[#17120E]/70 px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-medium text-[#F6F1E9] backdrop-blur-md transition-all hover:border-[#C99B63] hover:bg-[#17120E]/92"
                  >
                    <MapPin className="w-4 h-4 text-[#C99B63]" />
                    <span>Acercate al Local · Libertad 194</span>
                    <ArrowDownRight className="w-4 h-4 text-[#C99B63] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                  </a>
                </motion.div>
              </div>
            </div>

            {/* Bottom scroll invitation indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#F6F1E9]/60"
            >
              <span className="text-[11px] uppercase tracking-[0.22em] font-medium">
                Deslizá para expandir
              </span>
              <div className="w-[1px] h-8 bg-[#F6F1E9]/20 overflow-hidden">
                <motion.div
                  className="w-full h-1/2 bg-[#E2C193]"
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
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
            className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
          >
            <div className="max-w-4xl mx-auto">
              <div className="font-serif uppercase text-4xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight select-none">
                <span className="block text-outline-ivory">NOBLEZA EN CADA VETA</span>
                <span className="block text-[#F6F1E9] mt-1">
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
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-7 py-3.5 text-sm font-semibold text-[#F6F1E9] shadow-[0_14px_38px_rgba(200,51,43,0.45)] transition-all"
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
