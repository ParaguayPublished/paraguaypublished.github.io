import logoSolUrl from '../assets/images/logo_sol.webp';
import brandCardUrl from '../assets/images/py_publi_card.webp';
import caseContenidoImg from '../assets/images/pp_case_contenido.webp';
import caseDigitalImg from '../assets/images/pp_case_digital.webp';
import caseEditorialImg from '../assets/images/pp_case_editorial.webp';
import caseEstrategiaImg from '../assets/images/pp_case_estrategia.webp';
import caseResultadosImg from '../assets/images/pp_case_resultados.webp';

export type AgencyDiscipline = 'Todos' | 'Estrategia' | 'Contenido' | 'Diseño' | 'Resultados';

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  brand: string;
  discipline: Exclude<AgencyDiscipline, 'Todos'>;
  year: string;
  format: string;
  metricHighlight: string;
  summary: string;
  howItWorks: string;
  description: string;
  image: string;
  galleryImages: { src: string; caption: string }[];
  aspectClass: string;
  gridSpanClass: string;
}

export interface ServicePillar {
  number: string;
  discipline: Exclude<AgencyDiscipline, 'Todos'>;
  title: string;
  outcome: string;
  description: string;
}

export const BRAND_LOGO_URL = logoSolUrl;
export const BRAND_IDENTITY_CARD_URL = brandCardUrl;
export const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=595974483897&text=Hola%20%E2%98%80%EF%B8%8F%0AQuiero%20saber%20m%C3%A1s%20sobre%20los%20planes%20disponibles!';
export const INSTAGRAM_URL = 'https://www.instagram.com/paraguaypublished/?hl=es-la';

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: '01.',
    discipline: 'Estrategia',
    title: 'Estrategia',
    outcome: 'Planificación con foco comercial',
    description:
      'Definimos qué comunicar, a quién hablarle y armamos un calendario mensual pensado para atraer clientes reales, no solo vistas.',
  },
  {
    number: '02.',
    discipline: 'Contenido',
    title: 'Contenido',
    outcome: 'Piezas que conectan en segundos',
    description:
      'Guionamos, producimos y editamos Reels, fotografía y mensajes pensados para retener atención y generar conversación en redes.',
  },
  {
    number: '03.',
    discipline: 'Diseño',
    title: 'Diseño',
    outcome: 'Estética que eleva tu marca',
    description:
      'Creamos identidades visuales coherentes, grillas memorables y piezas gráficas con dirección de arte que transmiten confianza.',
  },
  {
    number: '04.',
    discipline: 'Resultados',
    title: 'Resultados',
    outcome: 'Atención convertida en ventas',
    description:
      'Integramos contenido orgánico con pauta segmentada y llamados a la acción claros para llevar consultas calificadas a tu WhatsApp.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'lumina-estudio-reels',
    number: '01',
    title: 'Producción de Reels',
    brand: '',
    discipline: 'Contenido',
    year: '2026',
    format: 'Video · Reels & Social',
    metricHighlight: '1.8M vistas',
    summary: 'Cápsulas dinámicas en estudio listas para atrapar y vender.',
    howItWorks:
      'Cómo funciona: guionamos, grabamos en una jornada de estudio y editamos piezas mensuales con ganchos visuales probados para retener atención.',
    description: 'Temporada completa de video vertical grabada en estudio con luz cálida.',
    image: caseContenidoImg,
    galleryImages: [
      { src: caseContenidoImg, caption: 'Rodaje en estudio con iluminación anaranjada.' },
      { src: caseEditorialImg, caption: 'Dirección de arte para campaña.' },
    ],
    aspectClass: 'md:aspect-[16/10]',
    gridSpanClass: 'md:col-span-5',
  },
  {
    id: 'solaris-estrategia-marca',
    number: '02',
    title: 'Dirección de Marca',
    brand: '',
    discipline: 'Estrategia',
    year: '2025',
    format: 'Estrategia · Editorial',
    metricHighlight: '+140% consultas',
    summary: 'Tono de voz claro y sistema de contenido mensual.',
    howItWorks:
      'Cómo funciona: analizamos tu mercado, definimos los pilares de comunicación y armamos un calendario mensual claro para atraer clientes ideales.',
    description: 'Ordenamos el mensaje y la estética para atraer clientes de mayor valor.',
    image: caseEstrategiaImg,
    galleryImages: [
      { src: caseEstrategiaImg, caption: 'Moodboard y lineamientos editoriales.' },
      { src: caseResultadosImg, caption: 'Dossier estratégico impreso.' },
    ],
    aspectClass: 'md:aspect-[4/3]',
    gridSpanClass: 'md:col-span-7',
  },
  {
    id: 'revue-editorial-lanzamiento',
    number: '03',
    title: 'Lanzamiento de Temporada',
    brand: '',
    discipline: 'Diseño',
    year: '2025',
    format: 'Dirección de Arte',
    metricHighlight: 'Agotado en 3 semanas',
    summary: 'Campaña fotográfica con fuerza visual para agotar stock.',
    howItWorks:
      'Cómo funciona: dirigimos sesiones fotográficas y diseñamos todo el despliegue visual del lanzamiento para generar deseo desde el primer vistazo.',
    description: 'Dirección de arte cálida y editorial pensada para posicionar la colección.',
    image: caseEditorialImg,
    galleryImages: [{ src: caseEditorialImg, caption: 'Portada de campaña estacional.' }],
    aspectClass: 'md:aspect-[3/4]',
    gridSpanClass: 'md:col-span-4',
  },
  {
    id: 'orion-sistema-digital',
    number: '04',
    title: 'Ecosistema & Pauta',
    brand: '',
    discipline: 'Resultados',
    year: '2026',
    format: 'Meta Ads · Web & Grilla',
    metricHighlight: '3.6× retorno',
    summary: 'Anuncios y redes alineados para bajar costos y subir ventas.',
    howItWorks:
      'Cómo funciona: probamos creatividades ganadoras en Meta y Google Ads y optimizamos semanalmente la inversión hacia mensajes y compras reales.',
    description: 'Creatividades y pauta conectadas con resultados medibles semana a semana.',
    image: caseDigitalImg,
    galleryImages: [
      { src: caseDigitalImg, caption: 'Sistema digital multidispositivo.' },
      { src: caseResultadosImg, caption: 'Métricas y seguimiento de campaña.' },
    ],
    aspectClass: 'md:aspect-[16/9]',
    gridSpanClass: 'md:col-span-8',
  },
  {
    id: 'meridian-dossier-resultados',
    number: '05',
    title: 'Contenido B2B',
    brand: '',
    discipline: 'Resultados',
    year: '2025',
    format: 'Dossier · LinkedIn',
    metricHighlight: '+92% leads B2B',
    summary: 'Piezas claras que convierten experiencia en reuniones comerciales.',
    howItWorks:
      'Cómo funciona: transformamos tu oferta comercial en presentaciones, dossiers y contenido ejecutivo pensado para cerrar reuniones B2B.',
    description: 'Contenido ejecutivo y dossiers visuales para cerrar nuevas cuentas.',
    image: caseResultadosImg,
    galleryImages: [{ src: caseResultadosImg, caption: 'Dossier corporativo y piezas B2B.' }],
    aspectClass: 'md:aspect-[16/9]',
    gridSpanClass: 'md:col-span-12',
  },
];
