import { ArrowUpRight, MapPin } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/revescord';
import { RevesCordLogo } from './RevesCordLogo';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-[#090706] text-[#F6F1E9] border-t border-[#F6F1E9]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#F6F1E9]/10">
          <div className="space-y-2.5 max-w-sm">
            <RevesCordLogo size="sm" />
            <p className="text-xs text-[#F6F1E9]/62 leading-relaxed">
              {BUSINESS.tagline} · +{BUSINESS.yearsExperience} años en Córdoba Capital.
            </p>
            <div className="inline-flex items-center gap-1.5 text-[11px] text-[#C99B63]">
              <MapPin className="w-3.5 h-3.5 text-[#C8332B] shrink-0" />
              {BUSINESS.address}
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <nav className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#F6F1E9]/65">
              {[
                { href: '#coleccion-3d', label: 'Escenario 3D' },
                { href: '#sin-polvillo', label: 'Sin Polvillo' },
                { href: '#catalogo', label: 'Catálogo' },
                { href: '#acabados', label: 'Acabados' },
                { href: '#kekol', label: 'Kekol' },
                { href: '#asesor', label: 'Asesoría' },
                { href: '#showroom', label: 'Ubicación' },
              ].map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="hover:text-[#F6F1E9] transition-colors whitespace-nowrap"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Estuve viendo su página web y quiero hacer una consulta directa.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-3.5 py-1.5 text-[11px] font-semibold text-[#F6F1E9] transition-colors"
              >
                WhatsApp
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#F6F1E9]/15 hover:border-[#C99B63] px-3 py-1.5 text-[11px] text-[#F6F1E9]/80 transition-colors"
              >
                <InstagramIcon className="w-3 h-3" />
                Instagram
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#F6F1E9]/15 hover:border-[#C99B63] px-3 py-1.5 text-[11px] text-[#F6F1E9]/80 transition-colors"
              >
                <FacebookIcon className="w-3 h-3" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-5 pb-14 sm:pb-2 sm:pr-40 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F6F1E9]/45 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} RevesCord · {BUSINESS.addressShort}
          </div>
          <div className="text-[10px] text-[#F6F1E9]/40">
            Hecho por{' '}
            <a
              href="https://stl-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#C99B63]/40 underline-offset-2 text-[#E2C193]/75 hover:text-[#E2C193] transition-colors"
            >
              STL - Soluciones Tecnológicas Lautaro
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
