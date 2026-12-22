import { motion } from 'framer-motion';

const ITEMS = [
  'PARQUET MACIZO & ENTABLONADOS',
  'PULIDO 100% SIN POLVILLO',
  'DISTRIBUIDOR OFICIAL KEKOL',
  'PISOS VINÍLICOS SPC SOBRE CERÁMICA',
  'PISOS FLOTANTES & ESCALERAS',
  'HIDROLAQUEADO & PLASTIFICADO',
  'ZÓCALOS & LÍNEA CHOYS',
  '+41 AÑOS DE TRAYECTORIA EN CÓRDOBA',
];

export function MarqueeBand() {
  return (
    <div className="relative overflow-hidden border-y border-[#C99B63]/20 bg-[#140F0C] py-4 select-none">
      <div className="flex w-max animate-marquee-slow items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-mono text-xs sm:text-[13px] tracking-[0.22em] text-[#F6F1E9]/88 font-medium">
              {item}
            </span>
            <motion.svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="shrink-0"
            >
              <path d="M2 2L13 4L9.5 8L14 14L3 12L6.5 8L2 2Z" fill="#C8332B" />
            </motion.svg>
          </div>
        ))}
      </div>
    </div>
  );
}
