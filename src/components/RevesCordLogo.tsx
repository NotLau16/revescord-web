import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface RevesCordLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function RevesCordLogo({
  variant,
  size = 'md',
  animated = false,
}: RevesCordLogoProps) {
  const { theme } = useTheme();
  const effectiveVariant = variant ?? theme;
  const sizes = {
    sm: { icon: 34, title: 'text-xl' },
    md: { icon: 42, title: 'text-2xl' },
    lg: { icon: 64, title: 'text-4xl sm:text-5xl' },
  }[size];

  const cordColor = effectiveVariant === 'dark' ? 'text-[#F6F1E9]' : 'text-[#1A1410]';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Authentic geometric RevesCord crimson bowtie/parquet mark */}
      <svg
        width={sizes.icon}
        height={sizes.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <motion.path
          d="M11 8L49 15L35.5 32L53 56L15 49L28.5 32L11 8Z"
          fill="#C8332B"
          stroke="#E0443B"
          strokeWidth="1.5"
          initial={animated ? { pathLength: 0, fillOpacity: 0 } : false}
          animate={animated ? { pathLength: 1, fillOpacity: 1 } : undefined}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M28.5 32H35.5"
          stroke="#F6F1E9"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          initial={animated ? { pathLength: 0 } : false}
          animate={animated ? { pathLength: 1 } : undefined}
          transition={{ duration: 0.5, delay: 0.4 }}
        />
      </svg>

      <div className="flex flex-col leading-none">
        <div className={`font-sans font-bold tracking-tight ${sizes.title}`}>
          <span className="text-[#C8332B]">Reves</span>
          <span className={cordColor}>Cord</span>
        </div>
      </div>
    </div>
  );
}
