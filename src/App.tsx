import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import {
  AgencyDiscipline,
  CASE_STUDIES,
  CaseStudy,
  WHATSAPP_URL,
} from './data/agencyData';
import { Header } from './components/Header';
import { CircularCarousel } from './components/CircularCarousel';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { LightboxModal } from './components/LightboxModal';
import { AboutDrawer } from './components/AboutDrawer';
import { ExpandingFooter } from './components/ExpandingFooter';
import { ScrollReveal } from './components/ScrollReveal';

const MARQUEE_TOP_ITEMS = ['Estrategia', 'Diseño', 'Resultados', 'Paraguay Published'];
const MARQUEE_BOTTOM_ITEMS = [
  'Marketing y contenido para marcas',
  'Contenido que conecta',
  'Resultados medibles',
];

export default function App() {
  const [activeDiscipline, setActiveDiscipline] = useState<AgencyDiscipline>('Todos');
  const [lightboxProject, setLightboxProject] = useState<CaseStudy | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isHoveringHeroText, setIsHoveringHeroText] = useState(false);

  const heroTextRef = useRef<HTMLDivElement | null>(null);
  const heroRectRef = useRef<DOMRect | null>(null);
  const targetMouseRef = useRef({ x: 0, y: 0 });
  const currentMouseRef = useRef({ x: 0, y: 0 });
  const spotlightRafRef = useRef<number | null>(null);
  const isHoveringHeroRef = useRef(false);

  const stopSpotlightLoop = useCallback(() => {
    if (spotlightRafRef.current !== null) {
      cancelAnimationFrame(spotlightRafRef.current);
      spotlightRafRef.current = null;
    }
  }, []);

  const startSpotlightLoop = useCallback(() => {
    if (spotlightRafRef.current !== null) return;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(32, Math.max(1, now - lastTime));
      lastTime = now;

      const el = heroTextRef.current;
      if (!el) {
        spotlightRafRef.current = null;
        return;
      }

      const alpha = 1 - Math.pow(0.72, dt / 16.67);
      const dx = targetMouseRef.current.x - currentMouseRef.current.x;
      const dy = targetMouseRef.current.y - currentMouseRef.current.y;

      currentMouseRef.current.x += dx * alpha;
      currentMouseRef.current.y += dy * alpha;

      el.style.setProperty('--mx', `${currentMouseRef.current.x.toFixed(1)}px`);
      el.style.setProperty('--my', `${currentMouseRef.current.y.toFixed(1)}px`);

      if (!isHoveringHeroRef.current && Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35) {
        spotlightRafRef.current = null;
        return;
      }

      spotlightRafRef.current = requestAnimationFrame(step);
    };

    spotlightRafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const invalidateRect = () => {
      heroRectRef.current = null;
    };
    window.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });
    return () => {
      window.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
      stopSpotlightLoop();
    };
  }, [stopSpotlightLoop]);

  const handleHeroTextMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = heroTextRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    heroRectRef.current = rect;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    targetMouseRef.current = { x, y };
    currentMouseRef.current = { x, y };
    el.style.setProperty('--mx', `${x.toFixed(1)}px`);
    el.style.setProperty('--my', `${y.toFixed(1)}px`);
    isHoveringHeroRef.current = true;
    setIsHoveringHeroText(true);
    startSpotlightLoop();
  };

  const handleHeroTextMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = heroTextRef.current;
    if (!el) return;
    const rect = heroRectRef.current ?? el.getBoundingClientRect();
    heroRectRef.current = rect;
    targetMouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
    startSpotlightLoop();
  };

  const handleHeroTextMouseLeave = () => {
    isHoveringHeroRef.current = false;
    setIsHoveringHeroText(false);
  };

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectServiceDiscipline = useCallback(
    (discipline: AgencyDiscipline) => {
      setActiveDiscipline(discipline);
      scrollToSection('archivo');
    },
    [scrollToSection]
  );

  const handleSelectProject = useCallback((project: CaseStudy) => {
    setLightboxProject(project);
  }, []);

  const handleLightboxNav = useCallback(
    (direction: 1 | -1) => {
      if (!lightboxProject) return;
      const currentIndex = CASE_STUDIES.findIndex((p) => p.id === lightboxProject.id);
      const nextIndex = (currentIndex + direction + CASE_STUDIES.length) % CASE_STUDIES.length;
      setLightboxProject(CASE_STUDIES[nextIndex]);
    },
    [lightboxProject]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen flex flex-col relative">
        {/* Top Kinetic Scroll Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, backgroundColor: 'var(--accent)' }}
          className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50"
        />

        {/* Ambient Floating Warm Orange Glow Orbs */}
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, 24, -16, 0], y: [0, -20, 16, 0], scale: [1, 1.08, 0.96, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none fixed -top-24 right-[-12%] sm:right-[-6%] w-[260px] h-[260px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl -z-10 opacity-60"
          style={{
            background:
              'radial-gradient(circle, rgba(249,115,22,0.25) 0%, rgba(217,93,19,0.08) 55%, transparent 75%)',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ x: [0, -20, 20, 0], y: [0, 22, -12, 0], scale: [1, 1.06, 0.95, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none fixed bottom-10 left-[-14%] sm:left-[-8%] w-[240px] h-[240px] sm:w-[420px] sm:h-[420px] rounded-full blur-3xl -z-10 opacity-50"
          style={{
            background:
              'radial-gradient(circle, rgba(234,88,12,0.18) 0%, rgba(217,93,19,0.05) 55%, transparent 75%)',
          }}
        />

        <Header onOpenAbout={() => setIsAboutOpen(true)} onNavigate={scrollToSection} />

        <main className="flex-1">
          {/* Left-Aligned Kinetic Hero with Cursor-Radius Orange Text Tint */}
          <section className="max-w-[1360px] mx-auto px-4 sm:px-8 pt-8 sm:pt-14 pb-4 sm:pb-6 text-left flex flex-col items-start">
            <div
              ref={heroTextRef}
              onMouseMove={handleHeroTextMouseMove}
              onMouseEnter={handleHeroTextMouseEnter}
              onMouseLeave={handleHeroTextMouseLeave}
              className="relative max-w-4xl cursor-default"
            >
              <div>
                <motion.p
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-semibold tracking-wide"
                  style={{ color: 'var(--accent)' }}
                >
                  PARAGUAY PUBLISHED · Marketing y contenido para marcas
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, x: -20, y: 8 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2.5 sm:mt-3 font-editorial font-bold tracking-tight leading-[1.04]"
                  style={{
                    fontSize: 'clamp(2.05rem, 5vw, 4.3rem)',
                    color: 'var(--text-primary)',
                    textWrap: 'balance',
                  }}
                >
                  Contenido que conecta.{' '}
                  <span className="italic" style={{ color: 'var(--accent)' }}>
                    Resultados que se ven.
                  </span>
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 sm:mt-4 flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>Estrategia</span>
                  <span aria-hidden="true" style={{ color: 'var(--accent)' }}>·</span>
                  <span>Diseño</span>
                  <span aria-hidden="true" style={{ color: 'var(--accent)' }}>·</span>
                  <span>Resultados</span>
                </motion.div>
              </div>

              {/* Pixel-Matched Cursor-Radius Orange Spotlight Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-0 select-none transition-opacity duration-200"
                style={{
                  opacity: isHoveringHeroText ? 1 : 0,
                  WebkitMaskImage:
                    'radial-gradient(180px circle at var(--mx, -999px) var(--my, -999px), #000 0%, rgba(0,0,0,0.78) 42%, transparent 100%)',
                  maskImage:
                    'radial-gradient(180px circle at var(--mx, -999px) var(--my, -999px), #000 0%, rgba(0,0,0,0.78) 42%, transparent 100%)',
                }}
              >
                <p className="text-xs sm:text-sm font-semibold tracking-wide" style={{ color: '#FF7A00' }}>
                  PARAGUAY PUBLISHED · Marketing y contenido para marcas
                </p>

                <div
                  className="mt-2.5 sm:mt-3 font-editorial font-bold tracking-tight leading-[1.04]"
                  style={{
                    fontSize: 'clamp(2.05rem, 5vw, 4.3rem)',
                    color: '#FF6B00',
                    textWrap: 'balance',
                  }}
                >
                  Contenido que conecta.{' '}
                  <span className="italic" style={{ color: '#FF9E1B' }}>
                    Resultados que se ven.
                  </span>
                </div>

                <div
                  className="mt-3 sm:mt-4 flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide"
                  style={{ color: '#FF6B00' }}
                >
                  <span>Estrategia</span>
                  <span>·</span>
                  <span>Diseño</span>
                  <span>·</span>
                  <span>Resultados</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="mt-6 sm:mt-7 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3"
            >
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 shadow-sm"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-fg)',
                }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Consultar planes por WhatsApp</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => scrollToSection('archivo')}
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <span>Ver casos</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </motion.button>
            </motion.div>
          </section>

          {/* Fluid Responsive Orbital Featured Campaigns Carousel */}
          <CircularCarousel
            projects={CASE_STUDIES}
            onSelectProject={handleSelectProject}
          />

          {/* Bold Burnt-Orange Dual Kinetic Marquee Ribbons */}
          <ScrollReveal yOffset={22} duration={0.6} className="w-full overflow-hidden my-4 sm:my-6">
            <div aria-hidden="true">
              <div
                className="py-3 sm:py-3.5"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
              >
                <div className="animate-marquee text-xs font-semibold tracking-widest uppercase">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="inline-flex items-center gap-6 pr-6 whitespace-nowrap">
                      {MARQUEE_TOP_ITEMS.map((item) => (
                        <span key={item} className="inline-flex items-center gap-6">
                          <span>{item}</span>
                          <span>·</span>
                        </span>
                      ))}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="py-2 sm:py-2.5"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                  borderBottom: '1px solid var(--border-hairline)',
                }}
              >
                <div className="animate-marquee-reverse text-xs font-medium tracking-wide">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <span key={i} className="inline-flex items-center gap-6 pr-6 whitespace-nowrap">
                      {MARQUEE_BOTTOM_ITEMS.map((item) => (
                        <span key={item} className="inline-flex items-center gap-6">
                          <span>{item}</span>
                          <span>·</span>
                        </span>
                      ))}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ServicesSection onSelectDiscipline={handleSelectServiceDiscipline} />

          <PortfolioGrid
            projects={CASE_STUDIES}
            activeDiscipline={activeDiscipline}
            onDisciplineChange={setActiveDiscipline}
            onSelectProject={handleSelectProject}
          />
        </main>

        <ExpandingFooter />

        <LightboxModal
          project={lightboxProject}
          onClose={() => setLightboxProject(null)}
          onPrev={() => handleLightboxNav(-1)}
          onNext={() => handleLightboxNav(1)}
        />

        <AboutDrawer
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
          onJumpToContact={() => scrollToSection('contacto')}
        />
      </div>
    </MotionConfig>
  );
}
