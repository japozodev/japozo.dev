import type { ImageMetadata } from 'astro';

// capturas opcionales: si el archivo existe en assets/projects se usa; si no, la
// tarjeta muestra el dominio
const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/*.{png,jpg}', { eager: true });
const shot = (name: string) => (shots[`../assets/projects/${name}.png`] ?? shots[`../assets/projects/${name}.jpg`])?.default;

// capturas extra para la vista ampliada del cubo: <slug>-2.png, <slug>-3.png...
export const gallery = (slug: string) =>
  Object.keys(shots)
    .filter((k) => new RegExp(`/${slug}-\\d+\\.(png|jpg)$`).test(k))
    .sort()
    .map((k) => shots[k].default);

export type Lang = 'es' | 'en';
type Localized = Record<Lang, string>;

export { SITE, SOCIAL } from './profile';

export interface Project {
  slug: string;
  name: string;
  domain?: string;
  url?: string;
  image?: ImageMetadata;
  year: string;
  status: 'online' | 'queued';
  desc: Localized;
  role: Localized;
  /** etiquetas; las que cambian con el idioma van localizadas */
  stack: (string | Localized)[];
  /** versión corta del stack para la tarjeta pequeña; la vista ampliada muestra `stack` entero */
  cardStack?: (string | Localized)[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'iptopografia',
    name: 'IP Topografía',
    domain: 'iptopografia.com',
    url: 'https://iptopografia.com',
    image: shot('iptopografia'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Una empresa asturiana de topografía con servicios muy técnicos (levantamientos, escáner láser, gestión catastral) que tenía que explicárselos a clientes que no son del sector. La web los ordena por servicio, con lenguaje claro y sus trabajos a la vista. Hecha en WordPress a medida, con animaciones y detalles cuidados como la intro y la 404.',
      en: 'An Asturian land surveying firm with highly technical services (surveys, laser scanning, land registry) that needed to explain them to clients outside the trade. The site organises them by service, in plain language and with their work on show. Custom-built on WordPress, with animations and carefully crafted details like the intro and the 404.',
    },
    role: { es: 'Proyecto completo', en: 'End to end' },
    stack: ['WordPress', 'Elementor', 'Hosting', 'SEO'],
    cardStack: ['WordPress', 'Hosting', 'SEO'],
  },
  {
    slug: 'allianz',
    name: 'Allianz Partner',
    domain: 'pedroalegre.es',
    url: 'https://www.pedroalegre.es/',
    image: shot('allianz'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Una agencia de Allianz en Asturias, de seguros e inversiones, que quería una web con personalidad y lejos de la típica de aseguradora. La portada rompe el scroll de siempre con un recorrido en Z y da entrada propia a inversores, particulares y empresas, con un formulario de presupuesto que cambia según el seguro.',
      en: 'An Allianz agency in Asturias, covering insurance and investments, that wanted a site with personality, far from the usual insurer website. The home page breaks the usual scroll with a Z-shaped path and gives investors, individuals and businesses their own way in, with a quote form that changes depending on the insurance.',
    },
    role: { es: 'Proyecto completo', en: 'End to end' },
    stack: ['WordPress', 'Elementor', 'JavaScript', 'Hosting', 'SEO'],
    cardStack: ['WordPress', 'JavaScript', 'SEO'],
  },
  {
    slug: 'r2r',
    name: 'R2R Consulting',
    domain: 'r2r.es',
    url: 'https://r2r.es/',
    image: shot('r2r'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Una consultoría inmobiliaria de Gijón, Oviedo y Santander que abarca mucho: alquiler turístico, compraventa, reformas e inversión. El reto era ordenarlo sin que pareciera un catálogo: los servicios se agrupan en gestión e inversión y se apilan en tarjetas al hacer scroll, el detalle que le da personalidad. Abre con una precarga animada.',
      en: 'A property consultancy in Gijón, Oviedo and Santander that covers a lot: holiday rentals, sales, renovations and investment. The challenge was to organise it without it feeling like a catalogue: services are grouped into management and investment and stack up as cards while you scroll, the touch that gives it personality. It opens with an animated preloader.',
    },
    role: { es: 'Proyecto completo', en: 'End to end' },
    stack: ['WordPress', 'Elementor', 'JavaScript', 'Hosting', 'SEO'],
    cardStack: ['WordPress', 'JavaScript', 'SEO'],
  },
  {
    slug: 'vetcruzverde',
    name: 'Cruz Verde',
    domain: 'vetcruzverde.es',
    url: 'https://vetcruzverde.es/',
    image: shot('vetcruzverde'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Una clínica veterinaria de Vigo, referente en cirugía laparoscópica, que quería una web nueva que transmitiera cercanía y un equipo que nunca deja de actualizarse. Diseño propio y distintivo, con detalles a medida: un aviso de abierto o cerrado según su horario, tarjetas que se despliegan y tooltips. La migramos a su servidor y seguimos con ella: SEO y mejoras mes a mes.',
      en: 'A veterinary clinic in Vigo, a reference in laparoscopic surgery, that wanted a new site conveying warmth and a team that never stops keeping up to date. An original, distinctive design with custom touches: an open or closed notice based on its hours, expandable cards and tooltips. We migrated it to their server and still look after it: SEO and improvements month by month.',
    },
    role: { es: 'Proyecto completo y mantenimiento', en: 'End to end and maintenance' },
    stack: ['WordPress', 'Elementor', 'JavaScript', 'Hosting', 'SEO'],
    cardStack: ['WordPress', 'JavaScript', 'SEO'],
  },
  {
    slug: 'breoganocasion',
    name: 'Breogán Ocasión',
    domain: 'breoganocasion.com',
    url: 'https://www.breoganocasion.com/',
    image: shot('breoganocasion'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Portal de coches de segunda mano en Laravel y Livewire, hecho en equipo. Mi parte: funcionalidades del panel de administración, conectar formularios, tasaciones y reservas con el CRM de ventas, las landings de las campañas de marketing y una revisión a fondo de la versión móvil. La 404, un simulador de conducción de juguete, también es mía.',
      en: 'Used car portal built with Laravel and Livewire as a team. My part: features for the admin panel, connecting forms, trade-in valuations and bookings to the sales CRM, the landing pages for marketing campaigns and a thorough review of the mobile version. The 404, a toy driving simulator, is mine too.',
    },
    role: { es: 'Back, front y mantenimiento', en: 'Back end, front end and maintenance' },
    stack: ['Laravel', 'Livewire', 'Tailwind', 'CRM'],
    cardStack: ['Laravel', 'Livewire', 'CRM'],
  },
  {
    slug: 'japozo',
    name: 'japozo.dev',
    domain: 'japozo.dev',
    url: 'https://japozo.dev',
    image: shot('japozo'),
    year: '2026',
    status: 'online',
    desc: {
      es: 'Este portfolio. El reto era enseñar cómo trabajo, no contarlo: un escritorio Linux con un cubo de workspaces al estilo Compiz, una terminal que funciona de verdad, una versión móvil que gira al deslizar y una 404 que es un laberinto en 3D. Sin plantillas ni librerías de animación.',
      en: "This portfolio. The challenge was to show how I work, not to tell it: a Linux desktop with a Compiz-style workspace cube, a terminal that really works, a mobile version that spins as you swipe and a 404 that's a 3D maze. No templates or animation libraries.",
    },
    role: { es: 'Idea, diseño y desarrollo', en: 'Concept, design and development' },
    stack: ['Astro', 'CSS 3D', 'JavaScript'],
  },
];

// Salida estilo `pacman -Q`, con para qué se usa cada cosa en lugar de la versión
export const STACK = [
  { pkg: 'wordpress', use: { es: 'webs de cliente', en: 'client sites' }, icon: '' },
  { pkg: 'elementor', use: { es: 'diseño visual', en: 'visual design' }, icon: '' },
  { pkg: 'astro', use: { es: 'webs rápidas', en: 'fast sites' }, icon: '' },
  { pkg: 'laravel', use: { es: 'apps a medida', en: 'custom apps' }, icon: '' },
  { pkg: 'livewire', use: { es: 'paneles admin', en: 'admin panels' }, icon: '' },
  { pkg: 'javascript', use: { es: 'interacción', en: 'interactivity' }, icon: '' },
  { pkg: 'html5', use: { es: 'maquetación', en: 'layout' }, icon: '' },
  { pkg: 'css3', use: { es: 'estilo y 3D', en: 'style & 3D' }, icon: '' },
  { pkg: 'tailwind', use: { es: 'estilo y prototipos', en: 'styling & prototypes' }, icon: '' },
  { pkg: 'bootstrap', use: { es: 'estilos y diseño', en: 'styling & design' }, icon: '' },
  { pkg: 'plesk', use: { es: 'servidores', en: 'servers' }, icon: '' },
  { pkg: 'docker', use: { es: 'entornos dev', en: 'dev setups' }, icon: '' },
  { pkg: 'redis', use: { es: 'caché', en: 'caching' }, icon: '' },
  { pkg: 'cloudflare', use: { es: 'cdn y dns', en: 'cdn & dns' }, icon: '' },
];

// Salida estilo `git log --graph --oneline --decorate` (base del cubo y "sobre mí"): la
// rama de estudios sale del trabajo en seguridad y se fusiona en main al entrar en
// Kewo. `graph` es el dibujo de ramas tal cual lo pinta git (columna 0 = main).
export const GITGRAPH: { graph: string; hash?: string; refs?: string; msg?: Localized }[] = [
  {
    graph: '* ',
    hash: 'a27f0de',
    refs: 'HEAD -> main',
    msg: { es: 'feat: japozo.dev v27, rehecha desde cero', en: 'feat: japozo.dev v27, rebuilt from scratch' },
  },
  { graph: '* ', hash: '9c41b2e', msg: { es: 'feat: desarrollador web en @Kewo', en: 'feat: web developer at @Kewo' } },
  {
    graph: '*   ',
    hash: 'e1f0b7c',
    msg: { es: "Merge branch 'desarrollo-web'", en: "Merge branch 'desarrollo-web'" },
  },
  { graph: '|\\' },
  {
    graph: '| * ',
    hash: '7d3e9a1',
    refs: 'desarrollo-web',
    msg: { es: 'feat: prácticas en @Kewo, y me contratan', en: 'feat: internship at @Kewo, and they hire me' },
  },
  {
    graph: '| * ',
    hash: 'b84d2f0',
    msg: { es: 'feat: ciclo superior de desarrollo web', en: 'feat: web development degree' },
  },
  {
    graph: '* | ',
    hash: 'c5a1d9e',
    msg: { es: 'chore: obras de día, código de noche y padre a jornada completa', en: 'chore: site work by day, code by night and full-time dad' },
  },
  { graph: '|/' },
  {
    graph: '* ',
    hash: '5e8d1ec',
    msg: { es: 'feat: obras, clientes y presupuestos en Viserco', en: 'feat: jobs, clients and quotes at Viserco' },
  },
  {
    graph: '* ',
    hash: '0000001',
    refs: 'tag: v1.0',
    msg: {
      es: 'init: cámaras, alarmas y racks en Desecom (León)',
      en: 'init: cameras, alarms and racks at Desecom (León)',
    },
  },
];
