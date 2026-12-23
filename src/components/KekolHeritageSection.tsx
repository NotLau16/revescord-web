import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { KEKOL_LINES, buildWhatsAppLink } from '../data/revescord';

function AnimatedStat({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(eased * value);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
}

export function KekolHeritageSection() {
  return (
    <section
      id="kekol"
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-16 sm:py-24 overflow-hidden"
    >
      {/* Subtle warm radial studio backlight */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#C8332B]/10 blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Compact Animated Metrics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-8 sm:mb-12">
          {[
            {
              num: <AnimatedStat value={41} prefix="+" />,
              label: 'Años de trayectoria',
            },
            {
              num: <AnimatedStat value={0} suffix="%" />,
              label: 'Polvillo en obra',
            },
            {
              num: <AnimatedStat value={4.2} suffix="★" decimals={1} />,
              label: 'Calificación Google',
            },
            {
              num: <AnimatedStat value={100} suffix="%" />,
              label: 'Respaldo oficial Kekol',
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rounded-2xl sm:rounded-3xl border border-[#F6F1E9]/10 bg-[#15100D]/90 p-4 sm:p-6"
            >
              <div className="font-serif text-3xl sm:text-5xl text-[#E2C193]">{stat.num}</div>
              <div className="mt-1 sm:mt-2 font-medium text-xs sm:text-sm text-[#F6F1E9]/88">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Kekol Official Distributor Spotlight */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-[1.75rem] sm:rounded-[2rem] border border-[#C99B63]/28 bg-gradient-to-br from-[#19130F] via-[#120E0B] to-[#1A120E] p-5 sm:p-9 lg:p-12 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 architectural-grid opacity-40" />

          <div className="lg:col-span-5 relative z-10">
            <div className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C8332B]/18 border border-[#C8332B]/40 px-3.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E0443B] mb-4">
              <Award className="w-3.5 h-3.5 shrink-0" />
              Distribuidor Oficial Córdoba
            </div>

            <div className="flex items-center gap-3">
              <div className="font-sans font-black tracking-tight text-3xl sm:text-5xl text-[#F6F1E9]">
                KEKOL<span className="text-[#C8332B]">®</span>
              </div>
              {/* Rotating Official Seal Motion Graphic */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 shrink-0 hidden sm:flex items-center justify-center"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="sealCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#C99B63"
                    fontSize="9.5"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    fontWeight="600"
                    letterSpacing="2"
                  >
                    <textPath href="#sealCircle">OFICIAL • CÓRDOBA • REVESCORD •</textPath>
                  </text>
                </svg>
              </motion.div>
            </div>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#F6F1E9]/76">
              Toda la línea profesional <strong className="text-[#F6F1E9]">Kekol</strong>:
              adhesivos, hidrolacas, plastificantes y mantenimiento para particulares y colocadores.
            </p>

            <div className="mt-5">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Quiero consultar stock y asesoramiento directo sobre insumos oficiales KEKOL.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-5 py-3 text-xs sm:text-sm font-semibold text-[#F6F1E9] transition-colors"
              >
                Consultar Insumos Kekol
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative z-10 grid grid-cols-2 gap-2.5 sm:gap-4">
            {KEKOL_LINES.map((line, idx) => (
              <motion.div
                key={line.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-2xl border border-[#F6F1E9]/12 bg-[#0E0B09]/85 p-3.5 sm:p-5 hover:border-[#C8332B]/55 transition-colors"
              >
                <div className="flex items-center justify-between mb-1.5 sm:mb-2.5">
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#C8332B]">
                    {line.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C99B63]" />
                </div>
                <h3 className="font-serif text-base sm:text-xl text-[#F6F1E9] leading-snug">
                  {line.name}
                </h3>
                <div className="mt-1 text-[9.5px] sm:text-[10px] uppercase tracking-wider text-[#C99B63]">
                  {line.type}
                </div>
                <p className="hidden sm:block mt-2 text-xs leading-relaxed text-[#F6F1E9]/68">
                  {line.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
