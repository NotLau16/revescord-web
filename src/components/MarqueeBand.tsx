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
            <span className="h-1.5 w-1.5 rounded-full bg-[#C8332B] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
