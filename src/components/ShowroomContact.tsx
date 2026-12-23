import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppLink, getCordobaOpenStatus } from '../data/revescord';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { RevesCordCustomMap } from './RevesCordCustomMap';

export function ShowroomContact() {
  const [copied, setCopied] = useState(false);
  const status = getCordobaOpenStatus();

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText('Libertad 194, X5000FGD, Córdoba, Argentina');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silent
    }
  };

  return (
    <section
      id="showroom"
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-4">
              <MapPin className="w-3.5 h-3.5 text-[#C8332B]" />
              Visitá Nuestro Showroom en el Centro de Córdoba
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight">
              Tocá las maderas y elegí tu{' '}
              <span className="italic font-light text-[#E2C193]">piso en persona.</span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#F6F1E9]/12 bg-[#17120E] px-5 py-3.5">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  status.isOpen ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]' : 'bg-[#C99B63]'
                }`}
              />
              <div>
                <div className="text-sm font-semibold text-[#F6F1E9]">{status.label}</div>
                <div className="font-mono text-[11px] text-[#F6F1E9]/60">{status.nextHint}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Showroom Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left: Real Showroom Details & Direct Contact Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Real Storefront Photo Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border border-[#F6F1E9]/15 aspect-[16/10] group"
            >
              <img
                src="/images/showroom-fachada.jpg"
                alt="Frente del local RevesCord en Libertad 194, Córdoba"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09] via-[#0E0B09]/25 to-transparent" />
              <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E2C193]">
                    Local Comercial · Córdoba Capital
                  </div>
                  <div className="font-serif text-xl text-[#F6F1E9]">
                    Libertad 194 (casi esq. Alvear)
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E0B09]/85 border border-[#F6F1E9]/20 hover:border-[#C8332B] px-3 py-1.5 font-mono text-[10px] text-[#F6F1E9] cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      Copiada
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-[#C99B63]" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Hours Card */}
            <div className="rounded-3xl border border-[#F6F1E9]/12 bg-[#15100D] p-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C99B63] mb-4">
                <Clock className="w-3.5 h-3.5 text-[#C8332B]" />
                Horarios de Atención
              </div>
              <div className="space-y-2.5">
                {BUSINESS.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between gap-4 text-xs sm:text-sm py-1.5 border-b border-[#F6F1E9]/8 last:border-0"
                  >
                    <span className="text-[#F6F1E9]/70">{h.days}</span>
                    <span className="font-mono text-xs text-[#F6F1E9] text-right">{h.schedule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Channels */}
            <div className="rounded-3xl border border-[#F6F1E9]/12 bg-[#15100D] p-6 space-y-3">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Quiero hacerles una consulta directa sobre pisos y asesoramiento.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#C8332B] hover:bg-[#E0443B] px-5 py-3.5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5" />
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider opacity-85">
                      WhatsApp Principal & Catálogo
                    </div>
                    <div className="font-semibold text-sm tabular-nums">
                      {BUSINESS.whatsappPrimary}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppLink('Hola RevesCord! Quiero hacer una consulta.', true)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl border border-[#F6F1E9]/12 hover:border-[#C99B63]/50 bg-[#0E0B09] px-4 py-3 transition-colors"
                >
                  <div className="font-mono text-[10px] text-[#C99B63] uppercase">WhatsApp 2</div>
                  <div className="mt-0.5 text-xs sm:text-sm font-medium tabular-nums">
                    {BUSINESS.whatsappSecondary}
                  </div>
                </a>

                <a
                  href={BUSINESS.phoneLandlineHref}
                  className="rounded-2xl border border-[#F6F1E9]/12 hover:border-[#C99B63]/50 bg-[#0E0B09] px-4 py-3 transition-colors"
                >
                  <div className="font-mono text-[10px] text-[#C99B63] uppercase flex items-center gap-1">
                    <Phone className="w-3 h-3" /> Fijo Local
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-medium tabular-nums">
                    {BUSINESS.phoneLandline}
                  </div>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F6F1E9]/70">
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#E2C193] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C8332B]" />
                  {BUSINESS.email}
                </a>
                <div className="flex items-center gap-2">
                  <a
                    href={BUSINESS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram de RevesCord"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E9]/15 px-3 py-1.5 hover:border-[#C8332B] hover:text-[#F6F1E9] transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    {BUSINESS.instagramHandle}
                  </a>
                  <a
                    href={BUSINESS.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook de RevesCord"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E9]/15 px-3 py-1.5 hover:border-[#C8332B] hover:text-[#F6F1E9] transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Custom Brand-Styled Interactive MapLibre Map */}
          <div className="lg:col-span-7 flex flex-col">
            <RevesCordCustomMap />
          </div>
        </div>
      </div>
    </section>
  );
}
