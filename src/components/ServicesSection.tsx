import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { AgencyDiscipline, SERVICE_PILLARS } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectDiscipline: (discipline: AgencyDiscipline) => void;
}

export function ServicesSection({ onSelectDiscipline }: ServicesSectionProps) {
  return (
    <motion.section
      id="servicios"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 sm:py-18 scroll-mt-16"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {SERVICE_PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.number}
            role="button"
            tabIndex={0}
            onClick={() => onSelectDiscipline(pillar.discipline)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectDiscipline(pillar.discipline);
              }
            }}
            aria-label={`Ir a casos de ${pillar.title}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{ y: -5, scale: 1.01 }}
            whileTap={{ scale: 0.985 }}
            className="group rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-shadow duration-200 hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: '#f9cfa4',
              border: '1px solid rgba(217, 93, 19, 0.3)',
              outlineColor: 'var(--accent)',
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span
                  className="font-mono-tabular text-xs font-semibold transition-transform duration-200 group-hover:translate-x-1"
                  style={{ color: 'var(--accent)' }}
                >
                  {pillar.number} {pillar.outcome}
                </span>
                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[var(--accent)] group-hover:text-white"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3
                className="mt-3 sm:mt-4 font-editorial text-2xl sm:text-3xl font-bold tracking-tight transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: 'var(--text-primary)' }}
              >
                {pillar.title}
              </h3>

              <p
                className="mt-2 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {pillar.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex justify-end">
              <span
                className="text-xs font-semibold underline underline-offset-4 transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: 'var(--accent)' }}
              >
                Ver casos de {pillar.title.toLowerCase()} →
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
