import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Award, MapPin, MessageCircle, Sparkles, Star } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/revescord';

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const wireframeRotate = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0E0B09] pt-28 pb-8 sm:pt-36 sm:pb-12"
    >
      {/* Parallax Full-Bleed Architectural Parquet Photography */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/images/hero-parquet.jpg"
          alt="Piso parquet de roble espiga restaurado por RevesCord en Córdoba"
          className="w-full h-full object-cover object-center brightness-[0.58] contrast-[1.06]"
        />
        {/* Sculpted editorial vignette for effortless legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0B09]/92 via-[#0E0B09]/62 to-[#0E0B09]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09] via-transparent to-[#0E0B09]/65" />
      </motion.div>

      {/* Motion Graphic Architectural SVG Blueprint Overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        {/* Animated Herringbone Wireframe Crest (top-right subtle kinetic geometry) */}
        <motion.svg
          style={{ rotate: wireframeRotate }}
          viewBox="0 0 420 420"
          fill="none"
          className="hidden md:block absolute -right-12 top-24 w-[380px] lg:w-[460px] opacity-25"
        >
          {/* Outer architectural drafting circle */}
          <motion.circle
            cx="210"
            cy="210"
            r="175"
            stroke="#C99B63"
            strokeWidth="0.75"
            strokeDasharray="4 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
          <motion.circle
            cx="210"
            cy="210"
            r="128"
            stroke="#C8332B"
            strokeWidth="0.9"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Interlocking herringbone parquet blueprint planks */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.path
              key={i}
              d={`M${115 + i * 26} ${145 + i * 18} L${195 + i * 26} ${105 + i * 18} L${215 + i * 26} ${125 + i * 18} L${135 + i * 26} ${165 + i * 18} Z`}
              stroke="#F6F1E9"
              strokeWidth="0.85"
              strokeOpacity="0.65"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.35 + i * 0.14 }}
            />
          ))}
          {/* Precision axis hairlines */}
          <motion.line
            x1="210"
            y1="12"
            x2="210"
            y2="408"
            stroke="#C99B63"
            strokeWidth="0.6"
            strokeOpacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />
          <motion.line
            x1="12"
            y1="210"
            x2="408"
            y2="210"
            stroke="#C99B63"
            strokeWidth="0.6"
            strokeOpacity="0.45"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
          />
        </motion.svg>

        {/* Left vertical millimeter ruler line */}
        <motion.div
          initial={{ scaleY: 0, transformOrigin: 'top' }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden xl:block absolute left-8 top-32 bottom-28 w-[1px] bg-gradient-to-b from-transparent via-[#C99B63]/35 to-transparent"
        />
      </div>

      {/* Main Editorial Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-8"
      >
        <div className="max-w-3xl">
          {/* Top Eyebrow Pills */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-wrap items-center gap-2.5 mb-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8332B]/50 bg-[#C8332B]/18 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#F6F1E9] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#E0443B]" />
              Nuevo · Pulido 100% Sin Polvillo
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C99B63]/30 bg-[#17120E]/70 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E2C193] backdrop-blur-md">
              Desde 1985 · +41 Años en Córdoba
            </span>
          </motion.div>

          {/* Masked Kinetic Display Headline */}
          <h1 className="font-serif text-[2.85rem] sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-[-0.025em] text-[#F6F1E9]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                La marca del
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic font-light text-[#E2C193]"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                parquet{' '}
                <span className="not-italic font-normal text-[#F6F1E9]">en Córdoba.</span>
              </motion.span>
            </span>
          </h1>

          {/* Precision crimson accent rule + subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-7 flex items-start gap-5 max-w-2xl"
          >
            <motion.div
              initial={{ scaleX: 0, transformOrigin: 'left' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="hidden sm:block mt-3 h-[2px] w-12 shrink-0 bg-[#C8332B]"
            />
            <p className="text-base sm:text-lg leading-relaxed text-[#F6F1E9]/82 font-light">
              Venta, colocación y restauración artesanal de{' '}
              <strong className="font-semibold text-[#F6F1E9]">
                parquet, entablonados, pisos vinílicos SPC y flotantes
              </strong>
              . Máquinas de última generación para pulido e hidrolaqueado{' '}
              <strong className="font-semibold text-[#E2C193]">sin polvillo</strong> y distribución
              oficial <strong className="font-semibold text-[#F6F1E9]">Kekol</strong>.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={buildWhatsAppLink(
                'Hola RevesCord! Estuve viendo su página web y quiero hacerles una consulta directa.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#C8332B] px-7 py-4 text-sm font-semibold tracking-wide text-[#F6F1E9] shadow-[0_14px_40px_rgba(200,51,43,0.42)] transition-all hover:bg-[#E0443B] hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Consultá Directo por WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#showroom"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#F6F1E9]/25 bg-[#17120E]/65 px-7 py-4 text-sm font-medium text-[#F6F1E9] backdrop-blur-md transition-all hover:border-[#C99B63] hover:bg-[#17120E]/90"
            >
              <MapPin className="w-4 h-4 text-[#C99B63]" />
              <span>Acercate al Local · Libertad 194</span>
              <ArrowDownRight className="w-4 h-4 text-[#C99B63] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Architectural Telemetry & Credibility Strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.85 }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-[#F6F1E9]/12 bg-[#140F0C]/75 p-4 sm:p-5 backdrop-blur-xl">
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-3 pr-2 hover:opacity-95"
          >
            <MapPin className="w-4 h-4 text-[#C8332B] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C99B63]">
                Showroom Centro
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F6F1E9] group-hover:text-[#E2C193] transition-colors">
                Libertad 194, Córdoba
              </div>
            </div>
          </a>

          <div className="flex items-start gap-3">
            <Award className="w-4 h-4 text-[#C99B63] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C99B63]">
                Insumos Oficiales
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F6F1E9]">
                Distribuidor Oficial Kekol
              </div>
            </div>
          </div>

          <a href="#resenas" className="group flex items-start gap-3">
            <Star className="w-4 h-4 text-[#C99B63] fill-[#C99B63] shrink-0 mt-0.5" />
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C99B63]">
                Google Maps
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F6F1E9] group-hover:text-[#E2C193] transition-colors">
                {BUSINESS.googleRating} ★ ({BUSINESS.googleReviewsCount} reseñas)
              </div>
            </div>
          </a>

          <div className="flex items-start gap-3 justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C99B63]">
                Atención Directa
              </div>
              <div className="text-xs sm:text-sm font-medium text-[#F6F1E9] tabular-nums">
                {BUSINESS.whatsappPrimary}
              </div>
            </div>
            <div className="hidden sm:flex flex-col items-end font-mono text-[9px] text-[#F6F1E9]/45">
              <span>31°24&apos;S</span>
              <span>64°10&apos;W</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
