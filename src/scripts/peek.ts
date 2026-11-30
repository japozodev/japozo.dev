import { onWorkspaceChange } from './workspaces';

// Vista ampliada de los proyectos en el cubo: al dejar el ratón sobre una tarjeta, su
// ventana crece hasta la parte de arriba de la cara y el texto sale en otra debajo.
// Solo las dos ventanas reciben el ratón, así que se puede pasar a otra tarjeta sin
// salir del cubo.

const OPEN_DELAY = 150;
const CLOSE_DELAY = 160;
const SLIDE_MS = 2800;
const WHEEL_QUIET = 450;
const GROW = { duration: 380, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' };

const html = document.documentElement;
const cubeOn = () => html.classList.contains('cube');
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initPeek() {
  const section = document.getElementById('proyectos');
  const list = section?.querySelector<HTMLElement>('.projects');
  if (!section || !list) return;

  let open: HTMLElement | null = null;
  let openTimer = 0;
  let closeTimer = 0;
  let slideTimer = 0;

  const peekOf = (card: HTMLElement) => section.querySelector<HTMLElement>(`.peek[data-peek="${card.dataset.slug}"]`);

  // rectángulo de la ventana de la tarjeta en coordenadas de la cara (sin el giro del cubo)
  const cardRect = (card: HTMLElement) => {
    const win = card.querySelector<HTMLElement>('.window')!;
    let x = win.offsetLeft;
    let y = win.offsetTop;
    for (let n = win.offsetParent as HTMLElement | null; n && n !== section; n = n.offsetParent as HTMLElement | null) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { left: `${x}px`, top: `${y - list.scrollTop}px`, width: `${win.offsetWidth}px`, height: `${win.offsetHeight}px` };
  };
  const shotRect = (shot: HTMLElement) => ({
    left: `${shot.offsetLeft}px`,
    top: `${shot.offsetTop}px`,
    width: `${shot.offsetWidth}px`,
    height: `${shot.offsetHeight}px`,
  });

  const stopSlides = () => clearTimeout(slideTimer);
  const runSlides = (peek: HTMLElement) => {
    const imgs = [...peek.querySelectorAll<HTMLImageElement>('.peek__slides img')];
    const count = peek.querySelector('.peek__count');
    const timer = peek.querySelector<HTMLElement>('.peek__timer');
    if (imgs.length < 2 || !timer) return;
    timer.style.setProperty('--slide-ms', `${SLIDE_MS}ms`);
    const tick = (i: number) => {
      imgs.forEach((img, j) => img.classList.toggle('is-on', j === i));
      if (count) count.textContent = `${i + 1}/${imgs.length}`;
      // reinicia la barra de cuenta atrás
      timer.classList.remove('is-running');
      void timer.offsetWidth;
      timer.classList.add('is-running');
      slideTimer = window.setTimeout(() => tick((i + 1) % imgs.length), SLIDE_MS);
    };
    tick(0);
  };

  const show = (card: HTMLElement) => {
    const peek = peekOf(card);
    if (!peek || peek === open) return;
    if (open) hide(true);
    open = peek;
    section.classList.add('is-peeking');
    peek.classList.add('is-open');
    const shot = peek.querySelector<HTMLElement>('.peek__shot')!;
    const done = () => peek === open && (peek.classList.add('is-ready'), runSlides(peek));
    if (reduce()) return done();
    shot.animate([cardRect(card), shotRect(shot)], GROW).finished.then(done, () => {});
  };

  // vuelve a encoger hasta su tarjeta; `now` la quita sin animación (al cambiar a otra)
  const hide = (now = false) => {
    const peek = open;
    if (!peek) return;
    open = null;
    stopSlides();
    section.classList.remove('is-peeking');
    peek.classList.remove('is-ready');
    const card = list.querySelector<HTMLElement>(`.card[data-slug="${peek.dataset.peek}"]`);
    const shot = peek.querySelector<HTMLElement>('.peek__shot')!;
    const end = () => {
      if (open === peek) return;
      peek.classList.remove('is-open', 'is-warm');
      peek.querySelectorAll('.peek__slides img').forEach((img, j) => img.classList.toggle('is-on', j === 0));
      const count = peek.querySelector('.peek__count');
      if (count) count.textContent = `1/${peek.querySelectorAll('.peek__slides img').length}`;
    };
    if (now || reduce() || !card) return end();
    shot.animate([shotRect(shot), cardRect(card)], { ...GROW, duration: 260 }).finished.then(end, end);
  };

  const cancelClose = () => clearTimeout(closeTimer);
  const queueClose = () => {
    cancelClose();
    closeTimer = window.setTimeout(() => hide(), CLOSE_DELAY);
  };

  // mientras se usa la rueda no se abre nada: la vista taparía la lista que se desplaza
  let lastWheel = 0;
  const wheeling = () => performance.now() - lastWheel < WHEEL_QUIET;

  const queueOpen = (card: HTMLElement) => {
    cancelClose();
    clearTimeout(openTimer);
    // la monta invisible para que las capturas vayan cargando durante el retardo
    peekOf(card)?.classList.add('is-warm');
    openTimer = window.setTimeout(() => {
      openTimer = 0;
      if (!wheeling()) show(card);
    }, OPEN_DELAY);
  };

  list.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    const usable = (e: PointerEvent) => cubeOn() && e.pointerType === 'mouse' && !card.classList.contains('card--queued');
    card.addEventListener('pointerenter', (e) => usable(e) && queueOpen(card));
    // tras usar la rueda, basta con mover el ratón para que se abra la de debajo
    card.addEventListener('pointermove', (e) => usable(e) && !openTimer && !open && !wheeling() && queueOpen(card));
    card.addEventListener('pointerleave', () => {
      clearTimeout(openTimer);
      openTimer = 0;
      if (!open) peekOf(card)?.classList.remove('is-warm');
    });
  });

  section.querySelectorAll<HTMLElement>('.peek .window').forEach((win) => {
    win.addEventListener('pointerenter', cancelClose);
    win.addEventListener('pointerleave', queueClose);
  });

  // la rueda desplaza la lista o gira el cubo: en los dos casos sobra la vista ampliada.
  // Si cae sobre ella, la lista de debajo no se entera, así que se desplaza a mano
  // (workspaces.ts decide si en su lugar gira el cubo porque la lista está en el tope)
  section.addEventListener(
    'wheel',
    (e) => {
      lastWheel = performance.now();
      clearTimeout(openTimer);
      openTimer = 0;
      // en el siguiente frame: antes workspaces.ts tiene que ver la lista sin mover
      if ((e.target as Element).closest('.peek')) requestAnimationFrame(() => list.scrollBy({ top: e.deltaY }));
      if (open) hide(true);
    },
    { passive: true },
  );
  addEventListener('keydown', (e) => e.key === 'Escape' && hide());
  onWorkspaceChange(() => hide(true));
}
