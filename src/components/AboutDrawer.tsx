import { useEffect } from 'react';
import { Instagram, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND_IDENTITY_CARD_URL,
  BRAND_LOGO_URL,
  INSTAGRAM_URL,
  WHATSAPP_URL,
} from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface AboutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToContact: () => void;
}

export function AboutDrawer({ isOpen, onClose, onJumpToContact }: AboutDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sobre Paraguay Published"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-lg h-full overflow-y-auto p-5 sm:p-8 flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              borderLeft: '1px solid var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                  Asunción, Paraguay
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Centered Brand Seal + Title */}
              <div className="mt-8 flex flex-col items-center text-center">
                <div
                  className="w-24 h-24 rounded-full overflow-hidden shadow-sm flex items-center justify-center bg-[#FDF4E8]"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <ResilientImage
                    src={BRAND_LOGO_URL}
                    alt="Monograma de Paraguay Published"
                    className="w-full h-full object-cover object-center scale-[1.16]"
                  />
                </div>
                <h2 className="mt-4 font-editorial text-2xl sm:text-3xl font-bold tracking-tight">
                  PARAGUAY <span style={{ color: 'var(--accent)' }}>PUBLISHED</span>
                </h2>
                <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                  Marketing y contenido para marcas
                </p>
              </div>

              {/* Centered Official Identity Image */}
              <div
                className="mt-6 mx-auto w-full max-w-[360px] aspect-[5/6] rounded-2xl overflow-hidden shadow-xs bg-[#F4E3D1]"
                style={{ border: '1px solid var(--border-hairline)' }}
              >
                <ResilientImage
                  src={BRAND_IDENTITY_CARD_URL}
                  alt="Paraguay Published — Creamos contenido que conecta y genera resultados"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Direct Concise Copy */}
              <div className="mt-6 text-center space-y-2">
                <p className="font-editorial text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Ideas claras, estética cuidada y ventas medibles.
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Unimos estrategia, producción audiovisual y diseño para que tu marca destaque todos los días.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar planes por WhatsApp</span>
              </motion.a>
              <motion.a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </motion.a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToContact();
                }}
                className="text-xs font-semibold underline underline-offset-4 cursor-pointer"
                style={{ color: 'var(--text-primary)' }}
              >
                Ir al formulario
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
