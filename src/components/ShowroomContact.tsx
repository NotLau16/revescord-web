import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppLink, getCordobaOpenStatus } from '../data/revescord';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { RevesCordCustomMap } from './RevesCordCustomMap';

export function ShowroomContact() {
  const status = getCordobaOpenStatus();

  return (
    <section
      id="showroom"
      className="relative bg-[#0E0B09] text-[#F6F1E9] py-24 sm:py-32 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 architectural-grid opacity-45" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        {/* Clean Editorial Heading */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C99B63] mb-3.5">
            <MapPin className="w-3.5 h-3.5 text-[#C8332B]" />
            Visitá Nuestro Showroom en el Centro de Córdoba
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl leading-[1.04] tracking-tight">
            Tocá las maderas y elegí tu{' '}
            <span className="italic font-light text-[#E2C193]">piso en persona.</span>
          </h2>
        </div>

        {/* TOP ROW: Map Spotlight (LEFT) + Storefront & Interior Photos (RIGHT) */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col order-2 lg:order-1">
            <RevesCordCustomMap />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 order-1 lg:order-2">
            {/* Storefront Exterior Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="keep-dark relative flex-1 rounded-3xl overflow-hidden border border-[#F6F1E9]/15 min-h-[240px] lg:min-h-[230px] group shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <img
                src="/images/showroom-fachada.jpg"
                alt="Frente del local RevesCord en Libertad 190, Córdoba"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09]/92 via-[#0E0B09]/18 to-transparent" />
              <div className="absolute bottom-4 inset-x-4 flex items-end justify-between gap-3">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E2C193]">
                    Local Comercial · Córdoba Capital
                  </div>
                  <div className="font-serif text-lg sm:text-xl text-[#F6F1E9] mt-0.5">
                    Libertad 190 (casi esq. Alvear)
                  </div>
                </div>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] border border-[#C8332B] px-3 py-1.5 text-[11px] font-semibold text-[#F6F1E9] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  Abrir ubicación
                </a>
              </div>
            </motion.div>

            {/* Showroom Interior Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="keep-dark relative flex-1 rounded-3xl overflow-hidden border border-[#F6F1E9]/15 min-h-[240px] lg:min-h-[230px] group shadow-[0_24px_70px_rgba(0,0,0,0.45)]"
            >
              <img
                src="/images/showroom-interior.jpg"
                alt="Interior del showroom RevesCord con exhibidor de muestras de pisos y asesoramiento"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09]/92 via-[#0E0B09]/15 to-transparent" />
              <div className="absolute bottom-4 inset-x-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E2C193]">
                  Por dentro · Showroom Real
                </div>
                <div className="font-serif text-lg sm:text-xl text-[#F6F1E9] mt-0.5">
                  Muestrario y asesoramiento en persona
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM ROW: Balanced 3-Column Bento Info Strip */}
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
          {/* Col 1: Hours */}
          <div className="lg:col-span-4 rounded-3xl border border-[#F6F1E9]/12 bg-[#15100D] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C99B63]">
                  <Clock className="w-3.5 h-3.5 text-[#C8332B]" />
                  Horarios de Atención
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                    status.isOpen
                      ? 'bg-emerald-500/12 border-emerald-400/30 text-emerald-300'
                      : 'bg-[#C99B63]/12 border-[#C99B63]/30 text-[#E2C193]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      status.isOpen ? 'bg-emerald-400' : 'bg-[#C99B63]'
                    }`}
                  />
                  {status.isOpen ? 'Abierto' : 'Cerrado'}
                </span>
              </div>
              <div className="space-y-2.5">
                {BUSINESS.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between gap-4 text-xs sm:text-sm py-1.5 border-b border-[#F6F1E9]/8 last:border-0"
                  >
                    <span className="text-[#F6F1E9]/70">{h.days}</span>
                    <span className="text-xs font-medium text-[#F6F1E9] text-right tabular-nums">
                      {h.schedule}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Direct WhatsApp & Phones */}
          <div className="lg:col-span-5 rounded-3xl border border-[#F6F1E9]/12 bg-[#15100D] p-6 flex flex-col justify-between gap-3">
            <a
              href={buildWhatsAppLink(
                'Hola RevesCord! Vi su web y quiero consultar por pisos y asesoramiento.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl bg-[#C8332B] hover:bg-[#E0443B] px-5 py-4 transition-colors"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 shrink-0" />
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider opacity-85">
                    WhatsApp Principal
                  </div>
                  <div className="font-semibold text-base tabular-nums">
                    {BUSINESS.whatsappPrimary}
                  </div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={buildWhatsAppLink('Hola RevesCord! Vi su web y quiero hacer una consulta.', true)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[#F6F1E9]/12 hover:border-[#C99B63]/50 bg-[#0E0B09] px-4 py-3 transition-colors"
              >
                <div className="text-[10px] font-semibold text-[#C99B63] uppercase">
                  WhatsApp 2
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-medium tabular-nums">
                  {BUSINESS.whatsappSecondary}
                </div>
              </a>

              <a
                href={BUSINESS.phoneLandlineHref}
                className="rounded-2xl border border-[#F6F1E9]/12 hover:border-[#C99B63]/50 bg-[#0E0B09] px-4 py-3 transition-colors"
              >
                <div className="text-[10px] font-semibold text-[#C99B63] uppercase flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Fijo Local
                </div>
                <div className="mt-0.5 text-xs sm:text-sm font-medium tabular-nums">
                  {BUSINESS.phoneLandline}
                </div>
              </a>
            </div>
          </div>

          {/* Col 3: Highlighted Instagram Spotlight + Facebook & Email */}
          <div className="md:col-span-2 lg:col-span-3 rounded-3xl border border-[#C99B63]/45 bg-gradient-to-br from-[#231413] via-[#17110E] to-[#120E0B] p-6 flex flex-col justify-between gap-4 shadow-[0_16px_45px_rgba(200,51,43,0.14)]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E2C193] mb-2">
                Nuestras Redes y Obras
              </div>
              <p className="text-xs leading-relaxed text-[#F6F1E9]/72 mb-4">
                Mirá trabajos reales, restauraciones y novedades que subimos en Instagram.
              </p>

              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguinos en Instagram @revescord"
                className="group w-full flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#C8332B] via-[#C9485B] to-[#C99B63] p-[1.5px] shadow-[0_10px_28px_rgba(200,51,43,0.32)] transition-transform hover:-translate-y-0.5"
              >
                <div className="w-full flex items-center justify-between gap-2 rounded-[14.5px] bg-[#160F0D]/90 group-hover:bg-[#160F0D]/75 px-4 py-3 transition-colors">
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-4 h-4 text-white" />
                    </span>
                    <span className="flex flex-col leading-tight min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E2C193]">
                        Instagram
                      </span>
                      <span className="text-sm font-bold text-[#F6F1E9] truncate">
                        {BUSINESS.instagramHandle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#E2C193] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>

            <div className="pt-3 border-t border-[#F6F1E9]/10 flex flex-col gap-3">
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Seguinos en Facebook RevesCord"
                className="group w-full flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#1877F2] via-[#3B82F6] to-[#C99B63] p-[1.5px] shadow-[0_10px_28px_rgba(24,119,242,0.28)] transition-transform hover:-translate-y-0.5"
              >
                <div className="w-full flex items-center justify-between gap-2 rounded-[14.5px] bg-[#160F0D]/90 group-hover:bg-[#160F0D]/75 px-4 py-3 transition-colors">
                  <span className="inline-flex items-center gap-2.5 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#1877F2] to-[#4A9BF6] flex items-center justify-center shrink-0">
                      <FacebookIcon className="w-4 h-4 text-white" />
                    </span>
                    <span className="flex flex-col leading-tight min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E2C193]">
                        Facebook
                      </span>
                      <span className="text-sm font-bold text-[#F6F1E9] truncate">
                        RevesCord
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#E2C193] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS.email}`}
                className="inline-flex items-center gap-2 px-1 pt-1 text-[11px] sm:text-xs text-[#F6F1E9]/68 hover:text-[#E2C193] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#C8332B] shrink-0" />
                {BUSINESS.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
