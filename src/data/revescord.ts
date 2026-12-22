export const BUSINESS = {
  name: 'RevesCord',
  tagline: 'La marca del parquet en Córdoba',
  yearsExperience: 41,
  foundedYear: 1985,
  address: 'Libertad 194 (y 190), casi esq. Gral. Alvear',
  addressShort: 'Libertad 194, Centro, Córdoba',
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
  googleReviewsCount: 27,
  hours: [
    { days: 'Lunes a Viernes', schedule: '09:00 – 13:30 hs · 14:00 – 17:30 hs' },
    { days: 'Sábados', schedule: '09:00 – 11:00 hs' },
    { days: 'Domingos y Feriados', schedule: 'Cerrado' },
  ],
};

export function buildWhatsAppLink(message: string, useSecondary = false) {
  const num = useSecondary ? BUSINESS.whatsappSecondaryRaw : BUSINESS.whatsappPrimaryRaw;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function getCordobaOpenStatus(): { isOpen: boolean; label: string; nextHint: string } {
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
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '10');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const mins = hour * 60 + minute;

    if (weekday === 'Sun') {
      return { isOpen: false, label: 'Showroom Cerrado', nextHint: 'Abre Lun 09:00 hs' };
    }
    if (weekday === 'Sat') {
      if (mins >= 9 * 60 && mins < 11 * 60) {
        return { isOpen: true, label: 'Showroom Abierto', nextHint: 'Hasta las 11:00 hs' };
      }
      return { isOpen: false, label: 'Showroom Cerrado', nextHint: 'Lun a Vie desde 09:00 hs' };
    }
    // Mon-Fri: 9:00-13:30 and 14:00-17:30
    if (mins >= 9 * 60 && mins < 13 * 60 + 30) {
      return { isOpen: true, label: 'Showroom Abierto', nextHint: 'Turno mañana hasta 13:30 hs' };
    }
    if (mins >= 13 * 60 + 30 && mins < 14 * 60) {
      return { isOpen: false, label: 'Receso Mediodía', nextHint: 'Reabre a las 14:00 hs' };
    }
    if (mins >= 14 * 60 && mins < 17 * 60 + 30) {
      return { isOpen: true, label: 'Showroom Abierto', nextHint: 'Hasta las 17:30 hs' };
    }
    return { isOpen: false, label: 'Showroom Cerrado', nextHint: 'Atención Lun–Vie 09:00 hs' };
  } catch {
    return { isOpen: true, label: 'Libertad 194, Córdoba', nextHint: 'Lun–Vie 09:00 a 17:30 hs' };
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
  { id: 'terminaciones', label: 'Zócalos & Línea Choys' },
  { id: 'kekol', label: 'Insumos Kekol' },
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
      'Hola RevesCord! Me interesa asesorarme sobre pisos de Parquet Macizo / Entablonados. ¿Podemos conversarlo?',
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
      'Hola RevesCord! Quiero consultar por el servicio de Pulido SIN POLVILLO y restauración de piso de madera.',
  },
  {
    id: 'vinilicos-spc',
    title: 'Pisos Vinílicos Símil Madera (SPC / LVT)',
    subtitle: 'Colocación directa sobre cerámica existente',
    category: 'vinilicos',
    categoryLabel: 'Vinílicos',
    image: '/images/vinyl-floor.jpg',
    tag: '100% Resistente al Agua',
    description:
      'Transformá tu casa sin romper cerámicos ni hacer escombros. Pisos vinílicos de alto tránsito con textura sincronizada de madera real, ideales para livings, cocinas, locales y renovaciones express.',
    specs: [
      { label: 'Resistencia', value: '100% Impermeable' },
      { label: 'Instalación', value: 'Sobre cerámica / carpeta' },
      { label: 'Tránsito', value: 'Residencial y Comercial' },
      { label: 'Obra', value: 'Limpia y en 24–48 hs' },
    ],
    highlights: [
      'Se instala directo sobre tu piso cerámico sin demolición',
      'Tacto cálido, acústica silenciosa y mantenimiento mínimo',
      'Amplia paleta de tonos roble nórdico, miel y nogal en showroom',
    ],
    whatsappQuery:
      'Hola RevesCord! Quiero consultar por Pisos Vinílicos símil madera (SPC/LVT) para colocar sobre mi piso actual.',
  },
  {
    id: 'flotantes-escaleras',
    title: 'Pisos Flotantes & Revestimiento de Escaleras',
    subtitle: 'Encastre de alta precisión AC4 / AC5',
    category: 'flotantes',
    categoryLabel: 'Flotantes & Escaleras',
    image: '/images/floating-stairs.jpg',
    tag: 'Terminación de Obra',
    description:
      'Pisos flotantes melamínicos y de ingeniería de alto tránsito con revestimiento a medida de escaleras, narices de escalón y contra-huellas perfectamente alineadas.',
    specs: [
      { label: 'Clasificación', value: 'AC4 / AC5 Alto Tránsito' },
      { label: 'Sistema', value: 'Click hermético + manta' },
      { label: 'Escaleras', value: 'Peldaños y narices a medida' },
      { label: 'Asesoramiento', value: 'Venta y colocación propia' },
    ],
    highlights: [
      'Especialistas en revestir escaleras de cemento o cerámica en madera',
      'Cortes limpios a 45° y perfilería de transición exacta',
      'Renovación estética inmediata de dormitorios y estar',
    ],
    whatsappQuery:
      'Hola RevesCord! Me gustaría consultar por Pisos Flotantes y/o revestimiento de escaleras.',
  },
  {
    id: 'zocalos-choys',
    title: 'Zócalos, Línea Choys & Porcellanatos',
    subtitle: 'Molduras arquitectónicas y revestimientos',
    category: 'terminaciones',
    categoryLabel: 'Terminaciones',
    image: '/images/wood-craft-kekol.jpg',
    tag: 'Showroom Libertad 194',
    description:
      'El detalle que eleva toda la obra: zócalos en madera maciza, MDF prepintado y PVC, perfilería metálica, línea Choys y selección de porcellanatos para un cierre impecable entre piso y muro.',
    specs: [
      { label: 'Líneas', value: 'Zócalos · Línea Choys' },
      { label: 'Materiales', value: 'Madera, EPS/PVC y MDF' },
      { label: 'Complementos', value: 'Varillas, reductores, umbrales' },
      { label: 'Disponibilidad', value: 'Muestrario en showroom' },
    ],
    highlights: [
      'Muestrario físico de tonos y perfiles en Libertad 194',
      'Asesoramiento conjunto para arquitectos, estudios y particulares',
      'Combinación exacta de color entre piso, zócalo y escalera',
    ],
    whatsappQuery:
      'Hola RevesCord! Quiero consultar por Zócalos, Línea Choys y terminaciones en stock.',
  },
  {
    id: 'insumos-kekol',
    title: 'Línea Profesional KEKOL — Distribuidor Oficial',
    subtitle: 'Hidrolacas · Plastificantes · Adhesivos · Cuidado',
    category: 'kekol',
    categoryLabel: 'Distribuidor Oficial',
    image: '/images/stage-3d-kekol.jpg',
    tag: 'Distribuidor Oficial',
    description:
      'Somos distribuidores oficiales de Kekol en Córdoba. Venta al público y a profesionales colocadores de adhesivos poliuretánicos y vinílicos, hidrolacas base agua, lacas poliuretánicas y limpiadores neutros.',
    specs: [
      { label: 'Marca', value: 'KEKOL Industria Líder' },
      { label: 'Productos', value: 'Lacas, adhesivos y primers' },
      { label: 'Mantenimiento', value: 'Limpiadores y restauradores' },
      { label: 'Clientes', value: 'Particulares y colocadores' },
    ],
    highlights: [
      'Stock original garantizado y fecha de lote fresca',
      'Te asesoramos sobre el consumo exacto por m² según tu madera',
      'Insumos para instalación de parquet, flotantes y vinílicos',
    ],
    whatsappQuery:
      'Hola RevesCord! Quiero consultar sobre stock y asesoramiento en productos oficiales KEKOL (adhesivos / hidrolacas / mantenimiento).',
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
    code: 'K-HIDRO',
    name: 'Hidrolacas Poliuretánicas',
    type: 'Base Acuosa · Sin Olor',
    desc: 'Protección de alto tránsito en acabado mate, satinado o brillante. Mantiene el tono natural de la madera.',
  },
  {
    code: 'K-PLAST',
    name: 'Plastificantes Poliuretánicos',
    type: 'Máxima Dureza Superficial',
    desc: 'Lacas de altísima resistencia a la abrasión e impactos, con realce cálido de veta y brillo duradero.',
  },
  {
    code: 'K-ADH',
    name: 'Adhesivos Profesionales',
    type: 'Parquet · Vinílicos · Flotantes',
    desc: 'Colas poliuretánicas, acrílicas y especiales para fijación segura sobre carpetas, pisos radiantes y cerámicas.',
  },
  {
    code: 'K-CARE',
    name: 'Limpiadores & Restauradores',
    type: 'Cuidado Post-Obra',
    desc: 'Limpiadores de pH neutro y renovadores que extienden la vida del hidrolaqueado y el brillo sin opacar.',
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
