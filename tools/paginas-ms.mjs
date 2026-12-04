// Parte la portada de Marketing System en páginas: deja en docs/index.html la
// portada con la pantalla en primer plano (el resto aparece al hacer scroll) y
// crea /que-hace/, /para-quien/, /la-app/, /como-funciona/ y /preguntas/ con las
// secciones que antes estaban en la portada.
//
//   node beagentry/tools/paginas-ms.mjs <portada-original.html>
//
// Se usa UNA vez sobre la portada antigua (todas las secciones juntas). Despues,
// cada pagina se edita en su propio index.html.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const src = readFileSync(process.argv[2] || join(DOCS, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const toma = (re, que) => { const m = src.match(re); if (!m) throw new Error('no encuentro ' + que); return m[0]; };

const style = toma(/<link rel="stylesheet" href="\/fuentes\/fuentes\.css">\n<style>[\s\S]*?<\/style>/, 'estilos');
const seccion = (id) => toma(new RegExp(`<section id="${id}">[\\s\\S]*?</div></section>`), id);
const cierre = toma(/<section class="cierre">[\s\S]*?<\/div><\/section>/, 'cierre');
const footer = toma(/<footer>[\s\S]*?<\/footer>/, 'pie');
const hero = toma(/<header class="hero">[\s\S]*?<\/header>/, 'portada');
const frase = toma(/<div class="frase">[\s\S]*?<\/div><\/div>/, 'frase');
const discord = toma(/<a class="dc" href="https:\/\/discord\.gg[\s\S]*?<\/a>/, 'discord');
const appUrl = toma(/<!-- Adónde llevan[\s\S]*?<script>window\.APP_URL = "[^"]*";<\/script>/, 'APP_URL');
const headPortada = toma(/<!doctype html>[\s\S]*?<\/script>\n(?=<link rel="stylesheet" href="\/fuentes)/, 'cabecera');
const js = toma(/<script>\n\(\(\) => \{[\s\S]*?\}\)\(\);\n<\/script>/, 'script');
const jsComun = js.slice(js.indexOf('  const APP'), js.indexOf('  // Ventana de la portada'));
const jsVentana = js.slice(js.indexOf('  // Ventana de la portada'), js.indexOf('  // Recorrido por la app'));
const jsRecorrido = js.slice(js.indexOf('  // Recorrido por la app'), js.lastIndexOf('})();'));

const PAGINAS = [
  { slug: 'que-hace', menu: 'Qué hace', titulo: 'Qué hace', desc: 'Todo lo que hace Beagentry Marketing System por tu negocio: Cerebro de marca, vídeos con IA, publicación programada, búsqueda de clientes y vigilancia de la competencia.', secciones: ['que-hace', 'equipo', 'control'] },
  { slug: 'para-quien', menu: 'Para quién', titulo: 'Para quién es', desc: 'Restaurantes, peluquerías, gimnasios, clínicas, tiendas, inmobiliarias y más: los negocios a los que mejor les encaja Beagentry Marketing System.', secciones: ['para-quien'] },
  { slug: 'la-app', menu: 'La app', titulo: 'La app por dentro', desc: 'Capturas reales de Beagentry Marketing System: inicio, Cerebro de marca, vídeos, publicación, piloto automático, competencia y clientes.', secciones: ['recorrido'] },
  { slug: 'como-funciona', menu: 'Cómo funciona', titulo: 'Cómo funciona', desc: 'Tres pasos: le cuentas tu negocio, el equipo de agentes prepara la semana y tú apruebas antes de que se publique nada.', secciones: ['como'] },
  { slug: 'preguntas', menu: 'Preguntas', titulo: 'Preguntas frecuentes', desc: 'Cuándo sale, dónde se guardan tus datos, en qué redes publica, qué IA usa y si habrá versión para Mac.', secciones: ['preguntas'] },
];

const nav = (actual) => `<nav class="prin" aria-label="Principal"><div class="wrap">
  <a class="marca" href="/" aria-label="Beagentry Marketing System, inicio">
    <svg class="logo" viewBox="0 0 1690 307" aria-hidden="true"><use href="/marca/sprite.svg#logo"/></svg>
    <small>Marketing System</small>
  </a>
  <div class="links">
${PAGINAS.map((p) => `    <a href="/${p.slug}/"${p.slug === actual ? ' aria-current="page"' : ''}>${p.menu}</a>`).join('\n')}
    ${discord}
    <a class="btn lleno peq app" href="/proximamente/">Descargar</a>
  </div>
</div>
<div class="links-movil" aria-label="Secciones">
${PAGINAS.map((p) => `  <a href="/${p.slug}/"${p.slug === actual ? ' aria-current="page"' : ''}>${p.menu}</a>`).join('\n')}
</div></nav>`;

const CSS_EXTRA = `
/* Menú: cada sección es su propia página */
.links a[aria-current="page"]{color:var(--tinta);font-weight:600}
.links-movil{display:none}
@media(max-width:860px){
  .links-movil{display:flex;gap:22px;overflow-x:auto;padding:0 5vw 12px;font-size:.9rem;scrollbar-width:none}
  .links-movil::-webkit-scrollbar{display:none}
  .links-movil a{text-decoration:none;color:var(--tinta-2);white-space:nowrap}
  .links-movil a[aria-current="page"]{color:var(--tinta);font-weight:600}
}
/* Páginas interiores */
.interior > section:first-child{border-top:0;padding-top:90px}
.cab h1{font-size:clamp(2.4rem,5.4vw,4.2rem);font-weight:650;letter-spacing:-.05em;line-height:1.02}
.sigue{padding:60px 0;border-top:1px solid var(--linea)}
.sigue a{display:flex;justify-content:space-between;align-items:center;gap:20px;text-decoration:none;font-size:clamp(1.4rem,3vw,2.2rem);font-weight:650;letter-spacing:-.04em}
.sigue a span{font-size:.75rem;letter-spacing:.22em;font-weight:600;text-transform:uppercase;color:var(--gris);display:block;margin-bottom:6px}
.sigue a b{font-weight:400;transition:transform .3s var(--salto)}
.sigue a:hover b{transform:translateX(8px)}
/* Descubre (portada) */
.descubre{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:var(--linea);border:1px solid var(--linea);border-radius:var(--r);overflow:hidden}
.descubre a{background:var(--papel);padding:28px 24px 30px;text-decoration:none;transition:background .3s}
.descubre a:hover{background:var(--papel-2)}
.descubre a b{display:flex;justify-content:space-between;font-weight:650;font-size:1.05rem;letter-spacing:-.02em}
.descubre a b i{font-style:normal;font-weight:400;transition:transform .3s var(--salto)}
.descubre a:hover b i{transform:translateX(5px)}
.descubre a span{display:block;color:var(--tinta-2);font-size:.92rem;margin-top:8px}
@media(max-width:960px){.descubre{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.descubre{grid-template-columns:1fr}}
`;

const CSS_INTRO = `
/* Portada con scroll: al entrar solo se ve la pantalla torcida en primer plano;
   al bajar se coloca a la derecha y va apareciendo todo. Luego se queda quieta
   y sigue la página. Solo en pantallas grandes y sin "reducir movimiento". */
.js-intro .intro{height:270vh}
.js-intro .intro .hero{position:sticky;top:70px;height:calc(100vh - 70px);display:flex;align-items:center;padding:0}
.js-intro .intro .hero > .wrap{width:min(1180px,90vw)}
.js-intro .hero .escena{will-change:transform;z-index:2}
.js-intro .hero:not(.listo) .noti{opacity:0!important;transform:translateY(16px) scale(.9)!important}
.desliza{display:none}
.js-intro .desliza{display:flex;flex-direction:column;align-items:center;gap:10px;position:absolute;left:50%;bottom:28px;transform:translateX(-50%);font-size:.7rem;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:var(--gris);pointer-events:none;z-index:3}
.desliza i{width:1px;height:38px;background:linear-gradient(var(--gris),transparent);animation:baja 1.8s ease-in-out infinite}
@keyframes baja{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}
`;

const JS_INTRO = `
  // Portada con scroll: la pantalla empieza grande y centrada; al bajar va a su
  // sitio y aparecen el título, el texto, los botones y los avisos.
  const raiz = document.documentElement, intro = document.getElementById("intro"), heroEl = intro.querySelector(".hero");
  const piezas = [...heroEl.querySelectorAll(".wrap > div:first-child > *")];
  const desliza = document.getElementById("desliza");
  const cl = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
  const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  let base = null, activo = false;
  const puede = () => !quieto && innerWidth > 960 && innerHeight >= 620;
  const medir = () => {
    escena.style.transform = "";
    const h = heroEl.getBoundingClientRect(), r = escena.getBoundingClientRect();
    base = { dx: h.left + h.width / 2 - (r.left + r.width * 0.62), dy: h.top + h.height / 2 - (r.top + r.height * 0.5), s: Math.min(1.75, Math.max(1.1, (innerWidth * 0.6) / r.width)) };
  };
  const pinta = () => {
    if (!activo) return;
    const total = intro.offsetHeight - heroEl.offsetHeight;
    const p = cl((scrollY - intro.offsetTop) / Math.max(1, total));
    const e = eio(cl(p / 0.5));
    escena.style.transform = \`translate(\${(base.dx * (1 - e)).toFixed(1)}px,\${(base.dy * (1 - e)).toFixed(1)}px) scale(\${(base.s + (1 - base.s) * e).toFixed(4)})\`;
    piezas.forEach((el, i) => {
      const q = cl((p - 0.3 - i * 0.075) / 0.16);
      el.style.opacity = q.toFixed(3);
      el.style.transform = \`translateY(\${(28 * (1 - q)).toFixed(1)}px)\`;
    });
    heroEl.classList.toggle("listo", p > 0.62);
    desliza.style.opacity = (1 - cl(p / 0.08)).toFixed(3);
  };
  const preparar = () => {
    const ok = puede();
    if (ok !== activo) {
      activo = ok;
      raiz.classList.toggle("js-intro", ok);
      piezas.forEach((el) => { el.classList.toggle("ap", !ok); el.classList.add("in"); if (!ok) { el.style.opacity = ""; el.style.transform = ""; } });
      if (!ok) { escena.style.transform = ""; heroEl.classList.add("listo"); }
    }
    if (activo) { medir(); pinta(); }
  };
  preparar();
  addEventListener("scroll", pinta, { passive: true });
  addEventListener("resize", preparar);
`;

const scriptPagina = (partes) => `<script>
(() => {
${jsComun}${partes.join('')}})();
</script>`;

const head = (p) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.titulo} · Beagentry Marketing System</title>
<meta name="description" content="${p.desc}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/marca/favicon-48.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="canonical" href="https://beagentry.com/${p.slug}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Beagentry">
<meta property="og:title" content="${p.titulo} · Beagentry Marketing System">
<meta property="og:locale" content="es_ES">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="https://beagentry.com/${p.slug}/">
<meta property="og:image" content="https://beagentry.com/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0A0A0A" media="(prefers-color-scheme: dark)">
<!-- Sin precios ni Offer A PROPOSITO: ver beagentry/README.md, punto Legal. -->
`;

const conCss = (extra) => style.replace('</style>', CSS_EXTRA + extra + '</style>');

// --- páginas interiores
PAGINAS.forEach((p, i) => {
  const sig = PAGINAS[(i + 1) % PAGINAS.length];
  let cuerpo = p.secciones.map(seccion).join('\n\n');
  cuerpo = cuerpo.replace(/<h2>([\s\S]*?)<\/h2>/, '<h1>$1</h1>'); // el título de la primera sección es el de la página
  const html = `${head(p)}${conCss('')}
</head>
<body>

${appUrl}

${nav(p.slug)}

<main class="interior">
${cuerpo}

<div class="sigue"><div class="wrap"><a href="/${sig.slug}/"><div><span>Siguiente</span>${sig.titulo}</div><b>→</b></a></div></div>
</main>

${cierre}

${footer}

${scriptPagina(p.slug === 'la-app' ? [jsRecorrido] : [])}
</body>
</html>
`;
  mkdirSync(join(DOCS, p.slug), { recursive: true });
  writeFileSync(join(DOCS, p.slug, 'index.html'), html);
  console.log('página', '/' + p.slug + '/');
});

// --- portada
const DESC = {
  'que-hace': 'Vídeos, publicaciones, clientes y competencia en un solo sitio.',
  'para-quien': 'Los negocios a los que mejor les encaja.',
  'la-app': 'Capturas reales de cada sección de la app.',
  'como-funciona': 'Tres pasos y el marketing va solo.',
  'preguntas': 'Cuándo sale, tus datos, redes y Mac.',
};
const descubre = `<section id="descubre"><div class="wrap">
  <div class="cab">
    <div class="ap"><span class="mono">Descubre más</span><h2>Todo, con calma y por partes.</h2></div>
    <p class="sub ap d1">Cada parte de Beagentry Marketing System tiene su propia página.</p>
  </div>
  <div class="descubre ap">
${PAGINAS.map((p) => `    <a href="/${p.slug}/"><b>${p.titulo}<i>→</i></b><span>${DESC[p.slug]}</span></a>`).join('\n')}
  </div>
</div></section>`;
const heroNuevo = hero.replace('<header class="hero">', '<header class="hero">\n  <div class="desliza" id="desliza" aria-hidden="true">Desliza<i></i></div>');
const portada = `${headPortada}${conCss(CSS_INTRO)}
</head>
<body>

${appUrl}

${nav(null)}

<div class="intro" id="intro">
${heroNuevo}
</div>

${frase}

${descubre}

${cierre}

${footer}

${scriptPagina([jsVentana, JS_INTRO])}
</body>
</html>
`;
writeFileSync(join(DOCS, 'index.html'), portada);
console.log('portada /');
