import { useEffect } from 'react';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CaseStudy } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  project: CaseStudy | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({ project, onClose, onPrev, onNext }: LightboxModalProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.id}
          role="dialog"
          aria-modal="true"
          aria-label={`Caso de estudio: ${project.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 overflow-y-auto"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 96%, transparent)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {/* Sticky Top Bar */}
          <div
            className="sticky top-0 z-20 flex items-center justify-between gap-4 px-4 sm:px-10 h-14 sm:h-16"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 92%, transparent)',
              borderBottom: '1px solid var(--border-hairline)',
            }}
          >
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span
                className="font-mono-tabular text-xs font-semibold shrink-0"
                style={{ color: 'var(--accent)' }}
              >
                {project.number}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--text-secondary)' }}>
                /
              </span>
              <span
                className="font-editorial text-sm sm:text-base font-bold truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {project.title}
              </span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Caso anterior"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-primary)',
                  outlineColor: 'var(--accent)',
                }}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Siguiente caso"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  border: '1px solid var(--border-hairline)',
                  color: 'var(--text-primary)',
                  outlineColor: 'var(--accent)',
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar visor"
                className="ml-0.5 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 cursor-pointer focus-visible:outline-2"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  outlineColor: 'var(--accent)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1180px] mx-auto px-4 sm:px-10 py-8 sm:py-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div
                  className="flex flex-wrap items-center gap-2 text-xs font-medium"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.brand && (
                    <>
                      <span>{project.brand}</span>
                      <span aria-hidden="true">·</span>
                    </>
                  )}
                  <span>{project.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{project.year}</span>
                </div>

                <h2
                  className="mt-3 font-editorial text-2xl sm:text-4xl font-bold tracking-tight"
                  style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
                >
                  {project.title}
                </h2>

                <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                  Resultado clave: {project.metricHighlight}
                </p>

                <p
                  className="mt-4 text-sm sm:text-base leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.howItWorks}
                </p>

                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.description}
                </p>

                <dl
                  className="mt-6 sm:mt-8 pt-5 sm:pt-6 space-y-3 text-xs"
                  style={{ borderTop: '1px solid var(--border-hairline)' }}
                >
                  {project.brand && (
                    <div className="flex justify-between gap-4">
                      <dt style={{ color: 'var(--text-secondary)' }}>Marca</dt>
                      <dd className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {project.brand}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <dt style={{ color: 'var(--text-secondary)' }}>Entregables</dt>
                    <dd className="font-semibold text-right" style={{ color: 'var(--text-primary)' }}>
                      {project.format}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt style={{ color: 'var(--text-secondary)' }}>Año</dt>
                    <dd className="font-mono-tabular font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {project.year}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-8 space-y-5 sm:space-y-6">
                {project.galleryImages.slice(0, 1).map((item, idx) => (
                  <figure key={`${project.id}-hero-${idx}`} className="space-y-2">
                    <div
                      className="rounded-2xl overflow-hidden"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={`${project.title} — ${item.caption}`}
                        fallbackTitle={project.title}
                        loading="eager"
                        className="w-full h-auto max-h-[56vh] sm:max-h-[75vh] object-contain mx-auto"
                      />
                    </div>
                    <figcaption className="text-xs px-1" style={{ color: 'var(--text-secondary)' }}>
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}

                {project.galleryImages.length > 1 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 pt-1 sm:pt-2">
                    {project.galleryImages.slice(1).map((item, idx) => (
                      <figure key={`${project.id}-grid-${idx}`} className="space-y-2">
                        <div
                          className="aspect-[4/3] rounded-2xl overflow-hidden"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          <ResilientImage
                            src={item.src}
                            alt={`${project.title} — ${item.caption}`}
                            fallbackTitle={project.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <figcaption className="text-xs px-1" style={{ color: 'var(--text-secondary)' }}>
                          {item.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
