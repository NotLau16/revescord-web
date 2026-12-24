import { useCallback, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { buildWhatsAppLink } from '../data/revescord';
import { useTheme } from '../context/ThemeContext';

interface StageItem {
  id: string;
  backdropWord: string;
  title: string;
  subtitle: string;
  image: string;
  accentHex: string;
  accentLightHex: string;
  glowRgba: string;
  description: string;
  specs: { label: string; value: string }[];
  whatsappText: string;
}

const STAGE_ITEMS: StageItem[] = [
  {
    id: 'espiga',
    backdropWord: 'ESPIGA',
    title: 'Parquet Espiga Roble Miel',
    subtitle: 'Madera Maciza Estacionada · Encastre Machihembrado',
    image: '/images/stage-3d-espiga.jpg',
    accentHex: '#D8A662',
    accentLightHex: '#9A6624',
    glowRgba: 'rgba(216, 166, 98, 0.34)',
    description:
      'Tablas macizas seleccionadas colocadas en espiga clásica o bastón roto con nivelación artesanal. Una inversión eterna que gana carácter con los años y admite múltiples restauraciones sin polvillo.',
    specs: [
      { label: 'Estructura', value: 'Madera maciza 14–20 mm' },
      { label: 'Fijación', value: 'Adhesivo Kekol profesional' },
      { label: 'Renovación', value: 'Pulible por generaciones' },
    ],
    whatsappText:
      'Hola RevesCord! Vi su web y quiero consultar por Parquet Espiga en madera maciza.',
  },
  {
    id: 'spc',
    backdropWord: 'VINÍLICO',
    title: 'Vinílico SPC Roble Europeo',
    subtitle: 'Núcleo Rígido Impermeable · Directo sobre Cerámica',
    image: '/images/stage-3d-spc.jpg',
    accentHex: '#C4D1DC',
    accentLightHex: '#45647E',
    glowRgba: 'rgba(196, 209, 220, 0.28)',
    description:
      'Renová tus ambientes en 24 a 48 horas sin picar ni levantar tu piso actual. Textura sincronizada de veta natural, 100% resistente al agua, silencioso al pisar e ideal para viviendas y locales.',
    specs: [
      { label: 'Humedad', value: '100% Impermeable' },
      { label: 'Obra limpia', value: 'Sobre cerámico sin escombros' },
      { label: 'Uso', value: 'Residencial y comercial' },
    ],
    whatsappText:
      'Hola RevesCord! Vi su web y quiero consultar por pisos Vinílicos SPC para colocar sobre mi piso actual.',
  },
  {
    id: 'entablonado',
    backdropWord: 'ENTABLONADO',
    title: 'Entablonado Tarugado Nogal & Viraró',
    subtitle: 'Tablas Anchas Seleccionadas · Tarugos de Madera Noble',
    image: '/images/stage-3d-entablonado.jpg',
    accentHex: '#CC7B4B',
    accentLightHex: '#A24D22',
    glowRgba: 'rgba(204, 123, 75, 0.34)',
    description:
      'Presencia arquitectónica inigualable en tablas largas y anchas con tarugado artesanal a la vista. Vetas profundas realzadas con acabado satinado que visten livings y residencias de categoría.',
    specs: [
      { label: 'Especies', value: 'Viraró · Eucalipto · Roble' },
      { label: 'Detalle', value: 'Tarugado y biselado fino' },
      { label: 'Protección', value: 'Hidrolaca o Plastificado' },
    ],
    whatsappText:
      'Hola RevesCord! Vi su web y quiero consultar por pisos Entablonados Tarugados de madera natural.',
  },
  {
    id: 'escaleras',
    backdropWord: 'ESCALERAS',
    title: 'Flotantes AC5 & Escaleras a Medida',
    subtitle: 'Revestimiento Integral de Peldaños · Cortes a 45°',
    image: '/images/stage-3d-escalera.jpg',
    accentHex: '#E4C590',
    accentLightHex: '#8E6323',
    glowRgba: 'rgba(228, 197, 144, 0.30)',
    description:
      'Transformamos escaleras de hormigón o cerámica y dormitorios completos con pisos flotantes de alto tránsito AC4/AC5, narices ensambladas al milímetro y continuidad visual perfecta.',
    specs: [
      { label: 'Resistencia', value: 'Alto Tránsito AC4 / AC5' },
      { label: 'Terminación', value: 'Narices y zócalos al tono' },
      { label: 'Colocación', value: 'Mano de obra especializada' },
    ],
    whatsappText:
      'Hola RevesCord! Vi su web y quiero consultar por Pisos Flotantes y revestimiento de escaleras.',
  },
  {
    id: 'kekol',
    backdropWord: 'KEKOL',
    title: 'Protección Oficial Hidrolaca & Laca Kekol',
    subtitle: 'Distribuidores Oficiales en Córdoba · Acabado Espejo o Mate',
    image: '/images/stage-3d-kekol.jpg',
    accentHex: '#E0443B',
    accentLightHex: '#B5261E',
    glowRgba: 'rgba(224, 68, 59, 0.34)',
    description:
      'Toda la línea original Kekol en nuestro local de Libertad 190: hidrolacas poliuretánicas sin olor, plastificantes de máxima dureza, adhesivos especiales y limpiadores neutros post-obra.',
    specs: [
      { label: 'Respaldo', value: 'Distribuidor Oficial Córdoba' },
      { label: 'Opciones', value: 'Mate · Satinado · Brillante' },
      { label: 'Atención', value: 'Particulares y colocadores' },
    ],
    whatsappText:
      'Hola RevesCord! Vi su web y quiero consultar por productos oficiales Kekol.',
  },
];

function getCircularOffset(index: number, active: number, length: number) {
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function ImmersiveStage3D() {
  const { theme } = useTheme();
  const [active, setActive] = useState(0);
  const current = STAGE_ITEMS[active];
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // Lightweight 3D tilt on active center render card (desktop hover only)
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 220, damping: 26 });
  const springRotY = useSpring(rotY, { stiffness: 220, damping: 26 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(40);
  const smoothGlowX = useSpring(glowX, { stiffness: 180, damping: 26 });
  const smoothGlowY = useSpring(glowY, { stiffness: 180, damping: 26 });

  const activeCardSheen = useMotionTemplate`radial-gradient(380px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(255, 244, 224, 0.2), transparent 68%)`;

  const resetTilt = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  const prev = useCallback(() => {
    resetTilt();
    setActive((i) => (i - 1 + STAGE_ITEMS.length) % STAGE_ITEMS.length);
  }, [resetTilt]);

  const next = useCallback(() => {
    resetTilt();
    setActive((i) => (i + 1) % STAGE_ITEMS.length);
  }, [resetTilt]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    glowX.set(nx * 100);
    glowY.set(ny * 100);
    rotY.set((nx - 0.5) * 14);
    rotX.set((0.5 - ny) * 11);
  };

  return (
    <section
      id="coleccion-3d"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
      tabIndex={0}
      aria-label="Escenario 3D interactivo de pisos y maderas RevesCord"
      className="relative bg-[#090706] text-[#F6F1E9] py-24 sm:py-32 overflow-x-clip focus:outline-none select-none"
    >
      {/* Static GPU-friendly Volumetric Studio Atmosphere */}
      <div
        style={{
          background: `radial-gradient(circle at 50% 44%, ${current.glowRgba}, rgba(14, 11, 9, 0) 68%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
      />
      {/* Seamless top blend from the Hero (removes hard section edge) */}
      <div className="section-fade-from-bg pointer-events-none absolute inset-x-0 top-0 h-48 sm:h-64" />

      {/* Luminous Metallic Glass Arch Ring (Showcase 2 Halo) */}
      <div className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[510px] sm:h-[510px] rounded-full border border-[#F6F1E9]/10 shadow-[inset_0_0_80px_rgba(201,155,99,0.09)]" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        style={{ borderColor: `${current.accentHex}33` }}
        className="pointer-events-none absolute top-[11.5%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] rounded-full border border-dashed will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.03] tracking-tight">
            Explorá cada sistema{' '}
            <span className="italic font-light text-[#E2C193]">en perspectiva.</span>
          </h2>
        </div>

        {/* Navigation Controls ABOVE the 3D stage (< ANTERIOR · DOTS · SIGUIENTE >) */}
        <div className="mb-3 sm:mb-5 flex items-center justify-center gap-4 sm:gap-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Material anterior"
            className="group whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 bg-[#15100D]/85 hover:border-[#C99B63] hover:bg-[#1E1712] w-11 h-11 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E9] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {STAGE_ITEMS.map((item, idx) => {
              const isAct = idx === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    resetTilt();
                    setActive(idx);
                  }}
                  aria-label={`Ver ${item.title}`}
                  style={isAct ? { backgroundColor: current.accentHex } : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isAct ? 'w-7 sm:w-9' : 'w-2 bg-[#F6F1E9]/22 hover:bg-[#F6F1E9]/50'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Siguiente material"
            className="group whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 bg-[#15100D]/85 hover:border-[#C99B63] hover:bg-[#1E1712] w-11 h-11 sm:w-auto sm:h-auto sm:px-5 sm:py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E9] transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 3D PERSPECTIVE CAROUSEL STAGE + MONUMENTAL BACKDROP WORDMARK */}
        <div
          onTouchStart={(e) => {
            const touch = e.touches[0];
            if (!touch) return;
            touchStart.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchStart.current) return;
            const touch = e.changedTouches[0];
            if (!touch) return;
            const dx = touch.clientX - touchStart.current.x;
            const dy = touch.clientY - touchStart.current.y;
            if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.15) {
              if (dx > 0) prev();
              else next();
            }
            touchStart.current = null;
          }}
          className="relative h-[270px] sm:h-[370px] lg:h-[410px] flex items-center justify-center perspective-stage touch-pan-y"
        >
          {/* Giant Outlined Kinetic Wordmark behind 3D cards */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.backdropWord}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 0.78, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 1.02 }}
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="absolute font-serif font-bold uppercase text-[20vw] sm:text-[14.5vw] leading-none tracking-[-0.04em] text-outline-ivory whitespace-nowrap will-change-transform"
              >
                {current.backdropWord}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Illuminated Studio Floor Podium beneath active floating render (no blur filter!) */}
          <div className="pointer-events-none absolute bottom-0 sm:bottom-1 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div
              style={{
                background: `radial-gradient(ellipse at center, ${current.glowRgba} 0%, rgba(14,11,9,0) 70%)`,
              }}
              className="w-[300px] sm:w-[480px] h-16 sm:h-20 rounded-[100%] opacity-85"
            />
            <div
              style={{
                borderColor: `${current.accentHex}66`,
              }}
              className="-mt-12 sm:-mt-14 w-[240px] sm:w-[390px] h-8 sm:h-10 rounded-[100%] border transition-colors duration-300"
            />
          </div>

          {/* 3D Coverflow Cards — pure GPU transform + opacity only */}
          {STAGE_ITEMS.map((item, idx) => {
            const offset = getCircularOffset(idx, active, STAGE_ITEMS.length);
            const isCenter = offset === 0;
            const isNeighbor = Math.abs(offset) === 1;
            const isHiddenMobile = Math.abs(offset) > 1;

            const xPct = offset === 0 ? 0 : offset * 66;
            const zPx = offset === 0 ? 0 : Math.abs(offset) === 1 ? -190 : -360;
            const rotateYDeg = offset === 0 ? 0 : offset * -28;
            const scaleVal = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.78 : 0.58;
            const opacityVal = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.6 : 0.16;
            const zIndex = offset === 0 ? 30 : Math.abs(offset) === 1 ? 20 : 10;

            return (
              <motion.div
                key={item.id}
                style={{ zIndex }}
                initial={false}
                animate={{
                  x: `${xPct}%`,
                  z: zPx,
                  rotateY: rotateYDeg,
                  scale: scaleVal,
                  opacity: opacityVal,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 290,
                  damping: 32,
                  mass: 0.75,
                }}
                onClick={() => {
                  if (!isCenter) {
                    resetTilt();
                    setActive(idx);
                  }
                }}
                className={`absolute w-[285px] sm:w-[400px] lg:w-[450px] aspect-[4/3] preserve-3d will-change-transform ${
                  isHiddenMobile ? 'hidden md:block pointer-events-none' : ''
                } ${isNeighbor ? 'cursor-pointer' : ''}`}
              >
                <motion.div
                  onPointerMove={isCenter ? handleCardPointerMove : undefined}
                  onPointerLeave={isCenter ? resetTilt : undefined}
                  style={
                    isCenter
                      ? {
                          rotateX: springRotX,
                          rotateY: springRotY,
                          borderColor: `${current.accentHex}75`,
                        }
                      : { borderColor: 'rgba(246, 241, 233, 0.12)' }
                  }
                  className="keep-dark relative w-full h-full rounded-[1.85rem] overflow-hidden border bg-[#120E0B] shadow-[0_24px_55px_rgba(0,0,0,0.72)] will-change-transform"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />

                  {/* GPU-friendly dark scrim instead of expensive CSS filter:brightness */}
                  <div
                    className={`pointer-events-none absolute inset-0 bg-[#090706] transition-opacity duration-300 ${
                      isCenter ? 'opacity-0' : 'opacity-35 hover:opacity-15'
                    }`}
                  />

                  {/* Cursor-tracking specular light sheen on active 3D slab (desktop only) */}
                  {isCenter && (
                    <motion.div
                      style={{ background: activeCardSheen }}
                      className="pointer-events-none hidden md:block absolute inset-0 opacity-70"
                    />
                  )}

                  {/* Subtle bottom vignette inside render frame */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090706]/65 via-transparent to-transparent" />

                  <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-wide text-[#F6F1E9]/90 drop-shadow">
                      {item.title}
                    </span>
                    <span
                      style={{ backgroundColor: item.accentHex }}
                      className="w-2 h-2 rounded-full"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Active 3D Item Editorial Details & Direct Conversion Panel (no backdrop-blur-xl!) */}
        <div className="mt-4 sm:mt-5 max-w-5xl mx-auto rounded-3xl border border-[#F6F1E9]/12 bg-[#130F0C] p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-12 gap-7 items-center"
            >
              <div className="lg:col-span-7">
                <div
                  style={{ color: theme === 'light' ? current.accentLightHex : current.accentHex }}
                  className="text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  {current.subtitle}
                </div>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl text-[#F6F1E9]">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#F6F1E9]/76 font-light">
                  {current.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {current.specs.map((sp) => (
                    <div
                      key={sp.label}
                      className="rounded-xl border border-[#F6F1E9]/10 bg-[#0B0807]/80 px-3.5 py-2.5"
                    >
                      <div className="text-[10px] uppercase tracking-wider text-[#C99B63]/85">
                        {sp.label}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#F6F1E9]">{sp.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 lg:pl-4 lg:border-l lg:border-[#F6F1E9]/10">
                <a
                  href={buildWhatsAppLink(current.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-4 text-sm font-semibold text-[#F6F1E9] shadow-[0_12px_28px_rgba(200,51,43,0.34)] transition-transform hover:-translate-y-0.5"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#showroom"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 hover:border-[#C99B63] bg-[#1A1410]/65 px-6 py-3.5 text-xs sm:text-sm font-medium text-[#F6F1E9]/90 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C99B63]" />
                  <span>Ver muestras reales en Libertad 190</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
