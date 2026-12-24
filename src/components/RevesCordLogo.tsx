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
  const resolvedVariant = variant ?? theme;
  const src =
    resolvedVariant === 'dark'
      ? '/images/revescord-logo-dark.png'
      : '/images/revescord-logo-light.png';

  const heightClass = {
    sm: 'h-10 sm:h-11',
    md: 'h-14 sm:h-16',
    lg: 'h-32 sm:h-40',
  }[size];

  if (animated) {
    return (
      <motion.img
        src={src}
        alt="RevesCord"
        draggable={false}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`${heightClass} w-auto object-contain select-none shrink-0`}
      />
    );
  }

  return (
    <img
      src={src}
      alt="RevesCord"
      draggable={false}
      className={`${heightClass} w-auto object-contain select-none shrink-0`}
    />
  );
}
