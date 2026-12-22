import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowLeftRight, CheckCircle2, Sparkles } from 'lucide-react';
import { RESTORATION_STEPS, buildWhatsAppLink } from '../data/revescord';

export function BeforeAfterDustFree() {
  const [sliderPos, setSliderPos] = useState(54);
  const [isDragging, setIsDragging] = useState(false);
  const [activeStep, setActiveStep] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.25 });
  const hasSwept = useRef(false);

  // Subtle demo sweep when user scrolls to section so they immediately see the Before/After magic
  useEffect(() => {
    if (!inView || hasSwept.current) return;
    hasSwept.current = true;
    const t1 = window.setTimeout(() => setSliderPos(24), 450);
    const t2 = window.setTimeout(() => setSliderPos(72), 1150);
    const t3 = window.setTimeout(() => setSliderPos(50), 1850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [inView]);

  const updatePosition = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => updatePosition(e.clientX);
    const onUp = () => setIsDragging(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isDragging, updatePosition]);

  return (
    <section
      id="sin-polvillo"
      ref={sectionRef}
      className="relative bg-[#F6F1E9] text-[#1A1410] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid-light opacity-75" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.03] tracking-tight text-[#1A1410]"
            >
              Restauración y pulido{' '}
              <span className="italic font-light text-[#C8332B]">100% sin polvillo.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-base leading-relaxed text-[#52463C]">
              Incorporamos maquinaria moderna con aspiración integrada para devolverle la vida a tu
              parquet antiguo —incluso si estuvo años debajo de una alfombra— sin nube de polvo, más
              rápido y con prolijidad de estudio.
            </p>
          </motion.div>
        </div>

        {/* Main Interactive Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Draggable Before / After Stage */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7 flex flex-col"
          >
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                updatePosition(e.clientX);
              }}
              className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(26,20,16,0.22)] border border-[#1A1410]/12 cursor-ew-resize select-none touch-none bg-[#17120E]"
            >
              {/* AFTER Layer (full base) */}
              <img
                src="/images/after-floor.jpg"
                alt="Parquet restaurado e hidrolaqueado por RevesCord"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* BEFORE Layer (clipped smoothly via clip-path) */}
              <div
                className="absolute inset-0 transition-[clip-path] ease-out"
                style={{
                  transitionDuration: isDragging ? '0ms' : '420ms',
                  clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                }}
              >
                <img
                  src="/images/before-floor.jpg"
                  alt="Parquet antiguo desgastado antes de pulir"
                  draggable={false}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1A1410]/12" />
              </div>

              {/* Labels (z-30 & smart fade when divider approaches) */}
              <div
                className="pointer-events-none absolute top-4 left-4 z-30 rounded-full bg-[#1A1410]/85 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F6F1E9] border border-[#F6F1E9]/15 transition-opacity duration-200"
                style={{ opacity: sliderPos > 24 ? 1 : 0 }}
              >
                Antes · Desgastado
              </div>
              <div
                className="pointer-events-none absolute top-4 right-4 z-30 rounded-full bg-[#C8332B]/92 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F6F1E9] shadow-lg flex items-center gap-1.5 transition-opacity duration-200"
                style={{ opacity: sliderPos < 76 ? 1 : 0 }}
              >
                <Sparkles className="w-3 h-3" />
                Después · Hidrolaqueado
              </div>

              {/* Animated Divider Line & Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 transition-[left] ease-out"
                style={{
                  left: `${sliderPos}%`,
                  transitionDuration: isDragging ? '0ms' : '420ms',
                }}
              >
                <div className="absolute inset-y-0 -left-[1.5px] w-[3px] bg-[#F6F1E9] shadow-[0_0_20px_rgba(0,0,0,0.65)]" />
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center">
                  {/* Pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.45, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute w-14 h-14 rounded-full bg-[#C8332B]/40"
                  />
                  <div className="relative w-12 h-12 rounded-full bg-[#C8332B] border-[3px] border-[#F6F1E9] text-[#F6F1E9] shadow-[0_8px_28px_rgba(0,0,0,0.45)] flex items-center justify-center">
                    <ArrowLeftRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Bottom Drag Hint (z-30 so divider never cuts through text) */}
              <div className="pointer-events-none absolute bottom-4 inset-x-4 z-30 flex items-center justify-between">
                <span className="rounded-full bg-[#0E0B09]/72 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-mono text-[#F6F1E9]/90">
                  Deslizá para comparar la transformación
                </span>
                <span className="hidden sm:inline-block rounded-full bg-[#0E0B09]/72 backdrop-blur-md px-3 py-1.5 text-[11px] font-mono text-[#E2C193] tabular-nums">
                  {Math.round(sliderPos)}% / {Math.round(100 - sliderPos)}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Photorealistic Dust-Free Machine Card + 4-Step Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Editorial Card: Dust-Free Vacuum Extraction Machine */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="rounded-3xl bg-[#140F0C] text-[#F6F1E9] p-5 sm:p-6 border border-[#1A1410]/15 shadow-xl overflow-hidden relative group"
            >
              <div className="mb-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C99B63] font-medium">
                  Sistema de Aspiración Activa
                </div>
                <div className="font-serif text-xl sm:text-2xl text-[#F6F1E9] mt-0.5">
                  Pulido Limpio · 0% Nube de Polvo
                </div>
              </div>

              {/* Photorealistic Dust-Free Sander Photo with visible cinematic motion graphics */}
              <div className="relative aspect-[16/10] rounded-2xl bg-[#0E0B09] border border-[#F6F1E9]/10 overflow-hidden">
                {/* Gliding camera pan + zoom across the real photo */}
                <motion.img
                  src="/images/dust-free-sander.jpg"
                  alt="Pulidora profesional con aspiración ciclónica sin polvillo sobre parquet espiga"
                  className="w-full h-full object-cover"
                  animate={{
                    scale: [1.08, 1.16, 1.08],
                    x: ['-2.5%', '2.5%', '-2.5%'],
                  }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Animated polishing sheen beam sweeping continuously across the parquet */}
                <motion.div
                  className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-18 bg-gradient-to-r from-transparent via-[#FFE9C2]/32 to-transparent mix-blend-screen"
                  animate={{ x: ['-120%', '340%'] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.4 }}
                />

                {/* Fine golden laser inspection line scanning horizontally */}
                <motion.div
                  className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#E2C193]/85 to-transparent shadow-[0_0_16px_rgba(226,193,147,0.85)]"
                  animate={{ left: ['4%', '96%', '4%'] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* Subtle atmospheric captured micro-particles drawn up toward the extractor */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {[
                    { left: '28%', delay: 0, dur: 2.2, dx: 14 },
                    { left: '34%', delay: 0.45, dur: 1.9, dx: 10 },
                    { left: '41%', delay: 0.9, dur: 2.4, dx: 18 },
                    { left: '48%', delay: 0.25, dur: 2.0, dx: 6 },
                    { left: '54%', delay: 1.1, dur: 2.3, dx: -10 },
                    { left: '61%', delay: 0.65, dur: 2.1, dx: -16 },
                    { left: '67%', delay: 1.35, dur: 1.85, dx: -12 },
                  ].map((pt, idx) => (
                    <motion.span
                      key={idx}
                      style={{ left: pt.left, bottom: '18%' }}
                      className="absolute w-1 h-1 rounded-full bg-[#FFE9C2] shadow-[0_0_8px_rgba(255,233,194,0.9)]"
                      animate={{
                        y: [0, -86],
                        x: [0, pt.dx],
                        opacity: [0, 0.9, 0],
                        scale: [0.5, 1.15, 0.3],
                      }}
                      transition={{
                        duration: pt.dur,
                        repeat: Infinity,
                        delay: pt.delay,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
                </div>

                {/* Readability gradient + animated active extraction progress line */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0B09]/85 via-transparent to-[#0E0B09]/15" />
                <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between text-[11px] font-medium text-[#F6F1E9]/95">
                  <span className="inline-flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                    </span>
                    Aspiración ciclónica directa
                  </span>
                  <span className="text-[#E2C193]">Ambientes protegidos</span>
                </div>

                {/* Bottom continuous suction airflow shimmer bar */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[#F6F1E9]/10 overflow-hidden">
                  <motion.div
                    className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#C8332B] to-[#E2C193]"
                    animate={{ x: ['-100%', '220%'] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Interactive 4-Step Process Accordion / Cards */}
            <div className="space-y-2.5">
              {RESTORATION_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all cursor-pointer relative overflow-hidden ${
                      isActive
                        ? 'bg-[#1A1410] text-[#F6F1E9] border-[#1A1410] shadow-lg'
                        : 'bg-[#EBE3D6]/75 hover:bg-[#EBE3D6] text-[#1A1410] border-[#1A1410]/10'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeStepBar"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-[#C8332B]"
                      />
                    )}
                    <div className="flex items-center justify-between gap-3 pl-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isActive ? 'text-[#C8332B]' : 'text-[#6A5D52]'
                          }`}
                        >
                          {item.step}
                        </span>
                        <span className="font-semibold text-sm sm:text-[15px]">{item.title}</span>
                      </div>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0 ${
                          isActive
                            ? 'bg-[#C8332B]/20 text-[#E2C193]'
                            : 'bg-[#1A1410]/8 text-[#6A5D52]'
                        }`}
                      >
                        {item.metric}
                      </span>
                    </div>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-2.5 pl-9 pr-2 text-xs sm:text-sm leading-relaxed text-[#F6F1E9]/78"
                      >
                        {item.detail}
                      </motion.p>
                    )}
                  </button>
                );
              })}
            </div>

            <a
              href={buildWhatsAppLink(
                'Hola RevesCord! Quiero consultar por el servicio de Pulido SIN POLVILLO y restauración de mi piso de madera.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1A1410] hover:bg-[#C8332B] text-[#F6F1E9] px-6 py-4 text-sm font-semibold transition-colors shadow-lg"
            >
              <CheckCircle2 className="w-4 h-4 text-[#E2C193]" />
              Solicitar Diagnóstico Sin Polvillo por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
