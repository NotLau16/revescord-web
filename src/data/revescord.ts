export const BUSINESS = {
  name: 'RevesCord',
  tagline: 'La marca del parquet en Córdoba',
  yearsExperience: 41,
  foundedYear: 1985,
  address: 'Libertad 190, casi esq. Gral. Alvear',
  addressShort: 'Libertad 190, Centro, Córdoba',
  postalCode: 'X5000FGD',
  city: 'Córdoba Capital, Argentina',
  coords: { lat: -31.4089451, lng: -64.1782481, label: '31°24\'32"S · 64°10\'41"W' },
  phoneLandline: '(0351) 422-5221',
  phoneLandlineHref: 'tel:+543514225221',
  whatsappPrimary: '351 806-8618',
  whatsappPrimaryRaw: '5493518068618',
  whatsappCatalogUrl: 'https://wa.me/c/5493518068618',
  whatsappSecondary: '351 403-5830',
  whatsappSecondaryRaw: '5493514035830',
  email: 'info@revescord.com',
  instagram: 'https://www.instagram.com/revescord/',
  instagramHandle: '@revescord',
  facebook: 'https://www.facebook.com/RevesCord',
  googleMapsUrl: 'https://maps.app.goo.gl/4gkwuGqcuXKH2tvi6',
  googleRating: 4.2,
  googleReviewsCount: 28,
  hours: [
    { days: 'Lunes a Viernes', schedule: '08:30 – 13:30 hs · 14:00 – 17:30 hs' },
    { days: 'Sábados', schedule: '09:00 – 13:00 hs' },
    { days: 'Domingos y Feriados', schedule: 'Cerrado' },
  ],
};

export function buildWhatsAppLink(message: string, useSecondary = false) {
  const num = useSecondary ? BUSINESS.whatsappSecondaryRaw : BUSINESS.whatsappPrimaryRaw;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function getCordobaOpenStatus(): {
  isOpen: boolean;
  label: string;
  nextHint: string;
} {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Cordoba',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const rawHour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const hour = rawHour % 24;
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const mins = hour * 60 + minute;

    if (weekday === 'Sun') {
      return {
        isOpen: false,
        label: 'Showroom Cerrado',
        nextHint: 'Hoy cerrado · Abre Lun 08:30 hs',
      };
    }
    if (weekday === 'Sat') {
      const satHours = 'Hoy 09:00 a 13:00 hs';
      if (mins >= 9 * 60 && mins < 13 * 60) {
        return { isOpen: true, label: 'Showroom Abierto', nextHint: satHours };
      }
      return { isOpen: false, label: 'Showroom Cerrado', nextHint: satHours };
    }
    // Mon–Fri: 08:30–13:30 and 14:00–17:30
    const weekdayHours = 'Hoy 08:30–13:30 / 14:00–17:30 hs';
    if (mins >= 8 * 60 + 30 && mins < 13 * 60 + 30) {
      return { isOpen: true, label: 'Showroom Abierto', nextHint: weekdayHours };
    }
    if (mins >= 13 * 60 + 30 && mins < 14 * 60) {
      return { isOpen: false, label: 'Receso Mediodía', nextHint: weekdayHours };
    }
    if (mins >= 14 * 60 && mins < 17 * 60 + 30) {
      return { isOpen: true, label: 'Showroom Abierto', nextHint: weekdayHours };
    }
    return { isOpen: false, label: 'Showroom Cerrado', nextHint: weekdayHours };
  } catch {
    return {
      isOpen: true,
      label: 'Libertad 190, Córdoba',
      nextHint: 'Hoy 08:30–13:30 / 14:00–17:30 hs',
    };
  }
}

export type CatalogCategory = 'todos' | 'madera' | 'vinilicos' | 'flotantes' | 'terminaciones' | 'kekol';

export interface CatalogItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CatalogCategory, 'todos'>;
  categoryLabel: string;
  image: string;
  imageClass?: string;
  tag: string;
  description: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  whatsappQuery: string;
}

export const CATALOG_CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: 'todos', label: 'Todo el Catálogo' },
  { id: 'madera', label: 'Parquet & Madera' },
  { id: 'vinilicos', label: 'Vinílicos SPC / LVT' },
  { id: 'flotantes', label: 'Flotantes & Escaleras' },
  { id: 'terminaciones', label: 'Zócalos & Perfiles' },
  { id: 'kekol', label: 'Productos Kekol' },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'parquet-entablonado',
    title: 'Parquet Macizo & Entablonados',
    subtitle: 'Eucalipto · Roble · Viraró · Tarugados',
    category: 'madera',
    categoryLabel: 'Madera Natural',
    image: '/images/hero-parquet.jpg',
    tag: 'Especialidad de la Casa',
    description:
      'Maderas estacionadas seleccionadas para colocación tradicional, espiga (herringbone), bastón roto o entablonado tarugado. Nobleza eterna que se puede pulir y renovar por generaciones.',
    specs: [
      { label: 'Espesor', value: '14 mm a 20 mm' },
      { label: 'Colocación', value: 'Adhesivo Kekol / Tarugado' },
      { label: 'Acabado', value: 'Hidrolaca o Plastificado' },
      { label: 'Vida útil', value: '+50 años renovable' },
    ],
    highlights: [
      'Stock permanente de parquet y tablas seleccionadas en Córdoba',
      'Colocación artesanal con nivelación y escuadra milimétrica',
      'Compatible con restauración y pulido sin polvillo a futuro',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por Parquet Macizo / Entablonados.',
  },
  {
    id: 'pulido-restauracion',
    title: 'Restauración & Pulido Sin Polvillo',
    subtitle: 'Tecnología de aspiración integrada en obra',
    category: 'madera',
    categoryLabel: 'Restauración',
    image: '/images/after-floor.jpg',
    tag: '0% Polvillo',
    description:
      'Recuperamos pisos de madera antiguos, rayados o ocultos debajo de alfombras. Nuestras máquinas de última generación aspiran el polvillo en tiempo real, entregando un trabajo más rápido, limpio y prolijo.',
    specs: [
      { label: 'Emisión de polvo', value: 'Tecnología Sin Polvillo' },
      { label: 'Reparaciones', value: 'Cambio de tablas y masillado' },
      { label: 'Protección', value: 'Lacas Kekol / Base Agua' },
      { label: 'Terminación', value: 'Mate, Satinado o Brillante' },
    ],
    highlights: [
      'Sin invasión de polvo en muebles, placares ni ambientes contiguos',
      'Retiro de alfombras y recuperación integral del parquet original',
      'Cumplimiento estricto de plazos y terminación artesanal',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por Pulido sin polvillo y restauración de pisos.',
  },
  {
    id: 'vinilicos-spc',
    title: 'Pisos Vinílicos Símil Madera (SPC / LVT)',
    subtitle: 'Urben & All Covering · Sistema Click sobre cerámica',
    category: 'vinilicos',
    categoryLabel: 'Vinílicos',
    image: '/images/vinyl-floor.jpg',
    tag: '100% Resistente al Agua',
    description:
      'Transformá tu casa sin romper cerámicos ni hacer escombros. Trabajamos líneas reales Urben (tránsito comercial, capa de uso 0,5 mm y manta IXPE integrada) y All Covering en sistema click.',
    specs: [
      { label: 'Línea Urben', value: '1218×181×4 mm + 1,5 IXPE' },
      { label: 'Capa de uso', value: '0,5 mm (Comercial)' },
      { label: 'Caja Urben', value: '2,65 m² · Manta incluida' },
      { label: 'Sistema', value: 'Click sobre cerámica' },
    ],
    highlights: [
      'Colores Urben: Roble Oak, Grey, Brown, White, Light Grey y Cream',
      'Línea All Covering en tonos Brown, Grey y Ash con sistema click',
      'Resistente al agua, tacto cálido, silencioso y sin escombros',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por Pisos Vinílicos Urben / All Covering.',
  },
  {
    id: 'vinilicos-allcovering-grey',
    title: 'Vinílico Click Grey · All Covering',
    subtitle: 'Tono gris medio · Ideal cocinas y alto tránsito',
    category: 'vinilicos',
    categoryLabel: 'Vinílicos',
    image: '/images/vinilico-allcovering-grey.jpg',
    tag: 'Sistema Click',
    description:
      'Piso vinílico en listones encastrables con acabado gris moderno. Resistente al agua, de fácil limpieza y suavidad al andar, pensado para cocinas, livings y locales comerciales.',
    specs: [
      { label: 'Línea', value: 'All Covering · Grey' },
      { label: 'Instalación', value: 'Sistema Click encastrable' },
      { label: 'Resistencia', value: 'Agua y alto tránsito' },
      { label: 'Confort', value: 'Térmico y silencioso' },
    ],
    highlights: [
      'Colocación rápida y limpia sobre piso existente',
      'Fácil mantenimiento diario sin productos agresivos',
      'Disponible también en línea Urben con manta IXPE integrada',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar stock del piso Vinílico Click Grey (All Covering).',
  },
  {
    id: 'vinilicos-allcovering-ash',
    title: 'Vinílico Click Ash · All Covering',
    subtitle: 'Tono ceniza natural · Ambientes luminosos',
    category: 'vinilicos',
    categoryLabel: 'Vinílicos',
    image: '/images/vinilico-allcovering-ash.jpg',
    tag: 'Sistema Click',
    description:
      'Listones vinílicos en tono ceniza cálido que aportan amplitud y continuidad visual a livings y dormitorios. Mantiene una temperatura agradable todo el año.',
    specs: [
      { label: 'Línea', value: 'All Covering · Ash' },
      { label: 'Instalación', value: 'Sistema Click encastrable' },
      { label: 'Resistencia', value: 'Agua y alto tránsito' },
      { label: 'Confort', value: 'Suavidad al pisar' },
    ],
    highlights: [
      'Tono neutro versátil que combina con madera clara y muebles blancos',
      'Ideal para renovar ambientes en 24 a 48 hs sin escombros',
      'Muestra física disponible en Libertad 190, Córdoba',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar stock del piso Vinílico Click Ash (All Covering).',
  },
  {
    id: 'flotantes-escaleras',
    title: 'Pisos Flotantes & Revestimiento de Escaleras',
    subtitle: 'Kaindl / Aqua Pro · Floorpan Classic · Choys Classic · All Covering',
    category: 'flotantes',
    categoryLabel: 'Flotantes & Escaleras',
    image: '/images/floating-stairs.jpg',
    tag: 'AC3 / AC4 / AC5',
    description:
      'Pisos flotantes de marcas líderes con revestimiento a medida de escaleras y narices de escalón. Stock de Kaindl (7, 8 y 10 mm y Aqua Pro), Floorpan Classic Water Resistant 24 hs, Choys Classic 8,3 mm AC5 y All Covering.',
    specs: [
      { label: 'Kaindl / Aqua Pro', value: '7, 8 y 10 mm (AC3–AC5)' },
      { label: 'Floorpan Classic', value: '8 mm AC4 · 1,899 m²/caja' },
      { label: 'Choys Classic', value: '8,3 mm AC5 · 1,905 m²/caja' },
      { label: 'Escaleras', value: 'Peldaños y narices a medida' },
    ],
    highlights: [
      'Kaindl: Roble, Acacia, Eiche, Roble Claro, Olmo Brillante, Lodge y Georgia',
      'Kaindl Aqua Pro / Line: Eiche Claro, Blackwood, Ferrara Ashmond K2145, Slate Vulcano K2877 y más',
      'Floorpan 24 hs resistente al agua (Atlas, Natural Oak, Genova, Alaska) y Choys (Gris Cali, Roble Antiguo)',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por Pisos Flotantes (Kaindl, Floorpan, Choys o All Covering) y/o escaleras.',
  },
  {
    id: 'kaindl-eiche-clasico',
    title: 'Kaindl Flotante · Eiche & Roble',
    subtitle: '8 mm AC4 · Caja 2,40 m² · Veta cálida clásica',
    category: 'flotantes',
    categoryLabel: 'Kaindl',
    image: '/images/flotante-kaindl-eiche.jpg',
    tag: '8 mm · AC4',
    description:
      'Línea tradicional Kaindl de excelente estabilidad y terminación natural en tono miel. Disponible también en variantes de 7 mm (AC3) y 10 mm (AC5) según el uso del ambiente.',
    specs: [
      { label: 'Espesor / Clase', value: '8 mm · AC4' },
      { label: 'Rendimiento', value: '2,40 m² por caja' },
      { label: 'Medidas', value: '19,3 cm × 1,38 m' },
      { label: 'Otros tonos', value: 'Roble, Acacia, Lodge' },
    ],
    highlights: [
      'También disponible en 7 mm AC3 (2,67 m²/caja) y 10 mm AC5 (1,76 m²/caja)',
      'Acabado natural cálido para livings, dormitorios y oficinas',
      'Muestras reales en el exhibidor Kaindl de Libertad 190',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por el piso flotante Kaindl Eiche (8 mm AC4).',
  },
  {
    id: 'kaindl-aqua-pro-slate',
    title: 'Kaindl Aqua Pro · Slate Vulcano K2877',
    subtitle: '8 mm AC5 · Símil pizarra oscura · Caja 2,55 m²',
    category: 'flotantes',
    categoryLabel: 'Kaindl Aqua Pro',
    image: '/images/flotante-kaindl-slate.jpg',
    tag: 'Aqua Pro · AC5',
    description:
      'Estética contemporánea símil piedra oscura con la calidez y practicidad de un piso flotante Kaindl Aqua Pro de alto tránsito AC5.',
    specs: [
      { label: 'Espesor / Clase', value: '8 mm · AC5' },
      { label: 'Rendimiento', value: '2,55 m² por caja' },
      { label: 'Medidas', value: '32,9 cm × 1,29 m' },
      { label: 'Línea', value: 'Kaindl Aqua Pro' },
    ],
    highlights: [
      'Formato ancho de impacto visual para espacios modernos y locales',
      'Familia Aqua Pro también en Eiche Claro, Roble, Blackwood y Ferrara Ashmond K2145',
      'Asesoramiento de colocación y perfilería en Córdoba',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por el piso flotante Kaindl Aqua Pro Slate Vulcano K2877.',
  },
  {
    id: 'zocalos-choys',
    title: 'Zócalos, Perfiles de Aluminio & Terminaciones',
    subtitle: 'Desnivel · Tapa junta · Frente escalón · Plata, Bronce y Oro',
    category: 'terminaciones',
    categoryLabel: 'Terminaciones',
    image: '/images/wood-craft-kekol.jpg',
    tag: 'Showroom Libertad 190',
    description:
      'El detalle que eleva toda la obra: zócalos en madera, MDF y PVC, selección de porcellanatos y línea completa de perfiles de aluminio en terminación Plata, Bronce y Oro.',
    specs: [
      { label: 'Perfiles', value: 'Desnivel · Tapa junta · Escalón' },
      { label: 'Ángulos', value: 'Terminación y nivelador liviano' },
      { label: 'Colores aluminio', value: 'Plata · Bronce · Oro' },
      { label: 'Zócalos', value: 'Madera, EPS/PVC y MDF' },
    ],
    highlights: [
      'Perfiles en tiras de 2,00 a 2,70 m según modelo (DE, TE, AT2510, E1522 y NL)',
      'Muestrario físico de tonos, varillas y perfiles en Libertad 190',
      'Combinación exacta entre piso, zócalo, transición y escalera',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por zócalos, perfiles de aluminio y terminaciones.',
  },
  {
    id: 'insumos-kekol',
    title: 'Línea Profesional KEKOL · Distribuidor Oficial',
    subtitle: 'Hidrolacas · Plastificantes · Adhesivos · Chimiver · Doble A',
    category: 'kekol',
    categoryLabel: 'Distribuidor Oficial',
    image: '/images/stage-3d-kekol.jpg',
    tag: 'Distribuidor Oficial',
    description:
      'Somos distribuidores oficiales de Kekol en Córdoba. Venta al público y a profesionales de toda la línea nacional e importada (laca italiana Chimiver Polystar 1K), masa niveladora KL-73, primers, selladores, ceras, mantenimiento y abrasivos Doble A.',
    specs: [
      { label: 'Lacas acuosas', value: 'K-4035 · K-4038 · K-4039 · Polystar' },
      { label: 'Lacas solventes', value: 'K-4042 · K-4045 · Selladores K-403/404' },
      { label: 'Adhesivos & Primers', value: 'K-1004 · K-645 · KL-73 · K-1008' },
      { label: 'Mantenimiento', value: 'K-412 · K-410 · KF-181 · KF-210' },
    ],
    highlights: [
      'Incluye línea importada italiana Chimiver (Polystar 1K) y Kekol Pro K-4039 Extra Mate',
      'Masa niveladora bicomponente KL-73 para vinílicos (rinde 1,4 a 1,75 kg/m²)',
      'Bandas de lija Doble A (granos 36 a 120) y redes abrasivas para pulidora',
    ],
    whatsappQuery:
      'Hola RevesCord! Vi su web y quiero consultar por productos oficiales Kekol (adhesivos, hidrolacas y mantenimiento).',
  },
];

export interface FinishOption {
  id: string;
  name: string;
  shortLabel: string;
  image: string;
  badge: string;
  sheenLevel: number; // 0 to 1
  specularOpacity: number;
  warmthFilter: string;
  odor: string;
  drying: string;
  durability: string;
  kekolMatch: string;
  description: string;
  idealFor: string;
}

export const FINISH_OPTIONS: FinishOption[] = [
  {
    id: 'hidro-mate',
    name: 'Hidrolaqueado Mate Natural',
    shortLabel: 'Hidrolaqueado Mate',
    image: '/images/finish-mate.jpg',
    badge: 'Tendencia Arquitectónica',
    sheenLevel: 0.12,
    specularOpacity: 0.08,
    warmthFilter: 'none',
    odor: 'Sin olor (Base Acuosa)',
    drying: 'Rápido · Habitable en 24 hs',
    durability: 'Alta resistencia al tránsito',
    kekolMatch: 'Hidrolaca Poliuretánica Kekol Mate',
    description:
      'Conserva el tono crudo, cálido y natural de la madera sin amarillearla. Protege con una película invisible al tacto sedoso y estética contemporánea.',
    idealFor: 'Departamentos modernos, livings luminosos y familias con mascotas.',
  },
  {
    id: 'hidro-satinado',
    name: 'Hidrolaqueado Satinado',
    shortLabel: 'Hidrolaqueado Satinado',
    image: '/images/finish-satinado.jpg',
    badge: 'El Más Elegido',
    sheenLevel: 0.48,
    specularOpacity: 0.34,
    warmthFilter: 'none',
    odor: 'Sin olor (Base Acuosa)',
    drying: 'Rápido · Secado limpio',
    durability: 'Excelente resistencia diaria',
    kekolMatch: 'Hidrolaca Poliuretánica Kekol Satinada',
    description:
      'El equilibrio perfecto entre suavidad natural y reflejo elegante. Realza la veta del parquet y disimula marcas cotidianas con facilidad de limpieza.',
    idealFor: 'Casas familiares, dormitorios, recibidores y oficinas.',
  },
  {
    id: 'plastificado',
    name: 'Plastificado Poliuretánico',
    shortLabel: 'Plastificado',
    image: '/images/finish-plastificado.jpg',
    badge: 'Máxima Dureza',
    sheenLevel: 0.92,
    specularOpacity: 0.62,
    warmthFilter: 'none',
    odor: 'Base Solvente (Ventilar 48 hs)',
    drying: 'Curado profundo 48–72 hs',
    durability: 'Máxima dureza y brillo espejo',
    kekolMatch: 'Laca Poliuretánica Kekol Alto Tránsito',
    description:
      'Genera un escudo rígido de altísima resistencia que intensifica los tonos ámbar y miel de la madera con un brillo profundo y clásico.',
    idealFor: 'Salones de alto tránsito, pisos antiguos recuperados y estilos clásicos.',
  },
  {
    id: 'encerado',
    name: 'Pulido y Encerado Tradicional',
    shortLabel: 'Encerado Tradicional',
    image: '/images/finish-encerado.jpg',
    badge: 'Clásico Artesanal',
    sheenLevel: 0.36,
    specularOpacity: 0.22,
    warmthFilter: 'none',
    odor: 'Aroma suave a cera natural',
    drying: 'Uso inmediato tras lustre',
    durability: 'Renovable por zonas sin pulir',
    kekolMatch: 'Ceras y Mantenimiento Profesional',
    description:
      'Nutre profundamente la fibra de la madera manteniendo la respiración natural del parquet, permitiendo retoques puntuales con el paso de los años.',
    idealFor: 'Casonas históricas, maderas nobles macizas y amantes del acabado artesanal.',
  },
];

export const RESTORATION_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico & Medición en Obra',
    detail:
      'Evaluamos especie de madera, humedad, tablas flojas o sectores bajo alfombra para definir el tratamiento exacto y asesorarte personalmente en obra o en nuestro local.',
    metric: 'Visita técnica',
  },
  {
    step: '02',
    title: 'Pulido con Tecnología SIN POLVILLO',
    detail:
      'Máquinas de última generación con aspiración ciclónica integrada nivelan y desbastan el parquet reteniendo el polvillo al instante, sin invadir tu hogar.',
    metric: '0% Polvillo',
  },
  {
    step: '03',
    title: 'Reparación, Masillado & Lijado Fino',
    detail:
      'Reponemos piezas dañadas, sellamos juntas con pasta profesional al tono de tu madera y realizamos pulido fino orbital para una superficie absolutamente tersa.',
    metric: 'Nivelación 0.1mm',
  },
  {
    step: '04',
    title: 'Sellado & Acabado Oficial Kekol',
    detail:
      'Aplicamos sellador y manos calibradas de hidrolaca o plastificante Kekol (mate, satinado o brillante) para proteger y realzar la veta por años.',
    metric: 'Garantía RevesCord',
  },
];

export const KEKOL_LINES = [
  {
    code: 'K-4035 · K-4039',
    name: 'Hidrolacas Poliuretánicas',
    type: 'Base Acuosa · Polystar 1K',
    desc: 'Lacas K-4035B/S, K-4038SM, K-4039 Extra Mate y línea importada italiana Chimiver Polystar 1K.',
  },
  {
    code: 'K-4042 · K-4045',
    name: 'Plastificantes & Selladores',
    type: 'Base Solvente · Alto Tránsito',
    desc: 'Lacas poliuretánicas K-4042 y K-4045, selladores K-403/K-404, tapajuntas K-457 y bandas Doble A.',
  },
  {
    code: 'K-1004 · K-645',
    name: 'Adhesivos, Primers & Nivelación',
    type: 'Parquet · Vinílicos · Carpetas',
    desc: 'Primers K-1008/K-3, adhesivos K-1004, K-1022, KS-518, K-300, K-645 para vinílicos y masa niveladora KL-73.',
  },
  {
    code: 'K-412 · K-410',
    name: 'Limpieza, Ceras & Cuidado',
    type: 'Post-Obra & Diario',
    desc: 'Limpiadores K-412, KF-181 (vinílicos) y KF-210 (flotantes), renovador polish K-410 y ceras K-2001/K-2002.',
  },
];

export const REVIEWS = [
  {
    author: 'Jorge Santa Cruz',
    source: 'Google Maps · Cliente frecuente',
    rating: 5,
    quote:
      'Son mis proveedores selectos desde hace varios años. Personas con gran experiencia en el rubro y la colocación de maderas en pisos y todo lugar, dando calidez a cada ambiente. Los recomiendo con cinco estrellas por su profesionalismo.',
  },
  {
    author: 'Zoe Cherro',
    source: 'Google Maps · Reseña verificada',
    rating: 5,
    quote:
      'Responsables, atentos y amables, prolijos, detallistas y puntuales. Muy profesionales, los felicito.',
  },
  {
    author: 'Pablo Guirado',
    source: 'Google Maps · Reseña verificada',
    rating: 5,
    quote:
      'Muchas gracias RevesCord por el excelente trabajo realizado, muy conforme, plazos en tiempo y forma, muy buena predisposición de su dueño y colaboradores. Súper recomendable.',
  },
  {
    author: 'Norma Toledo',
    source: 'Google Maps · Restauración de Parquet',
    rating: 5,
    quote:
      'Sacamos un alfombrado y plastificamos parquet. Muy buen trabajo, profesionalidad y cumplimiento.',
  },
  {
    author: 'Fabiola Toledo',
    source: 'Facebook · Colocación residencial',
    rating: 5,
    quote:
      'Gracias por el trabajo realizado, la persona que colocó en mi casa fue muy prolijo. Los felicito por el personal.',
  },
];
