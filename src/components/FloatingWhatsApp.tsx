import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppLink } from '../data/revescord';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            className="w-72 rounded-3xl border border-[#C99B63]/30 bg-[#140F0C]/96 backdrop-blur-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.65)] text-[#F6F1E9]"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#F6F1E9]/10">
              <div>
                <div className="text-sm font-semibold">RevesCord · Atención Directa</div>
                <div className="font-mono text-[10px] text-emerald-400">
                  Presupuestos sin compromiso
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar panel WhatsApp"
                className="w-7 h-7 rounded-full hover:bg-[#F6F1E9]/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              <a
                href={buildWhatsAppLink(
                  'Hola RevesCord! Quiero consultar por pisos y solicitar un presupuesto.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-[#25D366]/18 hover:bg-[#25D366]/28 border border-[#25D366]/35 px-3.5 py-2.5 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <div>
                  <div>Chatear ahora</div>
                  <div className="font-mono text-[10px] text-[#F6F1E9]/65">
                    {BUSINESS.whatsappPrimary}
                  </div>
                </div>
              </a>

              <a
                href={BUSINESS.whatsappCatalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-[#F6F1E9]/6 hover:bg-[#F6F1E9]/12 border border-[#F6F1E9]/10 px-3.5 py-2.5 text-xs font-medium transition-colors"
              >
                <BookOpen className="w-4 h-4 text-[#E2C193] shrink-0" />
                <span>Ver Catálogo en WhatsApp</span>
              </a>

              <a
                href={BUSINESS.phoneLandlineHref}
                className="flex items-center gap-3 rounded-2xl bg-[#F6F1E9]/6 hover:bg-[#F6F1E9]/12 border border-[#F6F1E9]/10 px-3.5 py-2.5 text-xs font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8332B] shrink-0" />
                <span>Llamar al {BUSINESS.phoneLandline}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Abrir contacto WhatsApp de RevesCord"
        className="relative flex items-center gap-2.5 rounded-full bg-[#C8332B] hover:bg-[#E0443B] text-[#F6F1E9] pl-4 pr-5 py-3.5 shadow-[0_14px_38px_rgba(200,51,43,0.48)] border border-[#F6F1E9]/20 cursor-pointer"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
        </span>
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">WhatsApp</span>
      </motion.button>
    </div>
  );
}
