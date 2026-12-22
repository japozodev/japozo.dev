import { SOCIAL } from '../data/profile';
import { THEMES } from '../data/themes';
import { applyTheme, currentTheme } from './theme';
import { getEmail } from './email';
import { crab } from './crab';
import { goToSection, spinCube } from './workspaces';
import { cava, cmatrix } from './effects';
import { hyprctl } from './hyprctl';
import { aboutText, findProject, isFile, listFiles, projects, type ProjectFile } from './files';


const BOOT_LINES = [
  '[    0.000000] Linux version 6.12.4 (pozo@japozo) (gcc 14.2.1)',
  '[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz root=UUID=japozo-dev rw quiet',
  '[    0.041337] ACPI: Core revision 20240827',
  '[    0.218204] PCI: Using configuration type 1 for base access',
  '[    0.612083] nvme nvme0: 16/0/0 default/read/poll queues',
  '[  OK  ] Reached target Local File Systems.',
  '[  OK  ] Started Network Manager.',
  '[  OK  ] Mounted /home/pozo/proyectos.',
  '[  OK  ] Loaded font Hack Nerd Font.',
  '[  OK  ] Started Hyprland compositor.',
  '[  OK  ] Started JavaScript Runtime.',
  '[  OK  ] Reached target Creative Mode.',
  '[    2.104512] japozo.dev: portfolio v27 ready',
];

const SHUTDOWN_LINES = [
  '[  OK  ] Stopped target Graphical Interface.',
  '[  OK  ] Stopped Hyprland compositor.',
  '[  OK  ] Stopped japozo.dev portfolio service.',
  '[  OK  ] Unmounted /home/pozo.',
  '[  OK  ] Reached target System Reboot.',
  'Rebooting.',
];

type Lang = 'es' | 'en';

const TXT = {
  es: {
    welcome: 'Bienvenido a <b>japozo.dev</b>. Escribe <span class="ok">help</span> para ver los comandos.',
    kittyWelcome: 'Nueva ventana de kitty. Escribe <span class="ok">exit</span> para cerrarla.',
    notFound: (c: string) => `zsh: comando no encontrado: ${c}`,
    help: [
      ['help', 'muestra esta ayuda'],
      ['whoami · fastfetch', 'quién soy'],
      ['ls · cd · pwd', 'muévete por proyectos, sobre-mi y contacto'],
      ['cat <fichero>', 'lee bio.txt o la ficha de un proyecto'],
      ['open <proyecto>', 'abre la web de un proyecto'],
      ['email · github · linkedin', 'contacto'],
      ['tema [nombre]', 'cambia el tema de colores'],
      ['kitty', 'abre otra terminal en el mosaico'],
      ['cube', 'una vuelta al cubo de workspaces'],
      ['cmatrix · cava', 'efectos (cualquier tecla para salir)'],
      ['hyprctl', 'ajusta el escritorio en vivo'],
      ['lang en', 'switch to English'],
      ['404', 'piérdete en la página que no existe'],
      ['reboot', 'reinicia el sistema'],
      ['vim', 'tú sabrás'],
      ['history · date · clear', 'lo de siempre'],
    ],
    whoami: 'pozo, desarrollador web en Gijón. Del cable al código.',
    readme:
      'Webs cuidadas y memorables, desde el diseño hasta el servidor.\nAntes, 20 años montando instalaciones de seguridad y sistemas, de la cámara al rack.\nAhora, desarrollador web en @Kewo.',
    themes: 'Temas disponibles (usa: tema &lt;nombre&gt;):',
    themeSet: (t: string) => `Tema cambiado a <span class="ok">${t}</span>.`,
    themeBad: (t: string) => `tema: '${t}' no existe.`,
    cdBad: (t: string) => `cd: no existe el directorio: ${t}`,
    going: (t: string) => `Cambiando al workspace ~/${t}...`,
    sudo: 'pozo no está en el archivo sudoers. Este incidente será reportado.',
    hire: '[sudo] contraseña para pozo: ********\n<span class="ok">Acceso concedido.</span> Me encanta la idea. Te llevo a contacto...',
    rm: 'Buen intento. Este sistema está protegido por café y copias de seguridad.',
    exit: 'logout cancelado. Buena elección: te llevo a contacto.',
    exitConfirm: '¿Seguro que quieres cerrar la pestaña?\n\n¿No preferirías quedarte y escribirme? Pulsa Cancelar y te llevo a contacto.',
    opening: (t: string) => `Abriendo ${t}...`,
    neofetch: 'neofetch: descansa en paz. Prueba con <span class="ok">fastfetch</span>.',
    langSwitch: 'Cambiando de idioma...',
    kittyFull: 'hyprland: workspace lleno. Cierra una ventana con <span class="ok">exit</span>.',
    kittyOpen: 'Abriendo kitty...',
    cube: 'compiz --replace &amp;  <span class="c-muted"># como en 2008</span>',
    cubeOff: 'cube: la pantalla es demasiado pequeña para el cubo.',
    rebootKitty: 'reboot: hazlo desde la terminal principal.',
    notFoundPage: 'Entrando en el laberinto...',
    noFile: (cmd: string, f: string) => `${cmd}: ${f}: no existe el fichero o el directorio`,
    isDir: (f: string) => `cat: ${f}: es un directorio`,
    catEmpty: 'miau',
    topDir: 'Más arriba no hay nada: esto es mi casa.',
    openUsage: 'uso: open &lt;proyecto&gt;. Con <span class="ok">ls proyectos</span> los ves todos.',
    project: { role: 'rol', stack: 'stack' },
    contactFile: '#!/bin/sh\n# sin formularios ni robots: me escribes y te contesto yo\nemail || linkedin',
    manEmpty: '¿Qué página de manual quieres?\nPrueba con <span class="ok">man pozo</span>.',
    manNone: (c: string) => `No hay ninguna página de manual para ${c}. Aquí se aprende rompiendo cosas.`,
    manPozo:
      '<b>POZO(1)</b>  Manual del usuario  <b>POZO(1)</b>\n\n<b>NOMBRE</b>\n  pozo: hace webs y se queda a\n  cuidarlas\n\n<b>SINOPSIS</b>\n  pozo [opciones] proyecto\n\n<b>OPCIONES</b>\n  <span class="ok">--cafe</span>\n    obligatoria antes de las 10\n  <span class="ok">--urgente</span>\n    los viernes se ignora\n  <span class="ok">--es-un-momento</span>\n    equivale a tres días\n\n<b>ERRORES CONOCIDOS</b>\n  Se entretiene demasiado con las 404',
    vimOpen: '~\n~       VIM - Vi MEJORADO\n~\n~  :q para salir (o eso dicen)\n~',
    vimTries: [
      'E37: hay cambios sin guardar. Los que has hecho intentando salir.',
      'E492: buen intento. Hay gente aquí dentro desde 2009 y ya se turnan para el café.',
      'Anda, sal, que te abro yo la puerta. Vuelve cuando quieras.',
    ],
    nano: 'nano: aquí se viene a sufrir. Prueba con <span class="ok">vim</span>.',
  },
  en: {
    welcome: 'Welcome to <b>japozo.dev</b>. Type <span class="ok">help</span> to list the commands.',
    kittyWelcome: 'New kitty window. Type <span class="ok">exit</span> to close it.',
    notFound: (c: string) => `zsh: command not found: ${c}`,
    help: [
      ['help', 'show this help'],
      ['whoami · fastfetch', 'who I am'],
      ['ls · cd · pwd', 'move around proyectos, sobre-mi and contacto'],
      ['cat <file>', 'read bio.txt or a project file'],
      ['open <project>', 'open the website of a project'],
      ['email · github · linkedin', 'contact'],
      ['theme [name]', 'change the colour theme'],
      ['kitty', 'open another terminal in the tiling'],
      ['cube', 'spin the workspace cube'],
      ['cmatrix · cava', 'effects (any key to quit)'],
      ['hyprctl', 'tweak the desktop live'],
      ['lang es', 'cambiar a español'],
      ['404', 'get lost in the page that is not there'],
      ['reboot', 'restart the system'],
      ['vim', 'at your own risk'],
      ['history · date · clear', 'the usual'],
    ],
    whoami: 'pozo, web developer in Gijón, Spain. From cable to code.',
    readme:
      'Polished, memorable websites, from design to server.\nBefore that, 20 years building security and systems installations, from the camera to the rack.\nNow, web developer at @Kewo.',
    themes: 'Available themes (use: theme &lt;name&gt;):',
    themeSet: (t: string) => `Theme switched to <span class="ok">${t}</span>.`,
    themeBad: (t: string) => `theme: '${t}' not found.`,
    cdBad: (t: string) => `cd: no such directory: ${t}`,
    going: (t: string) => `Switching to workspace ~/${t}...`,
    sudo: 'pozo is not in the sudoers file. This incident will be reported.',
    hire: '[sudo] password for pozo: ********\n<span class="ok">Access granted.</span> Love the idea. Taking you to contact...',
    rm: 'Nice try. This system is protected by coffee and backups.',
    exit: 'logout cancelled. Good call: taking you to contact.',
    exitConfirm: "Sure you want to close the tab?\n\nWouldn't you rather stay and drop me a line? Hit Cancel and I'll take you to contact.",
    opening: (t: string) => `Opening ${t}...`,
    neofetch: 'neofetch: rest in peace. Try <span class="ok">fastfetch</span>.',
    langSwitch: 'Switching language...',
    kittyFull: 'hyprland: workspace is full. Close a window with <span class="ok">exit</span>.',
    kittyOpen: 'Opening kitty...',
    cube: 'compiz --replace &amp;  <span class="c-muted"># like it is 2008</span>',
    cubeOff: 'cube: the screen is too small for the cube.',
    rebootKitty: 'reboot: run it from the main terminal.',
    notFoundPage: 'Entering the maze...',
    noFile: (cmd: string, f: string) => `${cmd}: ${f}: no such file or directory`,
    isDir: (f: string) => `cat: ${f}: is a directory`,
    catEmpty: 'meow',
    topDir: 'Nothing further up: this is my home.',
    openUsage: 'usage: open &lt;project&gt;. Run <span class="ok">ls proyectos</span> to see them all.',
    project: { role: 'role', stack: 'stack' },
    contactFile: '#!/bin/sh\n# no forms, no bots: you write, I answer\nemail || linkedin',
    manEmpty: 'What manual page do you want?\nTry <span class="ok">man pozo</span>.',
    manNone: (c: string) => `No manual entry for ${c}. Here we learn by breaking things.`,
    manPozo:
      '<b>POZO(1)</b>     User Manual     <b>POZO(1)</b>\n\n<b>NAME</b>\n  pozo: builds websites and sticks\n  around to look after them\n\n<b>SYNOPSIS</b>\n  pozo [options] project\n\n<b>OPTIONS</b>\n  <span class="ok">--coffee</span>\n    required before 10 am\n  <span class="ok">--urgent</span>\n    ignored on Friday afternoons\n  <span class="ok">--quick-one</span>\n    same as three days\n\n<b>BUGS</b>\n  Spends far too long on 404 pages',
    vimOpen: '~\n~       VIM - Vi IMproved\n~\n~  :q to exit (or so they say)\n~',
    vimTries: [
      'E37: no write since last change. The changes you made while trying to leave.',
      'E492: nice try. Some people have been in here since 2009 and take turns making coffee.',
      "Go on, I'll get the door for you. Come back any time.",
    ],
    nano: 'nano: we come here to suffer. Try <span class="ok">vim</span>.',
  },
};

// alias de directorios -> id de sección
const SECTIONS: Record<string, string> = {
  inicio: 'inicio',
  home: 'inicio',
  '~': 'inicio',
  proyectos: 'proyectos',
  projects: 'proyectos',
  'sobre-mi': 'sobre-mi',
  'sobre-mí': 'sobre-mi',
  about: 'sobre-mi',
  contacto: 'contacto',
  contact: 'contacto',
};

const sectionFor = (name: string) => (Object.hasOwn(SECTIONS, name) ? SECTIONS[name] : undefined);

const COMMANDS = [
  'help', 'whoami', 'fastfetch', 'ls', 'cat bio.txt', 'cd', 'pwd', 'open', 'man pozo', 'vim', 'uname -a', 'email', 'github', 'linkedin',
  'tema', 'theme', 'kitty', 'cube', 'cmatrix', 'cava', 'hyprctl', 'lang', 'history', 'date', 'clear',
  'sudo hire-me', 'exit', 'reboot', '404', 'proyectos', 'projects', 'contacto', 'contact', 'sobre-mi', 'about', 'echo',
];

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export interface TerminalOptions {
  boot?: boolean;
  /** abre una kitty nueva; devuelve false si no cabe */
  spawn?: () => boolean;
  /** cierra esta ventana (solo en kitties) */
  close?: () => void;
}

export interface TerminalApi {
  run: (cmd: string) => void;
  typeAndRun: (cmd: string, speed?: number) => Promise<void>;
  ready: Promise<void>;
  focus: () => void;
}

export function createTerminal(root: HTMLElement, opts: TerminalOptions = {}): TerminalApi | null {
  const term = root.querySelector<HTMLElement>('.term');
  const out = root.querySelector<HTMLElement>('.term__out');
  const form = root.querySelector<HTMLFormElement>('.term__line');
  const input = root.querySelector<HTMLInputElement>('.term__input');
  if (!term || !out || !form || !input) return null;

  const lang: Lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  const T = TXT[lang];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const history: string[] = [];
  let histIdx = 0;
  // carpeta actual: '' es la raíz (~) o el id de una sección
  let cwd = '';
  // intentos de salir de vim; null si no está abierto
  let vimTries: number | null = null;
  let skipBoot = false;
  // efecto a pantalla completa en curso (cmatrix, cava); se para con cualquier tecla
  let stopEffect: (() => void) | null = null;
  const haltEffect = () => {
    stopEffect?.();
    stopEffect = null;
  };

  const scrollDown = () => (term.scrollTop = term.scrollHeight);

  const print = (html: string, cls = '') => {
    const line = document.createElement('div');
    line.className = `line ${cls}`.trim();
    line.innerHTML = html;
    out.appendChild(line);
    scrollDown();
    return line;
  };

  const cwdLabel = () => (cwd ? `~/${cwd}` : '~');
  const setCwd = (dir: string) => {
    cwd = dir;
    form.querySelector('.seg--path')!.textContent = cwdLabel();
  };

  // carpeta a la que apunta una ruta ('' es la raíz); undefined si no existe
  const resolveDir = (path: string) => {
    const parts = /^[~/]/.test(path) || !cwd ? [] : [cwd];
    for (const part of path.toLowerCase().replace(/^~/, '').split('/')) {
      if (part === '..') parts.pop();
      else if (part && part !== '.') parts.push(part);
    }
    if (!parts.length) return '';
    const section = parts.length === 1 ? sectionFor(parts[0]) : undefined;
    return section === 'inicio' ? '' : section;
  };

  const link = (url: string, label = url) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;

  const ls = (path: string) => {
    const dir = resolveDir(path);
    if (dir === undefined) return print(T.noFile('ls', esc(path)), 'c-danger');
    if (dir === 'proyectos') return print(projects().map((p) => link(p.url, `${p.slug}.md`)).join('  '));
    const folders = dir ? [] : ['proyectos', 'sobre-mi', 'contacto'].map((d) => `<a href="#${d}">${d}/</a>`);
    return print([...folders, ...listFiles(dir)].join('  '));
  };

  const projectHtml = (p: ProjectFile) =>
    `<span class="ok"># ${esc(p.name)}</span>\n${link(p.url)}\n\n${esc(p.desc)}\n\n<span class="ok">${T.project.role}:</span> ${esc(p.role)}\n<span class="ok">${T.project.stack}:</span> ${esc(p.stack)}`;

  const cat = (path: string) => {
    if (!path) return print(T.catEmpty);
    if (resolveDir(path) !== undefined) return print(T.isDir(esc(path)), 'c-danger');
    if (isFile(path, 'bio.txt') || isFile(path, 'bio')) return print(T.readme);
    if (isFile(path, 'sobre-mi.md')) return print(esc(aboutText()));
    if (isFile(path, 'contacto.sh')) return print(T.contactFile);
    const project = findProject(path);
    return project ? print(projectHtml(project)) : print(T.noFile('cat', esc(path)), 'c-danger');
  };

  const open = (path: string) => {
    if (!path) return print(T.openUsage);
    const project = findProject(path);
    if (!project) return print(T.noFile('open', esc(path)), 'c-danger');
    print(`${T.opening(esc(project.name))} ${link(project.url)}`, 'c-muted');
    window.open(project.url, '_blank', 'noopener');
  };

  const man = (page: string) => {
    if (!page) return print(T.manEmpty);
    return print(page.toLowerCase() === 'pozo' ? T.manPozo : T.manNone(esc(page)));
  };

  // con vim abierto da igual lo que se escriba: al tercer intento deja salir
  const vimInput = (cmdline: string) => {
    print(esc(cmdline));
    const n = vimTries ?? 0;
    const last = n === T.vimTries.length - 1;
    print(T.vimTries[n], last ? 'c-accent' : 'c-danger');
    vimTries = last ? null : n + 1;
  };

  const promptHtml = (cmd: string) =>
    `<span class="prompt"><span class="seg seg--os">pozo</span><span class="seg seg--path">${cwdLabel()}</span><span class="seg-end"></span></span> ${esc(cmd)}`;

  // fastfetch: la salida se renderiza en el servidor dentro de <template id="ff-tpl">
  const fastfetch = () => {
    const tpl = document.getElementById('ff-tpl') as HTMLTemplateElement | null;
    if (tpl) print('').appendChild(tpl.content.cloneNode(true));
  };

  const goTo = (id: string) => goToSection(id);

  // exit o el botón de cerrar: una kitty se cierra sin más; la terminal principal
  // pregunta antes de abandonar la página
  const quit = () => {
    if (opts.close) {
      haltEffect();
      return opts.close();
    }
    if (!confirm(T.exitConfirm)) {
      print(T.exit, 'c-magenta');
      return goTo('contacto');
    }
    window.close(); // solo funciona si la pestaña la abrió un script
    setTimeout(() => (location.href = 'about:blank'), 150);
  };

  // botones de la barra de título
  root.querySelector('.window__ctl')?.addEventListener('click', (e) => {
    const action = (e.target as Element).closest<HTMLElement>('[data-win]')?.dataset.win;
    if (action === 'close') return quit();
    if (action === 'min') {
      root.classList.remove('is-max');
      root.classList.toggle('is-min');
    }
    if (action === 'max') {
      root.classList.remove('is-min');
      root.classList.toggle('is-max');
    }
  });

  const exec = (raw: string) => {
    const cmdline = raw.trim();
    if (vimTries !== null) return vimInput(cmdline);
    print(promptHtml(cmdline));
    if (!cmdline) return;
    history.push(cmdline);
    histIdx = history.length;

    const [cmd, ...args] = cmdline.split(/\s+/);
    const arg = args.join(' ');
    const c = cmd.toLowerCase();

    const section = sectionFor(c);
    if (section && c !== '~') {
      print(T.going(c), 'c-muted');
      return goTo(section);
    }

    switch (c) {
      case 'help':
      case 'ayuda':
        return print(`<div class="cols">${T.help.map(([k, v]) => `<span class="ok">${esc(k)}</span><span class="c-muted">${v}</span>`).join('')}</div>`);
      case 'whoami':
        return print(T.whoami);
      case 'fastfetch':
        return fastfetch();
      case 'neofetch':
        return print(T.neofetch);
      case 'ls':
        return ls(args.filter((a) => !a.startsWith('-')).join(' '));
      case 'cat':
        return cat(arg);
      case 'open':
      case 'xdg-open':
        return open(arg);
      case 'pwd':
        return print(`/home/pozo${cwd && `/${cwd}`}`);
      case 'uname':
        return print(arg ? 'Linux japozo 6.12.4 #27 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux' : 'Linux');
      case 'man':
        return man(arg);
      case 'vi':
      case 'vim':
      case 'nvim':
        vimTries = 0;
        return print(T.vimOpen, 'c-info');
      case 'nano':
        return print(T.nano);
      case './contacto.sh':
        return goTo('contacto');
      case 'cd': {
        const target = resolveDir(arg || '~');
        if (target === undefined) return print(T.cdBad(esc(arg)), 'c-danger');
        if (!target && !cwd && arg.startsWith('..')) return print(T.topDir);
        setCwd(target);
        print(T.going(target), 'c-muted');
        return goTo(target || 'inicio');
      }
      case 'email': {
        const mail = getEmail();
        return print(`<a href="mailto:${mail}">${mail}</a>`);
      }
      case 'github':
      case 'linkedin': {
        const url = SOCIAL[c];
        print(`${T.opening(c)} <a href="${url}" target="_blank" rel="noopener">${url}</a>`, 'c-muted');
        window.open(url, '_blank', 'noopener');
        return;
      }
      case 'tema':
      case 'theme': {
        if (!arg) {
          return print(
            `${T.themes}\n` +
              THEMES.map((th) => `  ${th.id === currentTheme() ? '<span class="ok">●</span>' : '○'} ${th.id}  <span class="c-muted">${th.label}</span>`).join('\n'),
          );
        }
        const id = arg.toLowerCase().split(/\s/)[0];
        return applyTheme(id) ? print(T.themeSet(id)) : print(T.themeBad(esc(id)), 'c-danger');
      }
      case 'kitty':
      case 'alacritty':
      case 'foot': {
        if (!opts.spawn) return print(T.notFound(esc(cmd)), 'c-danger');
        print(T.kittyOpen, 'c-muted');
        if (!opts.spawn()) print(T.kittyFull, 'c-warn');
        return;
      }
      case 'cube':
      case 'compiz':
        if (!document.documentElement.classList.contains('cube')) return print(T.cubeOff, 'c-warn');
        print(T.cube, 'c-muted');
        return void setTimeout(spinCube, 250);
      case 'cmatrix':
        stopEffect = cmatrix(term);
        return;
      case 'cava':
        stopEffect = cava(term);
        return;
      case 'hyprctl':
        return print(hyprctl(args, lang));
      case 'lang':
      case 'idioma': {
        const to = arg.toLowerCase() === 'en' ? 'en' : arg.toLowerCase() === 'es' ? 'es' : lang === 'es' ? 'en' : 'es';
        if (to === lang) return;
        print(T.langSwitch, 'c-muted');
        setTimeout(() => (location.href = to === 'es' ? '/' : '/en/'), 300);
        return;
      }
      case 'history':
        return print(history.map((h, i) => `${String(i + 1).padStart(4)}  ${esc(h)}`).join('\n'));
      case 'date':
        return print(new Date().toLocaleString(lang === 'es' ? 'es-ES' : 'en-GB', { dateStyle: 'full', timeStyle: 'medium' }));
      case 'clear':
        out.innerHTML = '';
        return;
      case 'echo':
        return print(esc(arg));
      case 'sudo':
        if (/hire|contrat/i.test(arg)) {
          print(T.hire);
          setTimeout(() => goTo('contacto'), 900);
          return;
        }
        return print(T.sudo, 'c-danger');
      case 'rm':
        return print(T.rm, 'c-warn');
      case 'exit':
      case 'logout':
        return quit();
      // easter egg: no sale en help ni en el autocompletado
      case 'claude':
        print('clac clac', 'c-muted');
        return void crab(term);
      case '404':
        print(T.notFoundPage, 'c-muted');
        return void setTimeout(() => (location.href = lang === 'es' ? '/404' : '/404?lang=en'), 500);
      case 'reboot':
        if (!opts.boot) return print(T.rebootKitty, 'c-warn');
        return void reboot();
      default:
        return print(T.notFound(esc(cmd)), 'c-danger');
    }
  };

  // tras cada comando la vista baja hasta el prompt (fastfetch añade su salida
  // después de imprimir la línea, así que no basta con el scroll de print)
  const run = (raw: string) => {
    exec(raw);
    scrollDown();
  };

  const typeAndRun = async (cmd: string, speed = 45) => {
    if (reduceMotion) return run(cmd);
    input.value = '';
    for (const ch of cmd) {
      input.value += ch;
      await sleep(speed);
    }
    input.value = '';
    run(cmd);
  };

  // --- arranque: rápido, no bloquea la página y se puede saltar ---
  const boot = async () => {
    if (!reduceMotion) {
      term.dataset.booting = '';
      out.setAttribute('aria-busy', 'true');
      const skip = () => (skipBoot = true);
      term.addEventListener('pointerdown', skip, { once: true });
      document.addEventListener('keydown', skip, { once: true });

      for (const l of BOOT_LINES) {
        if (skipBoot) break;
        print(
          esc(l)
            .replace(/\[\s+OK\s+\]/, '[<span class="ok">  OK  </span>]')
            .replace(/^\[\s*[\d.]+\]/, (m) => `<span class="ts">${m}</span>`),
          'boot',
        );
        await sleep(40 + Math.random() * 60);
      }
      if (!skipBoot) await sleep(250);
      out.innerHTML = '';
      out.removeAttribute('aria-busy');
    }

    delete term.dataset.booting;

    print(promptHtml('fastfetch').replace(/ fastfetch$/, ' '), 'typing');
    const typingLine = out.lastElementChild as HTMLElement;
    if (!reduceMotion && !skipBoot) {
      typingLine.innerHTML += '<span class="cursor"></span>';
      for (const ch of 'fastfetch') {
        await sleep(55);
        typingLine.querySelector('.cursor')!.insertAdjacentText('beforebegin', ch);
      }
      await sleep(150);
    }
    typingLine.remove();
    run('fastfetch');
    history.length = 0;
    histIdx = 0;
    print(T.welcome);
  };

  // reboot: apaga los servicios, limpia la pantalla y repite el arranque
  let rebooting = false;
  const reboot = async () => {
    if (rebooting) return;
    rebooting = true;
    skipBoot = false;
    if (!reduceMotion) {
      term.dataset.booting = '';
      for (const l of SHUTDOWN_LINES) {
        print(esc(l).replace(/\[\s+OK\s+\]/, '[<span class="ok">  OK  </span>]'), 'boot');
        await sleep(90 + Math.random() * 90);
      }
      await sleep(500);
    }
    out.innerHTML = '';
    await boot();
    rebooting = false;
    input.focus({ preventScroll: true });
  };

  // --- interacción ---
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = '';
    run(v);
  });

  input.addEventListener('keydown', (e) => {
    if (stopEffect) {
      e.preventDefault();
      haltEffect();
      return;
    }
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      histIdx = Math.max(0, histIdx - 1);
      input.value = history[histIdx] ?? '';
    } else if (e.key === 'ArrowDown' && history.length) {
      e.preventDefault();
      histIdx = Math.min(history.length, histIdx + 1);
      input.value = history[histIdx] ?? '';
    } else if (e.key === 'Tab') {
      const v = input.value.toLowerCase();
      if (!v) return;
      e.preventDefault();
      const [first, ...rest] = v.split(' ');
      const pools: Record<string, () => string[]> = {
        cd: () => Object.keys(SECTIONS),
        ls: () => Object.keys(SECTIONS),
        cat: () => ['', 'proyectos', 'sobre-mi', 'contacto'].flatMap(listFiles),
        open: () => projects().map((p) => p.slug),
        tema: () => THEMES.map((t) => t.id),
        theme: () => THEMES.map((t) => t.id),
      };
      if (rest.length && Object.hasOwn(pools, first)) {
        const pool = pools[first]();
        const hit = pool.find((p) => p.startsWith(rest.join(' ')));
        if (hit) input.value = `${first} ${hit}`;
      } else {
        const hit = COMMANDS.find((c) => c.startsWith(v));
        if (hit) input.value = hit;
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      out.innerHTML = '';
    }
  });

  // click en la terminal = foco al input (sin robar la selección de texto); también corta efectos
  term.addEventListener('click', () => {
    haltEffect();
    if (!getSelection()?.toString()) input.focus({ preventScroll: true });
  });

  let ready: Promise<void>;
  if (opts.boot) {
    ready = boot();
  } else {
    print(T.kittyWelcome);
    ready = Promise.resolve();
  }

  return {
    run,
    async typeAndRun(cmd, speed = 35) {
      skipBoot = true;
      await ready;
      return typeAndRun(cmd, speed);
    },
    ready,
    focus: () => input.focus({ preventScroll: true }),
  };
}
