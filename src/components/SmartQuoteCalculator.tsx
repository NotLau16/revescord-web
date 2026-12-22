import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/revescord';

interface LuxurySelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
}

function LuxurySelect({ label, value, options, onChange }: LuxurySelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C99B63] mb-2.5">
        {label}
      </span>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all cursor-pointer ${
          open
            ? 'border-[#C8332B] bg-[#1D1612] text-[#F6F1E9] shadow-[0_0_0_3px_rgba(200,51,43,0.18)]'
            : 'border-[#F6F1E9]/16 bg-[#17120E] text-[#F6F1E9] hover:border-[#C99B63]/55'
        }`}
      >
        <span className="truncate">{value}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.22 }}
          className="shrink-0 text-[#C99B63]"
        >
          <ChevronDown className="w-4 h-4" />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-40 mt-2 rounded-2xl border border-[#C99B63]/35 bg-[#16110E] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.88)] backdrop-blur-xl"
          >
            {options.map((opt) => {
              const selected = opt === value;
              return (
                <li key={opt} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#C8332B]/22 text-[#F6F1E9] font-semibold'
                        : 'text-[#F6F1E9]/82 hover:bg-[#F6F1E9]/8 hover:text-[#F6F1E9]'
                    }`}
                  >
                    <span className="leading-snug">{opt}</span>
                    {selected && <Check className="w-4 h-4 text-[#E0443B] shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const SERVICES = [
  {
    id: 'pulido-hidro',
    label: 'Pulido Sin Polvillo + Hidrolaqueado',
    daysPer40m2: 2,
    system: 'Pulido con aspiración integrada + Hidrolaca Kekol (mate o satinada)',
    badge: 'Sin polvo · Sin olor',
  },
  {
    id: 'pulido-plast',
    label: 'Pulido Sin Polvillo + Plastificado',
    daysPer40m2: 2.5,
    system: 'Pulido con aspiración integrada + Laca Poliuretánica Kekol',
    badge: 'Máxima dureza',
  },
  {
    id: 'vinilico',
    label: 'Colocación Piso Vinílico SPC / LVT',
    daysPer40m2: 1.5,
    system: 'Vinílico símil madera directo sobre cerámica + zócalos',
    badge: 'Sin escombros',
  },
  {
    id: 'flotante-escalera',
    label: 'Piso Flotante / Revestimiento Escalera',
    daysPer40m2: 2,
    system: 'Flotante AC4/AC5 + manta niveladora y perfilería a medida',
    badge: 'Alta precisión',
  },
  {
    id: 'parquet-nuevo',
    label: 'Venta y Colocación Parquet / Entablonado',
    daysPer40m2: 4,
    system: 'Madera estacionada + Adhesivo Kekol + pulido y acabado final',
    badge: 'Madera maciza',
  },
];

const SURFACES = [
  'Parquet existente desgastado',
  'Parquet debajo de alfombra',
  'Piso de cerámica / porcellanato',
  'Carpeta de cemento nueva',
  'Escalera de obra / cerámica',
];

const ZONES = [
  'Centro / Nueva Córdoba',
  'General Paz / Cofico / Alta Córdoba',
  'Cerro de las Rosas / Urca / Zona Norte',
  'Zona Sur / Jardín / Manantiales',
  'Villa Allende / Sierras Chicas / Interior',
];

function getAreaEquivalence(m2: number): string {
  if (m2 <= 25) return '1 ambiente (dormitorio, estudio o escritorio)';
  if (m2 <= 55) return 'Departamento chico o 2 ambientes';
  if (m2 <= 90) return 'Departamento amplio o planta baja';
  if (m2 <= 145) return 'Casa mediana (4 a 5 ambientes)';
  return 'Casa amplia, local comercial u obra';
}

export function SmartQuoteCalculator() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [m2, setM2] = useState(42);
  const [surface, setSurface] = useState(SURFACES[0]);
  const [zone, setZone] = useState(ZONES[0]);

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const estimate = useMemo(() => {
    const rawDays = Math.max(1, Math.ceil((m2 / 40) * selectedService.daysPer40m2));
    const maxDays = rawDays + 1;
    const approxSideA = Math.sqrt(m2 * 1.35);
    const approxSideB = m2 / approxSideA;
    const equivalence = getAreaEquivalence(m2);
    return {
      rawDays,
      maxDays,
      approxSideA: approxSideA.toFixed(1).replace('.', ','),
      approxSideB: approxSideB.toFixed(1).replace('.', ','),
      equivalence,
    };
  }, [m2, selectedService]);

  const whatsappMessage = `Hola RevesCord! Estuve viendo su web y quiero hacer una consulta directa sobre mi proyecto:
• Trabajo: ${selectedService.label}
• Superficie aprox.: ${m2} m² (${estimate.equivalence})
• Base actual: ${surface}
• Zona: ${zone}
¿Cuándo podemos conversarlo por acá o acercarme al local de Libertad 194?`;

  return (
    <section
      id="asesor"
      className="relative bg-[#15100D] text-[#F6F1E9] py-24 sm:py-32 border-t border-[#F6F1E9]/10 overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight">
            Contanos sobre tu piso y{' '}
            <span className="italic font-light text-[#E2C193]">hablalo directo con nosotros.</span>
          </h2>
          <p className="mt-4 text-base text-[#F6F1E9]/74 leading-relaxed">
            Elegí los datos aproximados de tu obra y envianos la consulta ya ordenada por WhatsApp,
            o acercate personalmente a nuestro local en{' '}
            <strong className="text-[#F6F1E9]">Libertad 194</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clean Symmetrical Selector Controls */}
          <div className="lg:col-span-7 rounded-3xl border border-[#F6F1E9]/12 bg-[#0E0B09]/92 p-6 sm:p-8 space-y-7">
            {/* Work Type (5 items cleanly balanced: 2x2 + 1 full-width) */}
            <div>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C99B63] mb-3">
                ¿Qué trabajo necesitás realizar?
              </span>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {SERVICES.map((srv, idx) => {
                  const active = srv.id === serviceId;
                  const isLastOdd = idx === SERVICES.length - 1;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setServiceId(srv.id)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      } ${
                        active
                          ? 'bg-[#C8332B]/18 border-[#C8332B] text-[#F6F1E9] shadow-[0_0_24px_rgba(200,51,43,0.2)]'
                          : 'bg-[#17120E]/70 border-[#F6F1E9]/10 text-[#F6F1E9]/76 hover:border-[#C99B63]/40'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-snug">{srv.label}</div>
                      <div className="mt-1.5 text-[11px] uppercase tracking-wider text-[#E2C193]">
                        {srv.badge}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider */}
            <div>
              <div className="flex items-end justify-between gap-4 mb-3">
                <label
                  htmlFor="m2-slider"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C99B63]"
                >
                  Superficie aproximada
                </label>
                <div className="font-serif text-3xl sm:text-4xl text-[#F6F1E9] tabular-nums leading-none">
                  {m2}{' '}
                  <span className="font-sans text-sm text-[#C8332B] font-semibold">m²</span>
                </div>
              </div>

              <input
                id="m2-slider"
                type="range"
                min={10}
                max={220}
                step={2}
                value={m2}
                onChange={(e) => setM2(Number(e.target.value))}
                className="w-full reves-range"
              />

              <div className="mt-2.5 flex justify-between text-[11px] text-[#F6F1E9]/50">
                <span>10 m²</span>
                <span>60 m²</span>
                <span>140 m²</span>
                <span>220 m²</span>
              </div>
            </div>

            {/* Base + Zone */}
            <div className="grid sm:grid-cols-2 gap-5">
              <LuxurySelect
                label="Estado / Base actual"
                value={surface}
                options={SURFACES}
                onChange={setSurface}
              />
              <LuxurySelect
                label="Zona en Córdoba"
                value={zone}
                options={ZONES}
                onChange={setZone}
              />
            </div>
          </div>

          {/* Right: Crystal-Clear WhatsApp Summary Card (anyone understands it in 1 second) */}
          <div className="lg:col-span-5 rounded-3xl border border-[#C99B63]/35 bg-gradient-to-b from-[#1B1410] to-[#0E0B09] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C99B63] mb-5">
              <MessageCircle className="w-4 h-4 text-[#C8332B]" />
              Resumen listo para enviar
            </div>

            {/* Clear Human-Readable Surface Callout */}
            <div className="rounded-2xl border border-[#F6F1E9]/10 bg-[#0E0B09] p-5 mb-6">
              <div className="flex items-baseline justify-between gap-3">
                <div className="font-serif text-4xl sm:text-5xl text-[#F6F1E9] tabular-nums leading-none">
                  {m2} <span className="text-xl text-[#E2C193] font-sans font-semibold">m²</span>
                </div>
                <span className="text-xs text-[#F6F1E9]/55 whitespace-nowrap tabular-nums">
                  Ref. {estimate.approxSideA} m × {estimate.approxSideB} m
                </span>
              </div>
              <div className="mt-3 pt-3 border-t border-[#F6F1E9]/8 text-sm text-[#E2C193] font-medium">
                {estimate.equivalence}
              </div>
            </div>

            {/* Exact Details the Owner Will Receive */}
            <dl className="space-y-3.5 text-sm">
              <div className="pb-3 border-b border-[#F6F1E9]/8">
                <dt className="text-[11px] uppercase tracking-wider text-[#F6F1E9]/50">
                  Trabajo elegido
                </dt>
                <dd className="mt-0.5 text-[#F6F1E9] font-medium">{selectedService.label}</dd>
              </div>

              <div className="pb-3 border-b border-[#F6F1E9]/8">
                <dt className="text-[11px] uppercase tracking-wider text-[#F6F1E9]/50">
                  Tratamiento sugerido
                </dt>
                <dd className="mt-0.5 text-[#F6F1E9]/90">{selectedService.system}</dd>
              </div>

              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-[#F6F1E9]/8">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#F6F1E9]/50">
                    Base actual
                  </dt>
                  <dd className="mt-0.5 text-xs sm:text-sm text-[#F6F1E9] font-medium leading-snug">
                    {surface}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#F6F1E9]/50">Zona</dt>
                  <dd className="mt-0.5 text-xs sm:text-sm text-[#F6F1E9] font-medium leading-snug">
                    {zone}
                  </dd>
                </div>
              </div>

              <div>
                <dt className="text-[11px] uppercase tracking-wider text-[#F6F1E9]/50">
                  Tiempo estimado de obra
                </dt>
                <dd className="mt-0.5 text-[#F6F1E9] font-medium">
                  {estimate.rawDays} a {estimate.maxDays} días hábiles{' '}
                  <span className="text-xs font-normal text-[#F6F1E9]/55">
                    (se confirma al ver el piso)
                  </span>
                </dd>
              </div>
            </dl>

            {/* Direct Actions */}
            <div className="mt-7 space-y-2.5">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-4 text-sm font-semibold text-[#F6F1E9] shadow-[0_12px_32px_rgba(200,51,43,0.4)] transition-all hover:-translate-y-0.5"
              >
                Enviar consulta por WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#showroom"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 hover:border-[#C99B63] bg-[#17120E]/70 px-6 py-3.5 text-xs font-medium text-[#F6F1E9]/88 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C99B63]" />
                O acercate al Local · Libertad 194
              </a>
              <p className="text-center text-[11px] text-[#F6F1E9]/50 pt-1">
                Atención directa sin precios automáticos · {BUSINESS.whatsappPrimary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
