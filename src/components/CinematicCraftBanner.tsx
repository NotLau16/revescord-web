import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '../data/revescord';

export function CinematicCraftBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const line1X = useTransform(scrollYProgress, [0, 1], ['8%', '-14%']);
  const line2X = useTransform(scrollYProgress, [0, 1], ['-12%', '10%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);

  return (
    <section
      ref={ref}
      className="relative py-28 sm:py-36 bg-[#0B0807] overflow-hidden border-y border-[#C99B63]/20 select-none"
    >
      {/* Parallax macro hardwood craft background */}
      <motion.img
        src="/images/wood-craft-kekol.jpg"
        alt="Maderas nobles y terminaciones arquitectónicas en RevesCord"
        style={{ scale: imgScale }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-32 contrast-110"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0B09] via-[#0E0B09]/55 to-[#0E0B09]" />

      {/* ETERNA-style Dual-Layer Kinetic Typography */}
      <div className="relative z-10 flex flex-col gap-3 sm:gap-5 overflow-hidden">
        <motion.div
          style={{ x: line1X }}
          className="whitespace-nowrap font-serif uppercase text-[11vw] sm:text-[7.5vw] leading-[0.92] tracking-[-0.03em]"
        >
          <span className="text-outline-ivory">PARQUET MACIZO</span>
          <span className="mx-6 text-[#C8332B]">·</span>
          <span className="italic font-light text-[#E2C193]">PULIDO SIN POLVILLO</span>
          <span className="mx-6 text-[#C8332B]">·</span>
          <span className="text-outline-ivory">ENTABLONADOS</span>
        </motion.div>

        <motion.div
          style={{ x: line2X }}
          className="whitespace-nowrap font-serif uppercase text-[11vw] sm:text-[7.5vw] leading-[0.92] tracking-[-0.03em]"
        >
          <span className="text-[#F6F1E9]">VINÍLICOS SPC</span>
          <span className="mx-6 text-[#C99B63]">·</span>
          <span className="text-outline-gold">OFICIAL KEKOL</span>
          <span className="mx-6 text-[#C99B63]">·</span>
          <span className="italic font-light text-[#F6F1E9]">LIBERTAD 194</span>
        </motion.div>
      </div>

      {/* Center Editorial Callout */}
      <div className="relative z-20 max-w-2xl mx-auto text-center px-6 mt-12">
        <p className="text-sm sm:text-base text-[#F6F1E9]/78 leading-relaxed font-light">
          Asesoramiento directo en nuestro showroom del centro de Córdoba para particulares,
          arquitectos y colocadores.
        </p>
        <div className="mt-6">
          <a
            href={buildWhatsAppLink(
              'Hola RevesCord! Quiero consultarles directamente por pisos y asesoramiento para mi ambiente.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#C99B63]/45 bg-[#16110D]/85 hover:bg-[#C8332B] hover:border-[#C8332B] px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#F6F1E9] backdrop-blur-md transition-all"
          >
            <span>Hablar Directo con RevesCord</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
