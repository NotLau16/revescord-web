import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import { BUSINESS, KEKOL_LINES, buildWhatsAppLink } from '../data/revescord';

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
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle warm radial studio backlight */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full bg-[#C8332B]/10 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Animated Metrics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {[
            {
              num: <AnimatedStat value={41} prefix="+" />,
              label: 'Años de trayectoria',
              sub: 'Liderados por César Grillo en Córdoba',
            },
            {
              num: <AnimatedStat value={0} suffix="%" />,
              label: 'Polvillo en obra',
              sub: 'Máquinas con aspiración integrada',
            },
            {
              num: <AnimatedStat value={4.2} suffix="★" decimals={1} />,
              label: 'Calificación Google',
              sub: `${BUSINESS.googleReviewsCount} reseñas de clientes reales`,
            },
            {
              num: <AnimatedStat value={100} suffix="%" />,
              label: 'Respaldo oficial Kekol',
              sub: 'Venta a particulares y colocadores',
            },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="rounded-3xl border border-[#F6F1E9]/10 bg-[#15100D]/90 p-6 sm:p-7"
            >
              <div className="font-serif text-4xl sm:text-5xl text-[#E2C193]">{stat.num}</div>
              <div className="mt-2 font-semibold text-sm sm:text-base text-[#F6F1E9]">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-[#F6F1E9]/55 leading-relaxed">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Kekol Official Distributor Spotlight */}
        <div className="grid lg:grid-cols-12 gap-10 items-center rounded-[2rem] border border-[#C99B63]/28 bg-gradient-to-br from-[#19130F] via-[#120E0B] to-[#1A120E] p-7 sm:p-11 lg:p-14 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 architectural-grid opacity-40" />

          <div className="lg:col-span-5 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C8332B]/18 border border-[#C8332B]/40 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E0443B] mb-6">
              <Award className="w-3.5 h-3.5" />
              Distribuidores Oficiales en Córdoba
            </div>

            <div className="flex items-center gap-4">
              <div className="font-sans font-black tracking-tight text-4xl sm:text-5xl text-[#F6F1E9]">
                KEKOL<span className="text-[#C8332B]">®</span>
              </div>
              {/* Rotating Official Seal Motion Graphic */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                className="w-14 h-14 shrink-0 hidden sm:flex items-center justify-center"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <path
                      id="sealCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text fill="#C99B63" fontSize="9.5" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="600" letterSpacing="2">
                    <textPath href="#sealCircle">OFICIAL • CÓRDOBA • REVESCORD •</textPath>
                  </text>
                </svg>
              </motion.div>
            </div>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F6F1E9]/76">
              Trabajamos y comercializamos toda la línea profesional{' '}
              <strong className="text-[#F6F1E9]">Kekol</strong>: adhesivos de alto agarre,
              hidrolacas al agua, plastificantes poliuretánicos y productos de mantenimiento diario.
              Asesoramiento técnico directo para particulares, estudios de arquitectura y
              colocadores.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Quiero consultar stock y asesoramiento directo sobre insumos oficiales KEKOL.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F1E9] transition-all"
              >
                Consultar Insumos Kekol
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F6F1E9]/15 px-4 py-3 text-xs font-mono text-[#E2C193]">
                <ShieldCheck className="w-4 h-4 text-[#C8332B]" />
                Stock original en Libertad 194
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 relative z-10 grid sm:grid-cols-2 gap-4">
            {KEKOL_LINES.map((line, idx) => (
              <motion.div
                key={line.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-[#F6F1E9]/12 bg-[#0E0B09]/85 p-5 hover:border-[#C8332B]/55 transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-[#C8332B]">
                    {line.code}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C99B63] group-hover:scale-150 transition-transform" />
                </div>
                <h3 className="font-serif text-xl text-[#F6F1E9]">{line.name}</h3>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#C99B63]">
                  {line.type}
                </div>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#F6F1E9]/68">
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
