import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calculator,
  CalendarClock,
  Check,
  ChevronDown,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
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
      <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C99B63] mb-2.5">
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
    system: 'Pulido aspiración integrada + Hidrolaca Kekol (Mate o Satinada)',
    badge: 'Sin polvo · Sin olor',
  },
  {
    id: 'pulido-plast',
    label: 'Pulido Sin Polvillo + Plastificado',
    daysPer40m2: 2.5,
    system: 'Pulido aspiración integrada + Laca Poliuretánica Kekol',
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
    system: 'Madera estacionada + Adhesivo Kekol + Pulido y acabado final',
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

export function SmartQuoteCalculator() {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [m2, setM2] = useState(42);
  const [surface, setSurface] = useState(SURFACES[0]);
  const [zone, setZone] = useState(ZONES[0]);

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const estimate = useMemo(() => {
    const rawDays = Math.max(1, Math.ceil((m2 / 40) * selectedService.daysPer40m2));
    const maxDays = rawDays + 1;
    const approxSideA = Math.sqrt(m2 * 1.35).toFixed(1);
    const approxSideB = (m2 / Number(approxSideA)).toFixed(1);
    return { rawDays, maxDays, approxSideA, approxSideB };
  }, [m2, selectedService]);

  const whatsappMessage = `Hola RevesCord! Estuve viendo su web y quiero hacer una consulta directa sobre mi proyecto:
• Trabajo a realizar: ${selectedService.label}
• Superficie aprox.: ${m2} m²
• Superficie actual: ${surface}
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
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#C8332B]" />
            Asesoramiento Directo y Personalizado
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight">
            Contanos sobre tu piso y{' '}
            <span className="italic font-light text-[#E2C193]">hablalo directo con nosotros.</span>
          </h2>
          <p className="mt-4 text-base text-[#F6F1E9]/72">
            Cada madera y cada ambiente necesita una evaluación real. Armá los datos de tu obra en
            segundos para enviárnoslos directo por WhatsApp, o acercate personalmente a nuestro
            showroom en <strong className="text-[#F6F1E9]">Libertad 194</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Configurator Controls */}
          <div className="lg:col-span-7 rounded-3xl border border-[#F6F1E9]/12 bg-[#0E0B09]/92 p-6 sm:p-8 space-y-7">
            {/* Step 1: Service */}
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#C99B63] mb-3">
                01 · ¿Qué trabajo necesitás realizar?
              </span>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {SERVICES.map((srv) => {
                  const active = srv.id === serviceId;
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => setServiceId(srv.id)}
                      className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C8332B]/18 border-[#C8332B] text-[#F6F1E9] shadow-[0_0_24px_rgba(200,51,43,0.2)]'
                          : 'bg-[#17120E]/70 border-[#F6F1E9]/10 text-[#F6F1E9]/72 hover:border-[#C99B63]/40'
                      }`}
                    >
                      <div className="text-sm font-semibold leading-snug">{srv.label}</div>
                      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#E2C193]">
                        {srv.badge}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: m² Slider */}
            <div>
              <div className="flex items-end justify-between mb-3">
                <label
                  htmlFor="m2-slider"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C99B63]"
                >
                  02 · Superficie aproximada a intervenir
                </label>
                <div className="font-serif text-3xl sm:text-4xl text-[#F6F1E9] tabular-nums">
                  {m2}{' '}
                  <span className="font-mono text-sm text-[#C8332B] font-semibold">m²</span>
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

              <div className="mt-2 flex justify-between font-mono text-[10px] text-[#F6F1E9]/45">
                <span>10 m² (1 ambiente)</span>
                <span>60 m² (Depto)</span>
                <span>140 m² (Casa)</span>
                <span>220 m² (Obra)</span>
              </div>
            </div>

            {/* Step 3 & 4: Custom Animated Luxury Dropdowns */}
            <div className="grid sm:grid-cols-2 gap-5">
              <LuxurySelect
                label="03 · Estado / Base actual"
                value={surface}
                options={SURFACES}
                onChange={setSurface}
              />
              <LuxurySelect
                label="04 · Zona en Córdoba"
                value={zone}
                options={ZONES}
                onChange={setZone}
              />
            </div>
          </div>

          {/* Right: Live Animated Architectural Floorplan Blueprint + Summary */}
          <div className="lg:col-span-5 rounded-3xl border border-[#C99B63]/35 bg-gradient-to-b from-[#1B1410] to-[#0E0B09] p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C99B63]">
                Plano Estimativo de Obra
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#E2C193] tabular-nums">
                <Sparkles className="w-3 h-3 text-[#C8332B]" />~{estimate.approxSideA}m ×{' '}
                {estimate.approxSideB}m
              </span>
            </div>

            {/* Dynamic Animated SVG Floorplan Plank Grid */}
            <div className="rounded-2xl border border-[#F6F1E9]/10 bg-[#0E0B09] p-4 mb-6">
              <div className="grid grid-cols-6 gap-1.5 min-h-[126px] items-stretch">
                {Array.from({ length: 24 }).map((_, idx) => {
                  const activePlanks = Math.max(3, Math.round((m2 / 220) * 24));
                  const isFilled = idx < activePlanks;
                  return (
                    <motion.div
                      key={idx}
                      animate={{
                        opacity: isFilled ? 1 : 0.16,
                        scale: isFilled ? 1 : 0.92,
                        backgroundColor: isFilled
                          ? idx % 3 === 0
                            ? '#8E5F38'
                            : idx % 2 === 0
                            ? '#6D4728'
                            : '#A67449'
                          : '#261D17',
                      }}
                      transition={{ duration: 0.25, delay: (idx % 6) * 0.015 }}
                      className="rounded-sm border border-[#F6F1E9]/10 min-h-[24px]"
                    />
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-[#F6F1E9]/55">
                <span>Escala dinámica · {m2} m²</span>
                <span className="text-[#C99B63]">Modulación RevesCord</span>
              </div>
            </div>

            {/* Summary Specs */}
            <div className="space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-[#C8332B] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">
                    Sistema Recomendado
                  </div>
                  <div className="text-[#F6F1E9] font-medium">{selectedService.system}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarClock className="w-4 h-4 text-[#C99B63] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">
                    Tiempo Estimado de Obra
                  </div>
                  <div className="text-[#F6F1E9] font-medium">
                    {estimate.rawDays} a {estimate.maxDays} días hábiles{' '}
                    <span className="text-xs text-[#F6F1E9]/55">(sujeto a diagnóstico)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C99B63] shrink-0 mt-0.5" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#F6F1E9]/50">
                    Cobertura
                  </div>
                  <div className="text-[#F6F1E9] font-medium">{zone}</div>
                </div>
              </div>
            </div>

            <div className="mt-7 space-y-2.5">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-4 text-sm font-semibold text-[#F6F1E9] shadow-[0_12px_32px_rgba(200,51,43,0.4)] transition-all hover:-translate-y-0.5"
              >
                Enviar Consulta Directa por WhatsApp
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#showroom"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 hover:border-[#C99B63] bg-[#17120E]/70 px-6 py-3.5 text-xs font-medium text-[#F6F1E9]/88 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#C99B63]" />
                O acercate a hablarlo al Local · Libertad 194
              </a>
              <p className="text-center font-mono text-[10px] text-[#F6F1E9]/50 pt-1">
                Atención personalizada con César Grillo y su equipo ({BUSINESS.whatsappPrimary})
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
