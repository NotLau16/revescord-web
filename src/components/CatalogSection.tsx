import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Layers, SlidersHorizontal, X } from 'lucide-react';
import {
  BUSINESS,
  CATALOG_CATEGORIES,
  CATALOG_ITEMS,
  CatalogCategory,
  CatalogItem,
  buildWhatsAppLink,
} from '../data/revescord';

export function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('todos');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filtered =
    activeCategory === 'todos'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="catalogo"
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-55" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-4">
              <Layers className="w-3.5 h-3.5 text-[#C8332B]" />
              Soluciones Integrales en Pisos
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] tracking-tight">
              Materiales nobles,{' '}
              <span className="italic font-light text-[#E2C193]">colocación de precisión.</span>
            </h2>
          </div>

          <a
            href={buildWhatsAppLink(
              'Hola RevesCord! Estuve viendo los productos en la web y quiero consultar directamente con ustedes.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group self-start lg:self-end inline-flex items-center gap-2.5 rounded-full border border-[#C99B63]/35 bg-[#17120E] hover:border-[#C8332B] hover:bg-[#C8332B] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E9] transition-all"
          >
            <span>Consultar Directo por WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Animated layoutId Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-12 p-2 rounded-2xl border border-[#F6F1E9]/10 bg-[#140F0C]/90 w-fit">
          {CATALOG_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#F6F1E9]' : 'text-[#F6F1E9]/62 hover:text-[#F6F1E9]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalogFilterPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#C8332B] shadow-[0_6px_20px_rgba(200,51,43,0.4)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Morphing Editorial Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedItem(item)}
                className="group relative flex flex-col rounded-3xl border border-[#F6F1E9]/10 bg-[#15100D] overflow-hidden cursor-pointer hover:border-[#C99B63]/45 transition-all hover:-translate-y-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                {/* Image container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1611]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${item.imageClass ?? 'object-center'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15100D] via-[#15100D]/20 to-transparent" />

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
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C8332B] mb-2">
                      {item.categoryLabel}
                    </div>
                    <h3 className="font-serif text-2xl leading-snug text-[#F6F1E9] group-hover:text-[#E2C193] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-[#C99B63]/85">{item.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#F6F1E9]/68 line-clamp-3">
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
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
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
