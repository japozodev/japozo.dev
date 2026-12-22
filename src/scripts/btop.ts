// Anima la ventana btop: cada habilidad oscila alrededor de su valor y deja un rastro
// de barras como las gráficas de CPU. Se pausa cuando no está en pantalla.

const BLOCKS = '▁▂▃▄▅▆▇█';
const HISTORY = 120; // muestras que se guardan por fila

export function initBtop(root: HTMLElement) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = root.querySelector<HTMLElement>('[data-btop-clock]');
  const rows = [...root.querySelectorAll<HTMLElement>('.row')].map((row) => {
    const spark = row.querySelector<HTMLElement>('[data-spark]')!;
    const base = Number(row.dataset.base);
    return { spark, pct: row.querySelector<HTMLElement>('[data-pct]')!, base, hist: [] as number[] };
  });
  const procs = [...root.querySelectorAll<HTMLElement>('.btop__procs li')].map((li) => ({
    el: li.querySelector<HTMLElement>('[data-proc-cpu]')!,
    base: Number(li.dataset.cpu),
  }));

  // cuántas barras caben; las gráficas de todas las filas miden lo mismo
  const { spark } = rows[0];
  const measure = () => {
    const probe = document.createElement('span');
    probe.textContent = '0'.repeat(100);
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre';
    spark.append(probe);
    // offsetWidth no cuenta la escala con la que se abre la ventana
    const ch = probe.offsetWidth / 100 || 8;
    probe.remove();
    return Math.max(4, Math.floor(spark.clientWidth / ch));
  };
  let cols = 0;

  const sample = () =>
    rows.forEach((r) => {
      r.hist.push(Math.min(100, Math.max(5, r.base + (Math.random() - 0.5) * 18)));
      if (r.hist.length > HISTORY) r.hist.shift();
    });
  const paint = () => {
    if (clock) clock.textContent = new Date().toLocaleTimeString('es-ES');
    rows.forEach((r) => {
      r.spark.textContent = r.hist.slice(-cols).map((h) => BLOCKS[Math.round((h / 100) * 7)]).join('').padStart(cols, BLOCKS[0]);
      r.pct.textContent = `${Math.round(r.hist[r.hist.length - 1])}%`;
    });
    procs.forEach((p) => {
      p.el.textContent = Math.max(0, p.base + (Math.random() - 0.5) * p.base * 0.8).toFixed(1);
    });
  };
  const tick = () => {
    sample();
    paint();
  };

  // rellena el histórico para no empezar vacío
  for (let i = 0; i < HISTORY; i++) sample();
  new ResizeObserver(() => {
    cols = measure();
    paint();
  }).observe(spark);
  if (reduce) return;

  let timer = 0;
  const start = () => !timer && (timer = window.setInterval(tick, 1000));
  const stop = () => {
    clearInterval(timer);
    timer = 0;
  };
  new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop())).observe(root);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
}
