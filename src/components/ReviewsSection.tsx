import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Quote, Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/revescord';

const AUTO_ADVANCE_MS = 4000;

export function ReviewsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);

  const prev = () => setActive((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setActive((i) => (i + 1) % REVIEWS.length);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % REVIEWS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [active, paused]);

  return (
    <section
      id="resenas"
      className="relative bg-[#F6F1E9] text-[#1A1410] py-12 sm:py-16 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid-light opacity-70" />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C8332B] mb-2">
              <Star className="w-3 h-3 fill-[#C8332B]" />
              Reseñas Verificadas
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl leading-[1.08] tracking-tight">
              La confianza construida{' '}
              <span className="italic font-light text-[#C8332B]">obra tras obra.</span>
            </h2>
          </div>

          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl border border-[#1A1410]/15 bg-[#EBE3D6] hover:bg-[#1A1410] hover:text-[#F6F1E9] px-4 py-2.5 transition-colors self-start sm:self-end shrink-0"
          >
            <div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 ${
                      i < 4 ? 'text-[#C8332B] fill-[#C8332B]' : 'text-[#C8332B]/40 fill-[#C8332B]/40'
                    }`}
                  />
                ))}
                <span className="ml-1 font-mono text-[11px] font-bold">{BUSINESS.googleRating}</span>
              </div>
              <div className="font-mono text-[9.5px] uppercase tracking-wider opacity-70 mt-0.5">
                {BUSINESS.googleReviewsCount} reseñas en Google
              </div>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Compact Auto-Advancing Featured Review Card (every 4 seconds) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="keep-dark max-w-3xl mx-auto rounded-2xl sm:rounded-3xl bg-[#140F0C] text-[#F6F1E9] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_18px_50px_rgba(26,20,16,0.18)]"
        >
          {/* Thin animated 4-second progress bar */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-[#F6F1E9]/10 overflow-hidden">
            {!paused && (
              <motion.div
                key={`progress-${active}`}
                className="h-full bg-gradient-to-r from-[#C8332B] to-[#E2C193] origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
              />
            )}
          </div>

          <Quote className="w-7 h-7 sm:w-8 sm:h-8 text-[#C8332B]/45 mb-3" />

          <div className="min-h-[112px] sm:min-h-[120px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="w-full"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-serif text-base sm:text-xl leading-relaxed text-[#F6F1E9]">
                  “{REVIEWS[active].quote}”
                </p>
                <div className="mt-4 sm:mt-5 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-semibold text-sm sm:text-base text-[#E2C193]">
                      {REVIEWS[active].author}
                    </div>
                    <div className="font-mono text-[11px] text-[#F6F1E9]/55">
                      {REVIEWS[active].source}
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {[...Array(REVIEWS[active].rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-[#C99B63] fill-[#C99B63]" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-5 pt-4 border-t border-[#F6F1E9]/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Ver reseña ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    active === idx ? 'w-6 bg-[#C8332B]' : 'w-1.5 bg-[#F6F1E9]/25 hover:bg-[#F6F1E9]/50'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Reseña anterior"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F6F1E9]/18 hover:bg-[#C8332B] hover:border-[#C8332B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Siguiente reseña"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#F6F1E9]/18 hover:bg-[#C8332B] hover:border-[#C8332B] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Lightweight Canal C TV Interview Facade (zero YouTube JS until user clicks Play) */}
        <div className="keep-dark max-w-3xl mx-auto mt-6 sm:mt-8 rounded-2xl sm:rounded-3xl bg-[#140F0C] text-[#F6F1E9] border border-[#F6F1E9]/10 overflow-hidden shadow-[0_18px_50px_rgba(26,20,16,0.16)]">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#F6F1E9]/10">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E2C193]">
                En la TV de Córdoba · Canal C
              </div>
              <div className="font-serif text-sm sm:text-base text-[#F6F1E9] leading-snug">
                RevesCord, la marca elegida por los cordobeses para sus pisos
              </div>
            </div>
            <a
              href="https://www.youtube.com/watch?v=Rwg8LDmRK3Y"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/25 hover:border-[#C99B63] bg-white/8 px-3.5 py-1.5 text-[11px] font-medium text-white whitespace-nowrap transition-colors"
            >
              Ver en YouTube
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative aspect-video bg-[#090706]">
            {playingVideo ? (
              <iframe
                src="https://www.youtube-nocookie.com/embed/Rwg8LDmRK3Y?autoplay=1&rel=0"
                title="Nota de Canal C Córdoba a RevesCord"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlayingVideo(true)}
                aria-label="Reproducir nota de Canal C sobre RevesCord"
                className="group relative w-full h-full cursor-pointer block focus:outline-none"
              >
                <img
                  src="/images/nota-canal-c.jpg"
                  alt="Entrevista de Canal C Córdoba en el local de RevesCord, Libertad 190"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090706]/70 via-[#090706]/20 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C8332B] group-hover:bg-[#E0443B] text-white flex items-center justify-center shadow-[0_14px_38px_rgba(200,51,43,0.55)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ml-1" />
                  </span>
                </span>
                <span className="absolute bottom-3.5 right-4 rounded-full bg-[#090706]/80 border border-[#F6F1E9]/15 px-3 py-1 text-[11px] font-medium text-[#F6F1E9] tabular-nums">
                  4:19 min
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
