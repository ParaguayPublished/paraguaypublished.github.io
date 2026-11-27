import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AgencyDiscipline, CaseStudy } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface PortfolioGridProps {
  projects: CaseStudy[];
  activeDiscipline: AgencyDiscipline;
  onDisciplineChange: (discipline: AgencyDiscipline) => void;
  onSelectProject: (project: CaseStudy) => void;
}

const DISCIPLINES: AgencyDiscipline[] = [
  'Todos',
  'Estrategia',
  'Contenido',
  'Diseño',
  'Resultados',
];

export function PortfolioGrid({
  projects,
  activeDiscipline,
  onDisciplineChange,
  onSelectProject,
}: PortfolioGridProps) {
  const [activePeekId, setActivePeekId] = useState<string | null>(null);

  const filteredProjects = projects.filter(
    (project) => activeDiscipline === 'Todos' || project.discipline === activeDiscipline
  );

  return (
    <section id="archivo" className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 sm:py-16 scroll-mt-16">
      {/* Header & Responsive Filter Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[var(--border-hairline)]"
      >
        <div>
          <h2
            className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Casos reales
          </h2>
          <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            Toca una imagen para ver cómo funciona
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar casos por disciplina"
          className="flex items-center gap-1 p-1.5 rounded-xl max-w-full overflow-x-auto no-scrollbar shrink-0 self-start md:self-auto"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-hairline)',
          }}
        >
          {DISCIPLINES.map((discipline) => {
            const isActive = activeDiscipline === discipline;
            return (
              <button
                key={discipline}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => {
                  setActivePeekId(null);
                  onDisciplineChange(discipline);
                }}
                className="relative px-3.5 min-h-[38px] rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2"
                style={{
                  color: isActive ? 'var(--accent-fg)' : 'var(--text-secondary)',
                  outlineColor: 'var(--accent)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-discipline-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
                <span className="relative z-10">{discipline}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Responsive Case Grid */}
      <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10 sm:gap-y-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => {
            const spanClass =
              filteredProjects.length <= 2
                ? 'md:col-span-6'
                : project.gridSpanClass || (idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5');
            const isPeeking = activePeekId === project.id;

            return (
              <motion.article
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${spanClass} group`}
              >
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  onClick={() => setActivePeekId((prev) => (prev === project.id ? null : project.id))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePeekId((prev) => (prev === project.id ? null : project.id));
                    }
                  }}
                  aria-expanded={isPeeking}
                  aria-label={`${project.title}: tocar para ver cómo funciona`}
                  className={`relative w-full aspect-[4/3] ${project.aspectClass} max-h-[480px] rounded-2xl overflow-hidden cursor-pointer transition-shadow duration-300 group-hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4`}
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-hairline)',
                    outlineColor: 'var(--accent)',
                  }}
                >
                  <ResilientImage
                    src={project.image}
                    alt={`${project.title} — ${project.brand}`}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  <AnimatePresence>
                    {isPeeking && (
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 12 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 p-4 sm:p-7 flex flex-col justify-end bg-gradient-to-t from-[#1F140D]/95 via-[#1F140D]/80 to-[#1F140D]/25 text-[#FFFDF9]"
                      >
                        <span
                          className="text-[11px] font-semibold uppercase tracking-wider mb-1"
                          style={{ color: '#FDBA74' }}
                        >
                          {project.discipline} · {project.metricHighlight}
                        </span>
                        <p className="text-xs sm:text-base leading-relaxed font-medium max-w-lg">
                          {project.howItWorks}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project);
                          }}
                          className="mt-3 sm:mt-4 self-start inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                          style={{ backgroundColor: 'var(--accent)', color: '#FFFFFF' }}
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Ampliar galería</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="mt-3.5 sm:mt-4 w-full text-left flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 rounded-lg"
                  style={{ outlineColor: 'var(--accent)' }}
                >
                  <div className="min-w-0">
                    <div
                      className="flex flex-wrap items-center gap-2 text-xs font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span className="font-mono-tabular" style={{ color: 'var(--accent)' }}>
                        {project.number}
                      </span>
                      {project.brand && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.brand}</span>
                        </>
                      )}
                    </div>
                    <h3
                      className="mt-1 font-editorial text-xl sm:text-2xl font-bold tracking-tight transition-transform duration-200 group-hover:translate-x-1 group-hover:underline decoration-1 underline-offset-4"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-1 text-sm leading-relaxed max-w-xl"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-1 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[var(--accent)] group-hover:text-white"
                    style={{
                      border: '1px solid var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
