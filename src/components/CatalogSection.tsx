import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import {
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  CatalogCategory,
  CatalogItem,
  buildWhatsAppLink,
} from '../data/revescord';

const SECTION_CATEGORIES = CATALOG_CATEGORIES.filter(
  (cat): cat is { id: Exclude<CatalogCategory, 'todos'>; label: string } => cat.id !== 'todos'
);

export function CatalogSection() {
  const [openCategories, setOpenCategories] = useState<Exclude<CatalogCategory, 'todos'>[]>([]);
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const toggleCategory = (id: Exclude<CatalogCategory, 'todos'>) => {
    setOpenCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="catalogo"
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-55" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] tracking-tight">
              Materiales nobles,{' '}
              <span className="italic font-light text-[#E2C193]">colocación de precisión.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F6F1E9]/68 leading-relaxed">
              Tocá las secciones que te interese ver para desplegar los materiales y sus fichas técnicas.
            </p>
          </div>
        </div>

        {/* Collapsible Category Sections (all closed by default) */}
        <div className="space-y-3 sm:space-y-4">
          {SECTION_CATEGORIES.map((cat) => {
            const items = CATALOG_ITEMS.filter((item) => item.category === cat.id);
            const isOpen = openCategories.includes(cat.id);
            const panelId = `catalog-section-${cat.id}`;
            const countLabel = items.length === 1 ? '1 opción' : `${items.length} opciones`;

            return (
              <div
                key={cat.id}
                className={`rounded-3xl border transition-colors overflow-hidden ${
                  isOpen
                    ? 'border-[#C99B63]/40 bg-[#140F0C]'
                    : 'border-[#F6F1E9]/10 bg-[#140F0C]/80 hover:border-[#C99B63]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                        isOpen ? 'bg-[#C8332B] shadow-[0_0_12px_rgba(200,51,43,0.7)]' : 'bg-[#C99B63]/55 group-hover:bg-[#E2C193]'
                      }`}
                    />
                    <div className="min-w-0">
                      <h3
                        className={`font-serif text-xl sm:text-2xl leading-snug transition-colors ${
                          isOpen ? 'text-[#E2C193]' : 'text-[#F6F1E9] group-hover:text-[#E2C193]'
                        }`}
                      >
                        {cat.label}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#F6F1E9]/52 truncate">
                        {countLabel} · {items.map((item) => item.categoryLabel).filter((v, i, a) => a.indexOf(v) === i).join(' / ')}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`hidden sm:inline-block rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        isOpen
                          ? 'bg-[#C8332B]/18 text-[#E2C193]'
                          : 'bg-[#F6F1E9]/6 text-[#F6F1E9]/65 group-hover:text-[#F6F1E9]'
                      }`}
                    >
                      {isOpen ? 'Ocultar' : 'Ver'}
                    </span>
                    <span
                      className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all ${
                        isOpen
                          ? 'bg-[#C8332B] border-[#C8332B] text-[#F6F1E9]'
                          : 'border-[#F6F1E9]/15 text-[#F6F1E9]/80 group-hover:border-[#C99B63] group-hover:text-[#E2C193]'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-1 border-t border-[#F6F1E9]/8">
                        <div
                          className={`mt-5 grid gap-5 sm:gap-6 ${
                            items.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {items.map((item) => {
                            const isSingle = items.length === 1;
                            return (
                              <article
                                key={item.id}
                                onClick={() => setSelectedItem(item)}
                                className={`group relative rounded-3xl border border-[#F6F1E9]/10 bg-[#15100D] overflow-hidden cursor-pointer hover:border-[#C99B63]/45 transition-all hover:-translate-y-1 shadow-[0_20px_50px_rgba(0,0,0,0.45)] ${
                                  isSingle ? 'grid md:grid-cols-12' : 'flex flex-col'
                                }`}
                              >
                                {/* Image container */}
                                <div
                                  className={`relative overflow-hidden bg-[#1D1611] ${
                                    isSingle
                                      ? 'aspect-[4/3] md:aspect-auto md:col-span-5 md:min-h-[260px]'
                                      : 'aspect-[4/3]'
                                  }`}
                                >
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${item.imageClass ?? 'object-center'}`}
                                  />
                                  <div
                                    className={`absolute inset-0 bg-gradient-to-t from-[#15100D] via-[#15100D]/20 to-transparent ${
                                      isSingle ? 'md:bg-gradient-to-r md:from-transparent md:to-[#15100D]/80' : ''
                                    }`}
                                  />

                                  {/* Animated Blueprint Corner Brackets on Hover */}
                                  <div className="pointer-events-none absolute inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#E2C193]" />
                                    <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#E2C193]" />
                                    <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#C8332B]" />
                                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C8332B]" />
                                  </div>

                                  {/* Top Tag */}
                                  <div className="absolute top-4 left-4 rounded-full bg-[#0E0B09]/80 backdrop-blur-md border border-[#F6F1E9]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#E2C193]">
                                    {item.tag}
                                  </div>
                                </div>

                                {/* Card Body */}
                                <div
                                  className={`p-6 flex-1 flex flex-col justify-between ${
                                    isSingle ? 'md:col-span-7 md:p-8' : ''
                                  }`}
                                >
                                  <div>
                                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8332B] mb-2">
                                      {item.categoryLabel}
                                    </div>
                                    <h4 className="font-serif text-2xl sm:text-[1.7rem] leading-snug text-[#F6F1E9] group-hover:text-[#E2C193] transition-colors">
                                      {item.title}
                                    </h4>
                                    <p className="mt-1.5 font-mono text-xs text-[#C99B63]/85">
                                      {item.subtitle}
                                    </p>
                                    <p className="mt-3 text-sm leading-relaxed text-[#F6F1E9]/68">
                                      {item.description}
                                    </p>
                                  </div>

                                  <div className="mt-6 pt-4 border-t border-[#F6F1E9]/10 flex items-center justify-between">
                                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#F6F1E9]/75 group-hover:text-[#F6F1E9]">
                                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#C8332B]" />
                                      Ver ficha técnica
                                    </span>
                                    <span className="w-9 h-9 rounded-full border border-[#F6F1E9]/15 group-hover:bg-[#C8332B] group-hover:border-[#C8332B] flex items-center justify-center transition-colors">
                                      <ArrowUpRight className="w-4 h-4 text-[#F6F1E9]" />
                                    </span>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Animated Technical Spec Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[80] bg-[#0E0B09]/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="catalog-modal-title"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl border border-[#C99B63]/30 bg-[#15100D] text-[#F6F1E9] overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.75)] my-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar ficha técnica"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#0E0B09]/80 border border-[#F6F1E9]/20 flex items-center justify-center text-[#F6F1E9] hover:bg-[#C8332B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-12">
                <div className="md:col-span-5 relative min-h-[220px] md:min-h-full">
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className={`absolute inset-0 w-full h-full object-cover ${selectedItem.imageClass ?? 'object-center'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15100D] via-transparent to-transparent md:bg-gradient-to-r" />
                  <div className="absolute bottom-4 left-4 rounded-full bg-[#C8332B] px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#F6F1E9]">
                    {selectedItem.tag}
                  </div>
                </div>

                <div className="md:col-span-7 p-6 sm:p-8">
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C99B63]">
                    Ficha Técnica · {selectedItem.categoryLabel}
                  </div>
                  <h3 id="catalog-modal-title" className="mt-2 font-serif text-2xl sm:text-3xl text-[#F6F1E9]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6F1E9]/75">
                    {selectedItem.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {selectedItem.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-[#F6F1E9]/10 bg-[#0E0B09]/70 p-3"
                      >
                        <div className="font-mono text-[10px] uppercase tracking-wider text-[#C99B63]/80">
                          {spec.label}
                        </div>
                        <div className="mt-0.5 text-xs sm:text-sm font-medium text-[#F6F1E9]">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {selectedItem.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F6F1E9]/82">
                        <Check className="w-4 h-4 text-[#C8332B] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildWhatsAppLink(selectedItem.whatsappQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F1E9] transition-colors"
                    >
                      Consultar por WhatsApp
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#showroom"
                      onClick={() => setSelectedItem(null)}
                      className="inline-flex items-center justify-center rounded-full border border-[#F6F1E9]/20 hover:border-[#C99B63] px-5 py-3.5 text-xs sm:text-sm font-medium text-[#F6F1E9] transition-colors"
                    >
                      Ver en el Local
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
