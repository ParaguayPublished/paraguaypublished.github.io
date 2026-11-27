import { memo, useRef, useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, MoveHorizontal, ArrowUpRight, Maximize2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CaseStudy } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface CircularCarouselProps {
  projects: CaseStudy[];
  onSelectProject: (project: CaseStudy) => void;
}

interface CarouselCardProps {
  project: CaseStudy;
  index: number;
  isPeeking: boolean;
  setCardRef: (index: number, el: HTMLElement | null) => void;
  onCardClick: (index: number, id: string) => void;
  onOpenProject: (project: CaseStudy) => void;
}

const CarouselCard = memo(function CarouselCard({
  project,
  index,
  isPeeking,
  setCardRef,
  onCardClick,
  onOpenProject,
}: CarouselCardProps) {
  return (
    <article
      ref={(el) => setCardRef(index, el)}
      data-center={index === 0 ? 'true' : 'false'}
      onClick={() => onCardClick(index, project.id)}
      style={{
        backfaceVisibility: 'hidden',
        willChange: 'transform, opacity',
        contain: 'layout style paint',
      }}
      className="group/card absolute w-[248px] sm:w-[318px] md:w-[350px] lg:w-[375px] transform-gpu"
    >
      <div
        className="group relative rounded-2xl overflow-hidden border border-[var(--border-hairline)] group-data-[center=true]/card:border-[1.5px] group-data-[center=true]/card:border-[rgba(217,93,19,0.52)] transition-colors duration-200"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: '0 14px 28px -12px rgba(179, 70, 8, 0.16)',
        }}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
          <ResilientImage
            src={project.image}
            alt={project.brand ? `${project.title} — ${project.brand}` : project.title}
            fallbackTitle={project.title}
            loading="eager"
            className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />

          <AnimatePresence>
            {isPeeking && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 p-3.5 sm:p-4 flex flex-col justify-end bg-gradient-to-t from-[#1F140D]/95 via-[#1F140D]/80 to-[#1F140D]/30 text-[#FFFDF9]"
              >
                <p className="text-[11px] sm:text-xs leading-relaxed font-medium">
                  {project.howItWorks}
                </p>
                <button
                  type="button"
                  data-carousel-nav="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project);
                  }}
                  className="mt-2.5 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer"
                  style={{ backgroundColor: 'var(--accent)', color: '#FFFFFF' }}
                >
                  <Maximize2 className="w-3 h-3" />
                  <span>Ampliar caso</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-3">
          <div className="min-w-0">
            {project.metricHighlight && (
              <div
                className="text-[11px] font-semibold tracking-tight truncate"
                style={{ color: 'var(--accent)' }}
              >
                {project.metricHighlight}
              </div>
            )}
            <h3
              className="font-editorial text-sm sm:text-lg font-semibold tracking-tight truncate mt-0.5"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
            <p className="text-[11px] sm:text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
              {project.brand ? `${project.brand} · ${project.discipline}` : project.discipline}
            </p>
          </div>
          <button
            type="button"
            data-carousel-nav="true"
            onClick={(e) => {
              e.stopPropagation();
              onOpenProject(project);
            }}
            aria-label={`Abrir caso ${project.title}`}
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105 cursor-pointer bg-[var(--bg-subtle)] text-[var(--text-primary)] group-data-[center=true]/card:bg-[var(--accent)] group-data-[center=true]/card:text-white"
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
});

export function CircularCarousel({ projects, onSelectProject }: CircularCarouselProps) {
  const [peekId, setPeekId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef<number | null>(null);
  const dragTargetRotationRef = useRef(0);
  const glideSpeedRef = useRef(0.0048);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isPeekingRef = useRef(false);
  const isVisibleRef = useRef(true);
  const activeIndexRef = useRef(0);
  const geometryRef = useRef({ radius: 820, angleStep: 24 });

  const dragStartXRef = useRef(0);
  const dragStartRotationRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const count = projects.length;
  isPeekingRef.current = peekId !== null;

  const setCardRef = useCallback((index: number, el: HTMLElement | null) => {
    cardRefs.current[index] = el;
  }, []);

  const normalizeIndex = useCallback(
    (rot: number, step: number) => {
      const rawIdx = Math.round(-rot / step);
      return ((rawIdx % count) + count) % count;
    },
    [count]
  );

  // Zero-reconciliation GPU transforms with smooth raised-cosine curve & direct counter DOM update
  const applyTransforms = useCallback(
    (rot: number) => {
      const { radius, angleStep } = geometryRef.current;
      const totalArc = count * angleStep;
      const nextIdx = normalizeIndex(rot, angleStep);

      if (nextIdx !== activeIndexRef.current) {
        activeIndexRef.current = nextIdx;
        if (counterRef.current) {
          counterRef.current.textContent = `${String(nextIdx + 1).padStart(2, '0')} / ${String(
            count
          ).padStart(2, '0')}`;
        }
      }

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let relAngle = (i * angleStep + rot) % totalArc;
        if (relAngle > totalArc / 2) relAngle -= totalArc;
        if (relAngle < -totalArc / 2) relAngle += totalArc;

        const rad = (relAngle * Math.PI) / 180;
        const x = Math.sin(rad) * radius;
        const y = (1 - Math.cos(rad)) * radius * 0.24;

        // Raised-cosine curve removes the center V-cusp so scale/opacity glide cleanly across 0°
        const absAngle = Math.abs(relAngle);
        const normDist = Math.min(1, absAngle / (angleStep * 2.5));
        const smoothDist = 0.5 - 0.5 * Math.cos(normDist * Math.PI);
        const scale = 1 - smoothDist * 0.135;

        // Smooth edge feathering instead of an abrupt 64° visibility cutoff
        const edgeFade = Math.max(0, Math.min(1, (absAngle - 52) / 14));
        const opacity = (1 - smoothDist * 0.34) * (1 - edgeFade);
        const zIndex = Math.round(20 - absAngle);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${(
          relAngle * 0.36
        ).toFixed(2)}deg) scale3d(${scale.toFixed(4)}, ${scale.toFixed(4)}, 1)`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.pointerEvents = opacity < 0.05 ? 'none' : 'auto';
        el.dataset.center = i === nextIdx ? 'true' : 'false';
      }
    },
    [count, normalizeIndex]
  );

  // Responsive orbital arc geometry per device viewport width
  useEffect(() => {
    const updateGeometry = () => {
      const w = sectionRef.current?.clientWidth || window.innerWidth;
      if (w < 640) {
        geometryRef.current = { radius: Math.max(430, w * 1.15), angleStep: 26 };
      } else if (w < 1024) {
        geometryRef.current = { radius: Math.max(620, w * 0.85), angleStep: 24 };
      } else {
        geometryRef.current = { radius: Math.min(880, Math.max(760, w * 0.6)), angleStep: 24 };
      }
      applyTransforms(rotationRef.current);
    };

    updateGeometry();
    const ro = new ResizeObserver(updateGeometry);
    if (sectionRef.current) ro.observe(sectionRef.current);
    return () => ro.disconnect();
  }, [applyTransforms]);

  // Pause animation automatically when scrolled offscreen to save battery/GPU
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Continuous vsync-locked 60/120fps physics loop (handles glide, snap, and smoothed drag)
  useEffect(() => {
    let active = true;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lastTick = performance.now();
    applyTransforms(rotationRef.current);

    const tick = (now: number) => {
      if (!active) return;
      const dt = Math.min(28, Math.max(1, now - lastTick));
      lastTick = now;

      if (isVisibleRef.current) {
        if (isDraggingRef.current) {
          const dragAlpha = 1 - Math.pow(0.55, dt / 16.67);
          const diff = dragTargetRotationRef.current - rotationRef.current;
          if (Math.abs(diff) > 0.005) {
            rotationRef.current += diff * dragAlpha;
            applyTransforms(rotationRef.current);
          }
        } else if (targetRotationRef.current !== null) {
          const target = targetRotationRef.current;
          const diff = target - rotationRef.current;
          if (Math.abs(diff) < 0.02) {
            rotationRef.current = target;
            targetRotationRef.current = null;
          } else {
            const factor = 1 - Math.pow(0.89, dt / 16.67);
            rotationRef.current += diff * factor;
          }
          applyTransforms(rotationRef.current);
        } else if (!prefersReducedMotion) {
          const targetSpeed = isHoveredRef.current || isPeekingRef.current ? 0 : 0.0048;
          const easeAlpha = 1 - Math.pow(0.92, dt / 16.67);
          glideSpeedRef.current += (targetSpeed - glideSpeedRef.current) * easeAlpha;

          if (Math.abs(glideSpeedRef.current) > 0.00004) {
            rotationRef.current -= glideSpeedRef.current * dt;
            applyTransforms(rotationRef.current);
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransforms]);

  const snapToNearest = useCallback((currentRot: number, velocity: number) => {
    const { angleStep } = geometryRef.current;
    const projected = currentRot + velocity * 145;
    const snappedIndex = Math.round(-projected / angleStep);
    targetRotationRef.current = -snappedIndex * angleStep;
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-carousel-nav="true"]')) return;

    targetRotationRef.current = null;
    isDraggingRef.current = true;
    setIsDragging(true);
    hasDraggedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartRotationRef.current = rotationRef.current;
    dragTargetRotationRef.current = rotationRef.current;
    lastXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityRef.current = 0;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      hasDraggedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max(1, now - lastPointerTimeRef.current);
    const instantVel = ((e.clientX - lastXRef.current) / dt) * 0.18;
    velocityRef.current = velocityRef.current * 0.65 + instantVel * 0.35;
    lastXRef.current = e.clientX;
    lastPointerTimeRef.current = now;

    dragTargetRotationRef.current = dragStartRotationRef.current + dx * 0.105;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    rotationRef.current = dragTargetRotationRef.current;
    applyTransforms(rotationRef.current);
    snapToNearest(rotationRef.current, velocityRef.current);
  };

  const stepCarousel = (delta: number) => {
    const { angleStep } = geometryRef.current;
    const base = targetRotationRef.current ?? rotationRef.current;
    const currentStep = Math.round(-base / angleStep);
    targetRotationRef.current = -(currentStep + delta) * angleStep;
  };

  const handleCardClick = useCallback(
    (index: number, id: string) => {
      if (hasDraggedRef.current) return;
      if (index === activeIndexRef.current) {
        setPeekId((prev) => (prev === id ? null : id));
      } else {
        const { angleStep } = geometryRef.current;
        const totalArc = count * angleStep;
        let relAngle = (index * angleStep + rotationRef.current) % totalArc;
        if (relAngle > totalArc / 2) relAngle -= totalArc;
        if (relAngle < -totalArc / 2) relAngle += totalArc;
        const stepsFromCenter = Math.round(relAngle / angleStep);
        const currentStep = Math.round(
          -(targetRotationRef.current ?? rotationRef.current) / angleStep
        );
        targetRotationRef.current = -(currentStep + stepsFromCenter) * angleStep;
      }
    },
    [count]
  );

  return (
    <section
      ref={sectionRef}
      id="destacados"
      aria-label="Carrusel orbital de campañas destacadas"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="relative z-0 isolate w-full pt-2 sm:pt-4 pb-6 sm:pb-8 overflow-hidden select-none scroll-mt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      >
      {/* Contained Responsive Orbital Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepCarousel(1);
          if (e.key === 'ArrowLeft') stepCarousel(-1);
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carrusel orbital arrastrable"
        className={`relative h-[340px] sm:h-[420px] lg:h-[455px] w-full flex items-start justify-center pt-4 sm:pt-5 overflow-hidden touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ outlineColor: 'var(--accent)' }}
      >
        {projects.map((project, index) => (
          <CarouselCard
            key={project.id}
            project={project}
            index={index}
            isPeeking={peekId === project.id}
            setCardRef={setCardRef}
            onCardClick={handleCardClick}
            onOpenProject={onSelectProject}
          />
        ))}
      </div>

      {/* Carousel Controls Bar */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 mt-1 sm:mt-2 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div
          className="flex items-center gap-2 text-xs font-medium text-center sm:text-left"
          style={{ color: 'var(--text-secondary)' }}
        >
          <MoveHorizontal className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <span>Toca la imagen para ver cómo funciona o arrastra</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <span
            ref={counterRef}
            className="font-mono-tabular text-xs mr-1"
            style={{ color: 'var(--text-secondary)' }}
          >
            01 / {String(count).padStart(2, '0')}
          </span>
          <motion.button
            type="button"
            data-carousel-nav="true"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => stepCarousel(-1)}
            aria-label="Campaña anterior"
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--text-primary)',
              outlineColor: 'var(--accent)',
            }}
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            data-carousel-nav="true"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => stepCarousel(1)}
            aria-label="Siguiente campaña"
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              color: 'var(--text-primary)',
              outlineColor: 'var(--accent)',
            }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            type="button"
            data-carousel-nav="true"
            whileHover={{ y: -1.5 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelectProject(projects[activeIndexRef.current] ?? projects[0])}
            className="px-4 min-h-[40px] rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-fg)',
              outlineColor: 'var(--accent)',
            }}
          >
            Ver caso completo
          </motion.button>
        </div>
      </div>
      </motion.div>
    </section>
  );
}
