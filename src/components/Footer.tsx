import { ArrowUpRight, MapPin } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/revescord';
import { RevesCordLogo } from './RevesCordLogo';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-[#090706] text-[#F6F1E9] border-t border-[#F6F1E9]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-[#F6F1E9]/10">
          <div className="md:col-span-5">
            <RevesCordLogo size="md" />
            <p className="mt-4 text-sm text-[#F6F1E9]/65 max-w-sm leading-relaxed">
              {BUSINESS.tagline}. Más de {BUSINESS.yearsExperience} años de oficio en venta,
              colocación y restauración de pisos de madera, vinílicos SPC, flotantes e insumos
              oficiales Kekol en Córdoba Capital.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[#C99B63]">
              <MapPin className="w-3.5 h-3.5 text-[#C8332B]" />
              {BUSINESS.address}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-3">
              Navegación
            </div>
            {[
              { href: '#coleccion-3d', label: 'Escenario Interactivo 3D' },
              { href: '#sin-polvillo', label: 'Pulido Sin Polvillo' },
              { href: '#catalogo', label: 'Catálogo de Pisos' },
              { href: '#acabados', label: 'Simulador de Acabados' },
              { href: '#kekol', label: 'Distribuidor Oficial Kekol' },
              { href: '#asesor', label: 'Asesor de Obra' },
              { href: '#showroom', label: 'Showroom Libertad 194' },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block text-[#F6F1E9]/65 hover:text-[#F6F1E9] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C99B63] mb-3">
              Canales Oficiales
            </div>
            <div className="text-[#F6F1E9]/75 space-y-1 font-mono text-xs">
              <div>WhatsApp: {BUSINESS.whatsappPrimary} / {BUSINESS.whatsappSecondary}</div>
              <div>Teléfono Local: {BUSINESS.phoneLandline}</div>
              <div>Email: {BUSINESS.email}</div>
            </div>
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Estuve viendo su página web y quiero hacer una consulta directa.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] px-4 py-2 text-xs font-semibold text-[#F6F1E9] transition-colors"
              >
                WhatsApp Directo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E9]/15 hover:border-[#C99B63] px-3.5 py-2 text-xs text-[#F6F1E9]/80 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                Instagram
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#F6F1E9]/15 hover:border-[#C99B63] px-3.5 py-2 text-xs text-[#F6F1E9]/80 transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 pb-16 sm:pb-6 sm:pr-40 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#F6F1E9]/45">
          <div>
            © {new Date().getFullYear()} RevesCord · Córdoba, Argentina. Todos los
            derechos reservados.
          </div>
          <div>Distribuidor Oficial KEKOL · Libertad 194, X5000FGD</div>
        </div>
      </div>
    </footer>
  );
}
