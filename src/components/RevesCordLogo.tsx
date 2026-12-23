import { motion } from 'framer-motion';

interface RevesCordLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function RevesCordLogo({
  size = 'md',
  animated = false,
}: RevesCordLogoProps) {
  const heightClass = {
    sm: 'h-10 sm:h-11',
    md: 'h-14 sm:h-16',
    lg: 'h-32 sm:h-40',
  }[size];

  if (animated) {
    return (
      <motion.img
        src="/images/revescord-logo-original.png"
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
      src="/images/revescord-logo-original.png"
      alt="RevesCord"
      draggable={false}
      className={`${heightClass} w-auto object-contain select-none shrink-0`}
    />
  );
}
