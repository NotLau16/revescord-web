import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote, Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/revescord';

export function ReviewsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setActive((i) => (i + 1) % REVIEWS.length);

  return (
    <section
      id="resenas"
      className="relative bg-[#F6F1E9] text-[#1A1410] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid-light opacity-70" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8332B] mb-4">
              <Star className="w-3.5 h-3.5 fill-[#C8332B]" />
              Reseñas Verificadas en Córdoba
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] tracking-tight">
              La confianza construida{' '}
              <span className="italic font-light text-[#C8332B]">obra tras obra.</span>
            </h2>
          </div>

          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-2xl border border-[#1A1410]/15 bg-[#EBE3D6] hover:bg-[#1A1410] hover:text-[#F6F1E9] px-5 py-3.5 transition-colors group self-start md:self-end"
          >
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < 4 ? 'text-[#C8332B] fill-[#C8332B]' : 'text-[#C8332B]/40 fill-[#C8332B]/40'
                    }`}
                  />
                ))}
                <span className="ml-1.5 font-mono text-xs font-bold">{BUSINESS.googleRating}</span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70 mt-0.5">
                Ver {BUSINESS.googleReviewsCount} reseñas en Google Maps
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>
        </div>

        {/* Featured Animated Spotlight Review + Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-[#140F0C] text-[#F6F1E9] p-8 sm:p-11 flex flex-col justify-between relative overflow-hidden shadow-[0_24px_70px_rgba(26,20,16,0.2)]">
            <Quote className="w-12 h-12 text-[#C8332B]/40 mb-6" />

            <div className="min-h-[168px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-xl sm:text-2xl lg:text-[1.68rem] leading-relaxed text-[#F6F1E9]">
                    “{REVIEWS[active].quote}”
                  </p>
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-base text-[#E2C193]">
                        {REVIEWS[active].author}
                      </div>
                      <div className="font-mono text-[11px] text-[#F6F1E9]/55">
                        {REVIEWS[active].source}
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(REVIEWS[active].rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-[#C99B63] fill-[#C99B63]" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 pt-6 border-t border-[#F6F1E9]/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Ver reseña ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      active === idx ? 'w-8 bg-[#C8332B]' : 'w-2 bg-[#F6F1E9]/25 hover:bg-[#F6F1E9]/50'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Reseña anterior"
                  className="w-10 h-10 rounded-full border border-[#F6F1E9]/18 hover:bg-[#C8332B] hover:border-[#C8332B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Siguiente reseña"
                  className="w-10 h-10 rounded-full border border-[#F6F1E9]/18 hover:bg-[#C8332B] hover:border-[#C8332B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Side Stack of Real Testimonials */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 justify-between">
            {REVIEWS.map((rev, idx) => (
              <button
                key={rev.author}
                type="button"
                onClick={() => setActive(idx)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                  active === idx
                    ? 'bg-[#EBE3D6] border-[#C8332B] shadow-md'
                    : 'bg-white/60 border-[#1A1410]/10 hover:bg-[#EBE3D6]/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[#1A1410]">{rev.author}</span>
                  <span className="font-mono text-[10px] text-[#C8332B]">★★★★★</span>
                </div>
                <p className="mt-1 text-xs text-[#52463C] line-clamp-2 leading-relaxed">
                  “{rev.quote}”
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
