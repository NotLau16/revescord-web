import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Sparkles, SunMedium } from 'lucide-react';
import { FINISH_OPTIONS, buildWhatsAppLink } from '../data/revescord';

export function FinishSimulator() {
  const [selectedIdx, setSelectedIdx] = useState(1);
  const current = FINISH_OPTIONS[selectedIdx];
  const boardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(42);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });

  const sheenBg = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(255, 245, 224, ${current.specularOpacity}), rgba(255, 232, 194, ${current.specularOpacity * 0.35}) 38%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="acabados"
      className="relative bg-[#15100D] text-[#F6F1E9] py-24 sm:py-32 border-t border-[#F6F1E9]/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-4">
            <SunMedium className="w-4 h-4 text-[#C8332B]" />
            Laboratorio Interactivo de Acabados
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight">
            ¿Hidrolaqueado o plastificado?{' '}
            <span className="italic font-light text-[#E2C193]">Probá la luz sobre la madera.</span>
          </h2>
          <p className="mt-4 text-base text-[#F6F1E9]/72 leading-relaxed">
            Mové el cursor sobre la muestra de roble para simular cómo refleja la luz natural según
            el tratamiento superficial que elijas con insumos oficiales Kekol.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Specular Wood Stage */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div
              ref={boardRef}
              onPointerMove={handlePointerMove}
              className="relative aspect-[16/11] rounded-3xl overflow-hidden border border-[#C99B63]/30 shadow-[0_28px_80px_rgba(0,0,0,0.65)] group cursor-crosshair"
            >
              {/* Wood Surface Photo with dynamic finish warmth */}
              <motion.img
                key={current.id}
                src="/images/after-floor.jpg"
                alt={current.name}
                initial={{ opacity: 0.7, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{ filter: current.warmthFilter }}
                className="w-full h-full object-cover"
              />

              {/* Interactive cursor-tracking specular sheen */}
              <motion.div
                style={{ background: sheenBg }}
                className="pointer-events-none absolute inset-0 mix-blend-screen"
              />

              {/* Ambient moving architectural light beam */}
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.2 }}
                style={{ opacity: current.sheenLevel * 0.55 }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-24 bg-gradient-to-r from-transparent via-[#FFF7E6]/65 to-transparent mix-blend-overlay"
              />

              {/* Gloss HUD Overlay */}
              <div className="pointer-events-none absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                <div className="rounded-full bg-[#0E0B09]/80 backdrop-blur-md border border-[#F6F1E9]/15 px-3.5 py-1.5 font-mono text-[11px] text-[#E2C193]">
                  {current.badge}
                </div>
                <div className="rounded-full bg-[#0E0B09]/80 backdrop-blur-md border border-[#F6F1E9]/15 px-3.5 py-1.5 font-mono text-[11px] text-[#F6F1E9] tabular-nums">
                  Índice de Brillo: {Math.round(current.sheenLevel * 100)}° GU
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between">
                <div className="rounded-2xl bg-[#0E0B09]/80 backdrop-blur-md border border-[#F6F1E9]/12 px-4 py-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C99B63]">
                    Sistema Recomendado
                  </div>
                  <div className="text-sm font-semibold text-[#F6F1E9]">{current.kekolMatch}</div>
                </div>

                <div className="hidden sm:flex items-center gap-2 rounded-full bg-[#0E0B09]/75 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] text-[#F6F1E9]/75">
                  <Sparkles className="w-3 h-3 text-[#C8332B]" />
                  Mové el cursor sobre la madera
                </div>
              </div>
            </div>

            {/* Finish Selector Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {FINISH_OPTIONS.map((opt, idx) => {
                const active = selectedIdx === idx;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`relative rounded-2xl p-3.5 text-left border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#C8332B] border-[#E0443B] text-[#F6F1E9] shadow-[0_10px_28px_rgba(200,51,43,0.38)]'
                        : 'bg-[#0E0B09] border-[#F6F1E9]/12 text-[#F6F1E9]/72 hover:border-[#C99B63]/45 hover:text-[#F6F1E9]'
                    }`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                      0{idx + 1}
                    </div>
                    <div className="mt-1 text-xs sm:text-[13px] font-semibold leading-tight">
                      {opt.name}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Animated Technical Readout Panel */}
          <div className="lg:col-span-5 rounded-3xl border border-[#F6F1E9]/12 bg-[#0E0B09] p-6 sm:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8332B]">
                  Análisis Técnico del Acabado
                </span>
                <h3 className="mt-2 font-serif text-3xl text-[#F6F1E9]">{current.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F1E9]/74">
                  {current.description}
                </p>

                {/* Animated Meter Bars */}
                <div className="mt-6 space-y-4">
                  {[
                    { label: 'Nivel de Brillo / Reflejo', pct: Math.round(current.sheenLevel * 100) },
                    {
                      label: 'Naturalidad Visual de Veta',
                      pct: current.id === 'hidro-mate' ? 98 : current.id === 'hidro-satinado' ? 88 : current.id === 'encerado' ? 92 : 68,
                    },
                    {
                      label: 'Dureza al Tránsito Diario',
                      pct: current.id === 'plastificado' ? 97 : current.id === 'hidro-satinado' ? 91 : current.id === 'hidro-mate' ? 89 : 74,
                    },
                  ].map((meter) => (
                    <div key={meter.label}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-[#F6F1E9]/75">{meter.label}</span>
                        <span className="font-mono text-[#E2C193] tabular-nums">{meter.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[#F6F1E9]/10 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${meter.pct}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-gradient-to-r from-[#C8332B] to-[#C99B63]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Specs Matrix */}
                <div className="mt-6 grid grid-cols-1 gap-2.5">
                  <div className="flex items-center justify-between py-2.5 border-b border-[#F6F1E9]/10 text-xs sm:text-sm">
                    <span className="text-[#F6F1E9]/55">Olor en obra</span>
                    <span className="font-medium text-[#F6F1E9]">{current.odor}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-[#F6F1E9]/10 text-xs sm:text-sm">
                    <span className="text-[#F6F1E9]/55">Tiempo de secado</span>
                    <span className="font-medium text-[#F6F1E9]">{current.drying}</span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-[#F6F1E9]/10 text-xs sm:text-sm">
                    <span className="text-[#F6F1E9]/55">Ideal para</span>
                    <span className="font-medium text-[#E2C193] text-right max-w-[60%]">
                      {current.idealFor}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href={buildWhatsAppLink(
                `Hola RevesCord! Estuve viendo el laboratorio de acabados en la web y me interesa asesorarme sobre "${current.name}" (${current.kekolMatch}). ¿Podemos conversarlo?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-4 text-sm font-semibold text-[#F6F1E9] transition-colors"
            >
              Consultar por {current.name.split(' ')[0]} vía WhatsApp
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
