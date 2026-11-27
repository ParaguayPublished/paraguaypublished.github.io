import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Instagram, MessageCircle, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_LOGO_URL, INSTAGRAM_URL, WHATSAPP_URL } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

export function ExpandingFooter() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    brandFocus: '',
    message: '',
  });
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.2) {
            setIsExpanded(true);
          }
        });
      },
      { threshold: [0.2, 0.5] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hola@paraguaypublished.com');
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const buildWhatsAppMessageUrl = () => {
    const body = [
      '¡Hola, equipo de *Paraguay Published*! ☀️✨',
      'Qué gusto saludarlos. Estuve viendo su web y me encantaría conocer los planes disponibles para hacer crecer nuestra marca.',
      '',
      `• *Nombre / Empresa:* ${formState.name.trim()}`,
      `• *Correo:* ${formState.email.trim()}`,
      `• *Sobre nuestra marca:* ${formState.brandFocus.trim()}`,
      `• *Lo que queremos lograr:* ${formState.message.trim()}`,
      '',
      '¡Quedo pendiente a su respuesta para conversar y empezar a trabajar juntos! ¡Muchas gracias! 😊',
    ].join('\n');
    return `https://api.whatsapp.com/send?phone=595974483897&text=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.brandFocus.trim() ||
      !formState.message.trim()
    ) {
      return;
    }
    const url = buildWhatsAppMessageUrl();
    setSubmittedUrl(url);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <footer
      ref={footerRef}
      id="contacto"
      className="relative w-full transition-colors duration-700 ease-out"
      style={{
        borderTop: '1px solid var(--border-hairline)',
        backgroundColor: isExpanded ? '#C44D0D' : 'var(--bg-subtle)',
        color: isExpanded ? '#FFFDF9' : 'var(--text-primary)',
      }}
    >
      <div
        className={`max-w-[1360px] mx-auto px-4 sm:px-8 transition-all duration-500 ${
          isExpanded
            ? 'py-14 sm:py-20 lg:min-h-[70vh] flex flex-col justify-between'
            : 'py-10 sm:py-12'
        }`}
      >
        {/* Top Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-[#FDF4E8] flex items-center justify-center">
              <ResilientImage
                src={BRAND_LOGO_URL}
                alt="Paraguay Published"
                className="w-full h-full object-cover object-center scale-[1.16]"
              />
            </div>
            <span className="text-xs font-semibold tracking-wide opacity-90">
              PARAGUAY PUBLISHED
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="text-xs font-semibold underline underline-offset-4 cursor-pointer opacity-85 hover:opacity-100"
          >
            {isExpanded ? 'Contraer' : 'Expandir'}
          </button>
        </motion.div>

        {/* Main Contact Grid */}
        <div className="my-8 sm:my-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wide opacity-85">
              Estrategia · Diseño · Resultados
            </p>
            <h2
              className="mt-2.5 sm:mt-3 font-editorial text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.03]"
              style={{ textWrap: 'balance' }}
            >
              Impulsa tu marca hoy.
            </h2>

            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 min-h-[44px] rounded-full text-xs sm:text-sm font-semibold shadow-sm"
                style={{
                  backgroundColor: isExpanded ? '#FFFDF9' : 'var(--accent)',
                  color: isExpanded ? '#1F140D' : '#FFFFFF',
                }}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Consultar planes por WhatsApp</span>
              </motion.a>

              <motion.a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-full text-xs font-semibold border"
                style={{
                  borderColor: isExpanded ? 'rgba(255,253,249,0.35)' : 'var(--border-hairline)',
                }}
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>@paraguaypublished</span>
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleCopyEmail}
                aria-label="Copiar correo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 min-h-[44px] rounded-full text-xs font-semibold cursor-pointer border max-w-full"
                style={{
                  borderColor: isExpanded ? 'rgba(255,253,249,0.35)' : 'var(--border-hairline)',
                }}
              >
                {copied ? <Check className="w-3.5 h-3.5 shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                <span className="truncate">{copied ? 'Correo copiado' : 'hola@paraguaypublished.com'}</span>
              </motion.button>
            </div>
          </motion.div>

          {/* Compact Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.62, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            {submittedUrl ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="p-6 sm:p-8 rounded-2xl"
                style={{
                  backgroundColor: isExpanded ? 'rgba(31, 20, 13, 0.28)' : 'var(--bg-surface)',
                  border: isExpanded
                    ? '1px solid rgba(255, 253, 249, 0.24)'
                    : '1px solid var(--border-hairline)',
                }}
              >
                <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-snug">
                  Gracias por su mensaje, le estaremos respondiendo pronto.
                </h3>
                <p className="mt-2.5 text-sm opacity-90">
                  Si no se ha enviado correctamente, puedes volver a enviarlo desde aquí:
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 min-h-[40px] rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: isExpanded ? '#FFFDF9' : 'var(--accent)',
                      color: isExpanded ? '#1F140D' : '#FFFFFF',
                    }}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Abrir WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedUrl(null);
                      setFormState({ name: '', email: '', brandFocus: '', message: '' });
                    }}
                    className="text-xs font-semibold underline underline-offset-4 cursor-pointer opacity-90 hover:opacity-100"
                  >
                    Enviar otro
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-5 sm:p-6 rounded-2xl space-y-3"
                style={{
                  backgroundColor: isExpanded ? 'rgba(31, 20, 13, 0.24)' : 'var(--bg-surface)',
                  border: isExpanded
                    ? '1px solid rgba(255, 253, 249, 0.22)'
                    : '1px solid var(--border-hairline)',
                }}
              >
                <input
                  id="contact-name"
                  type="text"
                  required
                  aria-label="Tu nombre o marca"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Tu nombre o marca"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-transparent border focus:outline-none placeholder:opacity-65"
                  style={{
                    borderColor: isExpanded
                      ? 'rgba(255,253,249,0.28)'
                      : 'var(--border-hairline)',
                  }}
                />
                <input
                  id="contact-email"
                  type="email"
                  required
                  aria-label="Correo electrónico"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Tu correo"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-transparent border focus:outline-none placeholder:opacity-65"
                  style={{
                    borderColor: isExpanded
                      ? 'rgba(255,253,249,0.28)'
                      : 'var(--border-hairline)',
                  }}
                />
                <input
                  id="contact-brand-focus"
                  type="text"
                  required
                  aria-label="De qué trata tu marca"
                  value={formState.brandFocus}
                  onChange={(e) => setFormState({ ...formState, brandFocus: e.target.value })}
                  placeholder="¿De qué trata tu marca? (rubro, producto o servicio)"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-transparent border focus:outline-none placeholder:opacity-65"
                  style={{
                    borderColor: isExpanded
                      ? 'rgba(255,253,249,0.28)'
                      : 'var(--border-hairline)',
                  }}
                />
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  aria-label="Mensaje"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="¿Qué quieres lograr con tu marca?"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-transparent border focus:outline-none resize-none placeholder:opacity-65"
                  style={{
                    borderColor: isExpanded
                      ? 'rgba(255,253,249,0.28)'
                      : 'var(--border-hairline)',
                  }}
                />
                <motion.button
                  type="submit"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl text-xs font-semibold cursor-pointer"
                  style={{
                    backgroundColor: isExpanded ? '#FFFDF9' : 'var(--accent)',
                    color: isExpanded ? '#1F140D' : '#FFFFFF',
                  }}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar por WhatsApp</span>
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Bottom Copyright */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 0.9, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: isExpanded
              ? '1px solid rgba(255, 253, 249, 0.2)'
              : '1px solid var(--border-hairline)',
          }}
        >
          <span>© 2026 PARAGUAY PUBLISHED</span>
          <span>Marketing y contenido para marcas</span>
        </motion.div>
      </div>
    </footer>
  );
}
