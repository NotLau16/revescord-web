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

interface StageItem {
  id: string;
  backdropWord: string;
  title: string;
  subtitle: string;
  image: string;
  accentHex: string;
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
    glowRgba: 'rgba(216, 166, 98, 0.34)',
    description:
      'Tablas macizas seleccionadas colocadas en espiga clásica o bastón roto con nivelación artesanal. Una inversión eterna que gana carácter con los años y admite múltiples restauraciones sin polvillo.',
    specs: [
      { label: 'Estructura', value: 'Madera maciza 14–20 mm' },
      { label: 'Fijación', value: 'Adhesivo Kekol profesional' },
      { label: 'Renovación', value: 'Pulible por generaciones' },
    ],
    whatsappText:
      'Hola RevesCord! Estuve viendo el Escenario 3D en su web y quiero asesorarme sobre Parquet Espiga en madera maciza.',
  },
  {
    id: 'spc',
    backdropWord: 'VINÍLICO',
    title: 'Vinílico SPC Roble Europeo',
    subtitle: 'Núcleo Rígido Impermeable · Directo sobre Cerámica',
    image: '/images/stage-3d-spc.jpg',
    accentHex: '#C4D1DC',
    glowRgba: 'rgba(196, 209, 220, 0.28)',
    description:
      'Renová tus ambientes en 24 a 48 horas sin picar ni levantar tu piso actual. Textura sincronizada de veta natural, 100% resistente al agua, silencioso al pisar e ideal para viviendas y locales.',
    specs: [
      { label: 'Humedad', value: '100% Impermeable' },
      { label: 'Obra limpia', value: 'Sobre cerámico sin escombros' },
      { label: 'Uso', value: 'Residencial y comercial' },
    ],
    whatsappText:
      'Hola RevesCord! Vi el piso Vinílico SPC en el Escenario 3D de la web y quiero consultar para colocar sobre mi piso actual.',
  },
  {
    id: 'entablonado',
    backdropWord: 'ENTABLONADO',
    title: 'Entablonado Tarugado Nogal & Viraró',
    subtitle: 'Tablas Anchas Seleccionadas · Tarugos de Madera Noble',
    image: '/images/stage-3d-entablonado.jpg',
    accentHex: '#CC7B4B',
    glowRgba: 'rgba(204, 123, 75, 0.34)',
    description:
      'Presencia arquitectónica inigualable en tablas largas y anchas con tarugado artesanal a la vista. Vetas profundas realzadas con acabado satinado que visten livings y residencias de categoría.',
    specs: [
      { label: 'Especies', value: 'Viraró · Eucalipto · Roble' },
      { label: 'Detalle', value: 'Tarugado y biselado fino' },
      { label: 'Protección', value: 'Hidrolaca o Plastificado' },
    ],
    whatsappText:
      'Hola RevesCord! Me interesa consultar por pisos Entablonados Tarugados de madera natural.',
  },
  {
    id: 'escaleras',
    backdropWord: 'ESCALERAS',
    title: 'Flotantes AC5 & Escaleras a Medida',
    subtitle: 'Revestimiento Integral de Peldaños · Cortes a 45°',
    image: '/images/stage-3d-escalera.jpg',
    accentHex: '#E4C590',
    glowRgba: 'rgba(228, 197, 144, 0.30)',
    description:
      'Transformamos escaleras de hormigón o cerámica y dormitorios completos con pisos flotantes de alto tránsito AC4/AC5, narices ensambladas al milímetro y continuidad visual perfecta.',
    specs: [
      { label: 'Resistencia', value: 'Alto Tránsito AC4 / AC5' },
      { label: 'Terminación', value: 'Narices y zócalos al tono' },
      { label: 'Colocación', value: 'Mano de obra especializada' },
    ],
    whatsappText:
      'Hola RevesCord! Quiero consultar por Pisos Flotantes y revestimiento a medida de escaleras.',
  },
  {
    id: 'kekol',
    backdropWord: 'KEKOL',
    title: 'Protección Oficial Hidrolaca & Laca Kekol',
    subtitle: 'Distribuidores Oficiales en Córdoba · Acabado Espejo o Mate',
    image: '/images/stage-3d-kekol.jpg',
    accentHex: '#E0443B',
    glowRgba: 'rgba(224, 68, 59, 0.34)',
    description:
      'Toda la línea original Kekol en nuestro local de Libertad 194: hidrolacas poliuretánicas sin olor, plastificantes de máxima dureza, adhesivos especiales y limpiadores neutros post-obra.',
    specs: [
      { label: 'Respaldo', value: 'Distribuidor Oficial Córdoba' },
      { label: 'Opciones', value: 'Mate · Satinado · Brillante' },
      { label: 'Atención', value: 'Particulares y colocadores' },
    ],
    whatsappText:
      'Hola RevesCord! Quiero consultar por tratamientos e insumos oficiales KEKOL en su local.',
  },
];

function getCircularOffset(index: number, active: number, length: number) {
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

export function ImmersiveStage3D() {
  const [active, setActive] = useState(0);
  const current = STAGE_ITEMS[active];
  const touchStartX = useRef<number | null>(null);

  // Interactive 3D tilt on active center render card
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 160, damping: 20 });
  const springRotY = useSpring(rotY, { stiffness: 160, damping: 20 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(40);
  const smoothGlowX = useSpring(glowX, { stiffness: 140, damping: 22 });
  const smoothGlowY = useSpring(glowY, { stiffness: 140, damping: 22 });

  const activeCardSheen = useMotionTemplate`radial-gradient(380px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(255, 244, 224, 0.24), transparent 68%)`;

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

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    glowX.set(nx * 100);
    glowY.set(ny * 100);
    rotY.set((nx - 0.5) * 16);
    rotX.set((0.5 - ny) * 13);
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
      className="relative bg-[#090706] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden focus:outline-none select-none"
    >
      {/* Dynamic Morphing Volumetric Studio Atmosphere */}
      <motion.div
        key={`glow-${current.id}`}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        style={{
          background: `radial-gradient(circle at 50% 44%, ${current.glowRgba}, rgba(14, 11, 9, 0) 68%)`,
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Luminous Metallic Glass Arch Ring (Showcase 2 Halo) */}
      <div className="pointer-events-none absolute top-[14%] left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[510px] sm:h-[510px] rounded-full border border-[#F6F1E9]/10 shadow-[inset_0_0_80px_rgba(201,155,99,0.09)]" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        style={{ borderColor: `${current.accentHex}33` }}
        className="pointer-events-none absolute top-[11.5%] left-1/2 -translate-x-1/2 w-[380px] h-[380px] sm:w-[560px] sm:h-[560px] rounded-full border border-dashed"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.03] tracking-tight">
            Explorá cada sistema{' '}
            <span className="italic font-light text-[#E2C193]">en perspectiva.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#F6F1E9]/68 font-light">
            Girá el escenario para comparar la estructura y terminación de nuestras líneas
            principales.
          </p>
        </div>

        {/* 3D PERSPECTIVE CAROUSEL STAGE + MONUMENTAL BACKDROP WORDMARK */}
        <div
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (delta > 42) prev();
            if (delta < -42) next();
            touchStartX.current = null;
          }}
          className="relative h-[340px] sm:h-[440px] lg:h-[480px] flex items-center justify-center perspective-stage"
        >
          {/* Giant Outlined Kinetic Wordmark behind 3D cards (ETERNA × NEXT GEN) */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.backdropWord}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -24, scale: 1.04 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif font-bold uppercase text-[20vw] sm:text-[14.5vw] leading-none tracking-[-0.04em] text-outline-ivory whitespace-nowrap opacity-80"
              >
                {current.backdropWord}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Illuminated Studio Floor Podium beneath active floating render */}
          <div className="pointer-events-none absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <motion.div
              animate={{ opacity: [0.65, 1, 0.65], scale: [0.98, 1.03, 0.98] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: `radial-gradient(ellipse at center, ${current.glowRgba} 0%, rgba(14,11,9,0) 72%)`,
              }}
              className="w-[290px] sm:w-[460px] h-16 sm:h-20 rounded-[100%] blur-md"
            />
            <div
              style={{
                borderColor: `${current.accentHex}66`,
                boxShadow: `0 0 35px ${current.glowRgba}`,
              }}
              className=" -mt-12 sm:-mt-14 w-[240px] sm:w-[390px] h-10 sm:h-12 rounded-[100%] border transition-colors duration-500"
            />
          </div>

          {/* 3D Coverflow Cards */}
          {STAGE_ITEMS.map((item, idx) => {
            const offset = getCircularOffset(idx, active, STAGE_ITEMS.length);
            const isCenter = offset === 0;
            const isNeighbor = Math.abs(offset) === 1;

            // Spatial coordinates in 3D stage
            const xPct = offset === 0 ? 0 : offset * 66;
            const zPx = offset === 0 ? 0 : Math.abs(offset) === 1 ? -210 : -390;
            const rotateYDeg = offset === 0 ? 0 : offset * -32;
            const scaleVal = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.77 : 0.56;
            const opacityVal = offset === 0 ? 1 : Math.abs(offset) === 1 ? 0.55 : 0.14;
            const zIndex = offset === 0 ? 30 : Math.abs(offset) === 1 ? 20 : 10;

            return (
              <motion.div
                key={item.id}
                style={{ zIndex }}
                animate={{
                  x: `${xPct}%`,
                  z: zPx,
                  rotateY: rotateYDeg,
                  scale: scaleVal,
                  opacity: opacityVal,
                }}
                transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.95 }}
                onClick={() => {
                  if (!isCenter) {
                    resetTilt();
                    setActive(idx);
                  }
                }}
                className={`absolute w-[285px] sm:w-[400px] lg:w-[450px] aspect-[4/3] preserve-3d ${
                  Math.abs(offset) > 1 ? 'hidden md:block pointer-events-none' : ''
                } ${isNeighbor ? 'cursor-pointer' : ''}`}
              >
                <motion.div
                  onMouseMove={isCenter ? handleCardMouseMove : undefined}
                  onMouseLeave={isCenter ? resetTilt : undefined}
                  style={
                    isCenter
                      ? {
                          rotateX: springRotX,
                          rotateY: springRotY,
                          borderColor: `${current.accentHex}75`,
                        }
                      : { borderColor: 'rgba(246, 241, 233, 0.12)' }
                  }
                  animate={isCenter ? { y: [0, -8, 0] } : { y: 0 }}
                  transition={
                    isCenter
                      ? { y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' } }
                      : undefined
                  }
                  className={`relative w-full h-full rounded-[1.85rem] overflow-hidden border bg-[#120E0B] transition-shadow duration-500 ${
                    isCenter
                      ? 'shadow-[0_36px_90px_rgba(0,0,0,0.88)] cursor-grab active:cursor-grabbing'
                      : 'shadow-[0_20px_50px_rgba(0,0,0,0.65)] brightness-75 hover:brightness-95'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />

                  {/* Cursor-tracking specular light sheen on active 3D slab */}
                  {isCenter && (
                    <motion.div
                      style={{ background: activeCardSheen }}
                      className="pointer-events-none absolute inset-0 mix-blend-screen"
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
                      className="w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* NEXT GEN-style Navigation Controls (< ANTERIOR · DOTS · SIGUIENTE >) */}
        <div className="mt-5 sm:mt-7 w-full max-w-md sm:max-w-none mx-auto flex items-center justify-between sm:justify-center gap-2.5 sm:gap-8">
          <button
            type="button"
            onClick={prev}
            aria-label="Material anterior"
            className="group whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F6F1E9]/16 bg-[#15100D]/85 hover:border-[#C99B63] hover:bg-[#1E1712] px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#F6F1E9] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span>Anterior</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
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
                    isAct ? 'w-6 sm:w-9' : 'w-2 bg-[#F6F1E9]/22 hover:bg-[#F6F1E9]/50'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Siguiente material"
            className="group whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#F6F1E9]/16 bg-[#15100D]/85 hover:border-[#C99B63] hover:bg-[#1E1712] px-3.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#F6F1E9] transition-all cursor-pointer"
          >
            <span>Siguiente</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Active 3D Item Editorial Details & Direct Conversion Panel */}
        <div className="mt-10 max-w-5xl mx-auto rounded-3xl border border-[#F6F1E9]/12 bg-[#130F0C]/90 backdrop-blur-xl p-6 sm:p-9 shadow-[0_24px_70px_rgba(0,0,0,0.6)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-12 gap-7 items-center"
            >
              <div className="lg:col-span-7">
                <div
                  style={{ color: current.accentHex }}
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
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-6 py-4 text-sm font-semibold text-[#F6F1E9] shadow-[0_12px_32px_rgba(200,51,43,0.38)] transition-all hover:-translate-y-0.5"
                >
                  <span>Consultar por WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#showroom"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/16 hover:border-[#C99B63] bg-[#1A1410]/65 px-6 py-3.5 text-xs sm:text-sm font-medium text-[#F6F1E9]/90 transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C99B63]" />
                  <span>Ver muestras reales en Libertad 194</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
