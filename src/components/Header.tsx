import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND_LOGO_URL } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  onOpenAbout: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'destacados', label: 'Campañas' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'archivo', label: 'Casos' },
  { id: 'contacto', label: 'Contacto' },
];

export function Header({ onOpenAbout, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-40 w-full backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Seal + Single-line Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm group min-w-0"
          style={{ color: 'var(--text-primary)', outlineColor: 'var(--accent)' }}
        >
          <motion.div
            animate={{ rotate: [0, 5, 0, -5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ rotate: 16, scale: 1.06 }}
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden shrink-0 shadow-xs flex items-center justify-center bg-[#FDF4E8]"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="Logo de Paraguay Published"
              loading="eager"
              className="w-full h-full object-cover object-center scale-[1.16]"
            />
          </motion.div>
          <span className="font-editorial text-sm sm:text-lg font-bold tracking-tight truncate">
            PARAGUAY <span style={{ color: 'var(--accent)' }}>PUBLISHED</span>
          </span>
        </a>

        {/* Zone 2: 4 Single-line Nav Links (Tablet & Desktop) */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center md:gap-5 lg:gap-7 text-sm font-medium"
          style={{ color: 'var(--text-secondary)' }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="relative py-1 whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
              style={{ color: 'var(--text-secondary)', outlineColor: 'var(--accent)' }}
            >
              <span className="group-hover:text-[var(--text-primary)] transition-colors duration-150">
                {link.label}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenAbout();
            }}
            whileHover={{ y: -1.5, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Sobre Paraguay Published"
            className="flex items-center justify-center px-3.5 sm:px-4 min-h-[38px] sm:min-h-[40px] rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 shadow-xs"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
              outlineColor: 'var(--accent)',
            }}
          >
            <span>Nosotros</span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Lightweight Mobile Drawer Strip */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden px-4 py-3 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderTop: '1px solid var(--border-hairline)',
            }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleMobileNav(link.id)}
                className="px-3 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                {link.label}
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
