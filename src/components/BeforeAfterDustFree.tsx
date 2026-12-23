import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { RESTORATION_STEPS, buildWhatsAppLink } from '../data/revescord';

export function BeforeAfterDustFree() {
  const [sliderPos, setSliderPos] = useState(54);
  const [isDragging, setIsDragging] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(1);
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
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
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
              className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(26,20,16,0.22)] border border-[#1A1410]/12 select-none bg-[#17120E]"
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

              {/* Labels (compact on mobile so they NEVER overlap, full editorial text on desktop) */}
              <div
                className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-30 whitespace-nowrap rounded-full bg-[#1A1410]/85 backdrop-blur-md px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F6F1E9] border border-[#F6F1E9]/15 transition-opacity duration-200"
                style={{ opacity: sliderPos > 22 ? 1 : 0 }}
              >
                <span className="sm:hidden">Antes</span>
                <span className="hidden sm:inline">Antes · Desgastado</span>
              </div>
              <div
                className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-30 whitespace-nowrap rounded-full bg-[#C8332B]/92 backdrop-blur-md px-3 py-1 sm:px-3.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F6F1E9] shadow-lg flex items-center gap-1.5 transition-opacity duration-200"
                style={{ opacity: sliderPos < 78 ? 1 : 0 }}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span className="sm:hidden">Después</span>
                <span className="hidden sm:inline">Después · Hidrolaqueado</span>
              </div>

              {/* Animated Divider Line & Interactive Center Handle (ONLY handle captures drag) */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 transition-[left] ease-out"
                style={{
                  left: `${sliderPos}%`,
                  transitionDuration: isDragging ? '0ms' : '420ms',
                }}
              >
                <div className="absolute inset-y-0 -left-[1.5px] w-[3px] bg-[#F6F1E9] shadow-[0_0_20px_rgba(0,0,0,0.65)]" />
                <button
                  type="button"
                  aria-label="Arrastrar para comparar Antes y Después"
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setIsDragging(true);
                    updatePosition(e.clientX);
                  }}
                  className="pointer-events-auto touch-none cursor-ew-resize absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center p-2 bg-transparent border-0 focus:outline-none"
                >
                  {/* Pulse ring */}
                  <motion.div
                    animate={{ scale: [1, 1.45, 1], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute w-14 h-14 rounded-full bg-[#C8332B]/40"
                  />
                  <motion.div
                    animate={{ scale: isDragging ? 1.1 : 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="relative w-14 h-14 rounded-full bg-[#C8332B] border-[3px] border-[#F6F1E9] text-[#F6F1E9] shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center"
                  >
                    {/* Custom rotary floor polisher machine icon */}
                    <svg
                      viewBox="0 0 36 36"
                      className="w-8 h-8"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      {/* Floor sheen baseline */}
                      <line
                        x1="5"
                        y1="28.5"
                        x2="31"
                        y2="28.5"
                        stroke="#F6F1E9"
                        strokeWidth="1.4"
                        strokeOpacity="0.45"
                        strokeLinecap="round"
                      />
                      {/* Rotating buffer / sanding pad at base */}
                      <motion.ellipse
                        cx="16"
                        cy="26.5"
                        rx="9"
                        ry="2"
                        stroke="#F6F1E9"
                        strokeWidth="1.6"
                        strokeDasharray="4 2.5"
                        animate={isDragging ? { strokeDashoffset: [0, -13] } : { strokeDashoffset: 0 }}
                        transition={{ duration: 0.35, repeat: isDragging ? Infinity : 0, ease: 'linear' }}
                      />
                      {/* Lower deck shroud */}
                      <path
                        d="M7.5 24.5C7.5 22.8 11.3 21.8 16 21.8C20.7 21.8 24.5 22.8 24.5 24.5V25.5H7.5V24.5Z"
                        fill="#F6F1E9"
                      />
                      {/* Vertical motor housing dome */}
                      <rect x="11.5" y="15.5" width="9" height="6.5" rx="2.5" fill="#F6F1E9" />
                      {/* Motor cooling vents */}
                      <line x1="13.8" y1="18" x2="18.2" y2="18" stroke="#C8332B" strokeWidth="1.1" strokeLinecap="round" />
                      <line x1="13.8" y1="20" x2="18.2" y2="20" stroke="#C8332B" strokeWidth="1.1" strokeLinecap="round" />
                      {/* Ergonomic angled steel shaft */}
                      <path
                        d="M19.5 18.5L26 8.5"
                        stroke="#F6F1E9"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                      />
                      {/* T-bar operator grip handle */}
                      <path
                        d="M23 7.8L29.2 9.4"
                        stroke="#F6F1E9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      {/* Small rear transport wheel */}
                      <circle cx="22.8" cy="24.2" r="2" fill="#C8332B" stroke="#F6F1E9" strokeWidth="1.4" />
                    </svg>
                  </motion.div>
                </button>
              </div>

              {/* Bottom Drag Hint (z-30 so divider never cuts through text) */}
              <div className="pointer-events-none absolute bottom-4 inset-x-4 z-30 flex items-center justify-between">
                <span className="rounded-full bg-[#0E0B09]/72 backdrop-blur-md px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-mono text-[#F6F1E9]/90 whitespace-nowrap">
                  <span className="sm:hidden">Deslizá para comparar</span>
                  <span className="hidden sm:inline">Deslizá para comparar la transformación</span>
                </span>
                <span className="hidden sm:inline-block rounded-full bg-[#0E0B09]/72 backdrop-blur-md px-3 py-1.5 text-[11px] font-mono text-[#E2C193] tabular-nums">
                  {Math.round(sliderPos)}% / {Math.round(100 - sliderPos)}%
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 4-Step Restoration Process Timeline */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-6">
            {/* Interactive 4-Step Process Accordion / Cards */}
            <div className="space-y-2.5">
              {RESTORATION_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep((prev) => (prev === idx ? null : idx))}
                    aria-expanded={isActive}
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
              className="inline-flex items-center justify-center rounded-full bg-[#1A1410] hover:bg-[#C8332B] text-[#F6F1E9] px-6 py-4 text-sm font-semibold transition-colors shadow-lg"
            >
              Solicitar Diagnóstico Sin Polvillo por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
