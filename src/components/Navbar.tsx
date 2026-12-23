import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { RevesCordLogo } from './RevesCordLogo';
import { BUSINESS, buildWhatsAppLink, getCordobaOpenStatus } from '../data/revescord';
import { useTheme } from '../context/ThemeContext';

const NAV_LINKS = [
  { href: '#coleccion-3d', label: 'Escenario 3D' },
  { href: '#sin-polvillo', label: 'Sin Polvillo' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#acabados', label: 'Acabados' },
  { href: '#kekol', label: 'Oficial Kekol' },
  { href: '#asesor', label: 'Asesoría' },
  { href: '#showroom', label: 'Ubicación' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 });
  const [status, setStatus] = useState(() => getCordobaOpenStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getCordobaOpenStatus());
    }, 60_000);
    return () => clearInterval(interval);
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 48);
  });

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Continuous top scroll progress laser beam */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[72] h-[2.5px] bg-gradient-to-r from-[#C8332B] via-[#E0443B] to-[#C99B63] origin-left pointer-events-none"
        style={{ scaleX: smoothProgress }}
      />

      {/* Live Open / Closed Status Strip at the very top */}
      <a
        href="#showroom"
        onClick={() => setMobileOpen(false)}
        aria-label={`${status.label} — ${status.nextHint}. Ver horarios y ubicación`}
        className={`fixed top-0 inset-x-0 z-[69] h-8 px-4 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium border-b transition-colors backdrop-blur-md ${
          status.isOpen
            ? 'bg-[#0C1712]/95 border-emerald-400/20 text-[#F6F1E9]'
            : 'bg-[#120E0B]/95 border-[#C99B63]/20 text-[#F6F1E9]/90'
        }`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          {status.isOpen && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${
              status.isOpen ? 'bg-emerald-400' : 'bg-[#C99B63]'
            }`}
          />
        </span>
        <span
          className={`font-semibold whitespace-nowrap ${
            status.isOpen ? 'text-emerald-300' : 'text-[#E2C193]'
          }`}
        >
          {status.isOpen ? 'Abierto ahora' : status.label === 'Receso Mediodía' ? 'Receso mediodía' : 'Cerrado ahora'}
        </span>
        <span className="text-[#F6F1E9]/35">·</span>
        <span className="text-[#F6F1E9]/78 whitespace-nowrap truncate">{status.nextHint}</span>
        <span className="hidden sm:inline text-[#F6F1E9]/35">·</span>
        <span className="hidden sm:inline text-[#F6F1E9]/62 whitespace-nowrap">
          Libertad 190, Córdoba
        </span>
      </a>

      <header
        className={`fixed top-8 inset-x-0 z-[68] transition-all duration-500 ${
          mobileOpen
            ? 'py-4 bg-[#0E0B09] border-b border-[#F6F1E9]/10'
            : scrolled
              ? 'py-3 bg-[#0E0B09]/88 backdrop-blur-xl border-b border-[#F6F1E9]/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
              : 'py-4 sm:py-5 bg-gradient-to-b from-[#0E0B09]/85 via-[#0E0B09]/40 to-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-6">
          <a
            href="#inicio"
            aria-label="RevesCord Inicio"
            onClick={() => setMobileOpen(false)}
            className="group shrink-0"
          >
            <RevesCordLogo size="sm" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-[#F6F1E9]/10 bg-[#17120E]/65 px-2 py-1.5 backdrop-blur-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap px-3 xl:px-3.5 py-1.5 rounded-full text-[11.5px] xl:text-xs font-medium tracking-wide text-[#F6F1E9]/78 hover:text-[#F6F1E9] hover:bg-[#F6F1E9]/8 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F6F1E9]/15 bg-[#17120E]/80 text-[#E2C193] hover:border-[#C99B63] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={buildWhatsAppLink(
                'Hola RevesCord! Estuve viendo su web y quiero hacer una consulta directa con ustedes.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex group whitespace-nowrap shrink-0 items-center gap-2 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F6F1E9] shadow-[0_8px_24px_rgba(200,51,43,0.35)] transition-all hover:-translate-y-0.5"
            >
              <span>Consultá por WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F6F1E9]/15 bg-[#17120E]/80 text-[#F6F1E9] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[65] lg:hidden bg-[#0E0B09]/98 backdrop-blur-2xl pt-28 px-6 pb-10 flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain"
          >
            <nav className="flex flex-col gap-1 shrink-0">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="py-3 border-b border-[#F6F1E9]/10 font-serif text-[1.45rem] text-[#F6F1E9] hover:text-[#E2C193] transition-colors flex items-center"
                >
                  <span>{link.label}</span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-3 shrink-0 pb-2">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#F6F1E9]/65 px-1">
                <span className="truncate">{BUSINESS.addressShort}</span>
                <span className="shrink-0">{status.label}</span>
              </div>
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Quiero hacer una consulta directa sobre pisos y asesoramiento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C8332B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E9]"
              >
                Consultar por WhatsApp ({BUSINESS.whatsappPrimary})
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href={BUSINESS.phoneLandlineHref}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#F6F1E9]/15 px-6 py-3 text-sm text-[#F6F1E9]/85"
              >
                <Phone className="w-4 h-4 text-[#C99B63] shrink-0" />
                Llamar al Showroom: {BUSINESS.phoneLandline}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
