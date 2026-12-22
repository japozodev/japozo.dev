// Sistema de ficheros de juguete de la terminal: una carpeta por sección. El contenido
// se lee de la propia página, así los textos no se repiten.

const text = (root: ParentNode, sel: string) => root.querySelector(sel)?.textContent?.trim().replace(/\s+/g, ' ') ?? '';

export interface ProjectFile {
  slug: string;
  name: string;
  url: string;
  desc: string;
  role: string;
  stack: string;
}

export const projects = (): ProjectFile[] =>
  [...document.querySelectorAll<HTMLElement>('.card[data-slug]')].map((card) => ({
    slug: card.dataset.slug!,
    name: text(card, '.card__title'),
    url: card.querySelector<HTMLAnchorElement>('.card__link')?.href ?? '',
    desc: text(card, '.card__desc'),
    role: text(card, '.card__meta div:first-child dd'),
    stack: [...card.querySelectorAll('.tag')].map((t) => t.textContent).join(', '),
  }));

const baseName = (path: string) => path.toLowerCase().replace(/\/+$/, '').split('/').pop() ?? '';

export const findProject = (path: string) => {
  const slug = baseName(path).replace(/\.md$/, '');
  return projects().find((p) => p.slug === slug);
};

export const aboutText = () => [...document.querySelectorAll('.about__text p')].map((p) => p.textContent?.trim()).join('\n\n');

/** ficheros de una carpeta; la raíz es '' */
export const listFiles = (dir: string): string[] => {
  switch (dir) {
    case 'proyectos':
      return projects().map((p) => `${p.slug}.md`);
    case 'sobre-mi':
      return ['sobre-mi.md'];
    case 'contacto':
      return ['contacto.sh'];
    default:
      return ['bio.txt'];
  }
};

export const isFile = (path: string, file: string) => baseName(path) === file;
