import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, MapPin } from 'lucide-react';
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
      <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C99B63] mb-1.5 sm:mb-2">
        {label}
      </span>

      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3 sm:px-4 py-2.5 sm:py-3 text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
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
¿Cuándo podemos conversarlo por acá o acercarme al local de Libertad 190?`;

  return (
    <section
      id="asesor"
      className="relative bg-[#15100D] text-[#F6F1E9] py-14 sm:py-24 border-t border-[#F6F1E9]/10 overflow-x-clip"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Compact Header */}
        <div className="max-w-2xl mb-7 sm:mb-10">
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.05] tracking-tight">
            Contanos sobre tu piso y{' '}
            <span className="italic font-light text-[#E2C193]">hablalo directo.</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#F6F1E9]/72 leading-relaxed">
            Armá tu consulta en segundos y enviala por WhatsApp, o pasá por{' '}
            <strong className="text-[#F6F1E9]">Libertad 190</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-4 sm:gap-7 items-start">
          {/* Left: Compact Symmetrical Selector Controls */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl border border-[#F6F1E9]/12 bg-[#0E0B09]/92 p-4 sm:p-7 space-y-4 sm:space-y-6">
            {/* Work Type (compact 2x2 + 1 full-width even on mobile) */}
            <div>
              <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C99B63] mb-2">
                ¿Qué trabajo necesitás?
              </span>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {SERVICES.map((srv, idx) => {
                  const active = srv.id === serviceId;
                  const isLastOdd = idx === SERVICES.length - 1;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setServiceId(srv.id)}
                      className={`text-left rounded-xl sm:rounded-2xl p-3 sm:p-3.5 border transition-all cursor-pointer ${
                        isLastOdd ? 'col-span-2' : ''
                      } ${
                        active
                          ? 'bg-[#C8332B]/18 border-[#C8332B] text-[#F6F1E9] shadow-[0_0_20px_rgba(200,51,43,0.18)]'
                          : 'bg-[#17120E]/70 border-[#F6F1E9]/10 text-[#F6F1E9]/76 hover:border-[#C99B63]/40'
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-semibold leading-snug">
                        {srv.label}
                      </div>
                      <div className="hidden sm:block mt-1 text-[10px] uppercase tracking-wider text-[#E2C193]">
                        {srv.badge}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Area Slider */}
            <div>
              <div className="flex items-end justify-between gap-4 mb-2">
                <label
                  htmlFor="m2-slider"
                  className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C99B63]"
                >
                  Superficie aproximada
                </label>
                <div className="font-serif text-2xl sm:text-4xl text-[#F6F1E9] tabular-nums leading-none">
                  {m2}{' '}
                  <span className="font-sans text-xs sm:text-sm text-[#C8332B] font-semibold">
                    m²
                  </span>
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

              <div className="mt-1.5 flex justify-between text-[10px] sm:text-[11px] text-[#F6F1E9]/50">
                <span>10 m²</span>
                <span>60 m²</span>
                <span>140 m²</span>
                <span>220 m²</span>
              </div>
            </div>

            {/* Base + Zone side-by-side even on mobile */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <LuxurySelect
                label="Base actual"
                value={surface}
                options={SURFACES}
                onChange={setSurface}
              />
              <LuxurySelect
                label="Zona"
                value={zone}
                options={ZONES}
                onChange={setZone}
              />
            </div>
          </div>

          {/* Right: Compact WhatsApp Summary Card */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl border border-[#C99B63]/35 bg-gradient-to-b from-[#1B1410] to-[#0E0B09] p-4 sm:p-7 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C99B63]">
                Resumen listo para enviar
              </span>
              <span className="text-[10px] text-[#F6F1E9]/55 tabular-nums">
                {estimate.rawDays}–{estimate.maxDays} días háb.
              </span>
            </div>

            {/* Compact Surface Callout */}
            <div className="rounded-xl sm:rounded-2xl border border-[#F6F1E9]/10 bg-[#0E0B09] px-4 py-3 mb-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-serif text-2xl sm:text-4xl text-[#F6F1E9] tabular-nums leading-none">
                  {m2}{' '}
                  <span className="text-sm sm:text-lg text-[#E2C193] font-sans font-semibold">
                    m²
                  </span>
                </div>
                <div className="mt-1 text-xs text-[#E2C193] font-medium truncate">
                  {estimate.equivalence}
                </div>
              </div>
              <span className="shrink-0 text-[10px] sm:text-xs text-[#F6F1E9]/55 tabular-nums">
                {estimate.approxSideA}×{estimate.approxSideB} m
              </span>
            </div>

            {/* Compact Key Details */}
            <dl className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-xs sm:text-sm mb-4">
              <div className="col-span-2 pb-2 border-b border-[#F6F1E9]/8">
                <dt className="text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">Trabajo</dt>
                <dd className="mt-0.5 text-[#F6F1E9] font-medium">{selectedService.label}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">Base</dt>
                <dd className="mt-0.5 text-[#F6F1E9]/90 leading-snug">{surface}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">Zona</dt>
                <dd className="mt-0.5 text-[#F6F1E9]/90 leading-snug">{zone}</dd>
              </div>
            </dl>

            {/* Direct Actions */}
            <div className="space-y-2">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-5 py-3.5 text-sm font-semibold text-[#F6F1E9] shadow-[0_10px_28px_rgba(200,51,43,0.36)] transition-colors"
              >
                Enviar consulta por WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#showroom"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 hover:border-[#C99B63] bg-[#17120E]/70 px-5 py-3 text-xs font-medium text-[#F6F1E9]/88 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C99B63]" />
                O acercate al Local · Libertad 190
              </a>
              <p className="text-center text-[10px] text-[#F6F1E9]/48 pt-0.5">
                Atención directa · {BUSINESS.whatsappPrimary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
