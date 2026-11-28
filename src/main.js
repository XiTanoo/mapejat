import { MAPAS } from './mapas.js';
import { GRUPOS, hexRgb } from './explora.js';
import { CONTACTO, PRENSA } from './config.js';
import { t, tx, campo, locale, idioma, IDIOMAS, aplicarEstatico, alCambiar, cambiarIdioma } from './i18n.js';
import './estilo.css';

const $ = (id) => document.getElementById(id);
const BASE = import.meta.env.BASE_URL;
const PARAMS = new URLSearchParams(location.search);
const rutaMapa = (id) => `${BASE}mapas/${id}/index.html`;
// cada publicación cambia la versión: así el navegador no reutiliza la página de un mapa que tenga en caché
const VERSION = typeof __VERSION__ === 'string' ? __VERSION__ : '';
// En desarrollo se puede apuntar al servidor de MapasDatos (VITE_MAPA_EDIFICIOS=http://localhost:5173/)
const URL_EDIFICIOS = import.meta.env.VITE_MAPA_EDIFICIOS || rutaMapa('edificios');

// Vista compartida (botón «Compartir esta vista»): sin película, misma cámara y mismos filtros
const VISTA = (PARAMS.get('vista') || '').split(',').map(Number);
const HAY_VISTA = VISTA.length === 5 && VISTA.every(Number.isFinite);
const FILTROS_INICIALES = (PARAMS.get('f') || '').split(',').filter(Boolean);

const marco = $('mapa');
const enviar = (msg) => marco.contentWindow?.postMessage(msg, '*');
const escapar = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// ================= Portada: la película y la llegada de las verticales =================
let abierta = false;
function abrir() {
  if (abierta) return;
  abierta = true;
  document.body.classList.remove('pelicula');
  document.body.classList.add('abierta');
  $('saltar').hidden = true;
  if (location.hash.length > 1) setTimeout(desdeHash, 900);
  if (HAY_VISTA) {
    const [lon, lat, zoom, bearing, pitch] = VISTA;
    enviar({ tipo: 'camara', center: [lon, lat], zoom, bearing, pitch });
  }
  gruposListos.then(async () => {
    for (const id of FILTROS_INICIALES) {
      const b = document.querySelector(`[data-cat="${CSS.escape(id)}"]:not([aria-disabled])`);
      if (b && !activas.has(id)) await alternar(id, b);
    }
    if (activas.size) mandarCapas();
  });
}

addEventListener('message', (e) => {
  if (e.source !== marco.contentWindow || e.data?.fuente !== 'mapa-edificios') return;
  const m = e.data;
  if (m.tipo === 'listo') {
    clearTimeout(sinMapa);
    // sin animación si lo pide el sistema o la URL
    if (HAY_VISTA || PARAMS.has('sinintro') || matchMedia('(prefers-reduced-motion: reduce)').matches) enviar({ tipo: 'saltar' });
  } else if (m.tipo === 'empieza') {
    document.body.classList.add('pelicula');
    setTimeout(() => { if (!abierta) $('saltar').hidden = false; }, 4000);
  } else if (m.tipo === 'fin-intro') abrir();
  else if (m.tipo === 'clic') mostrarFicha(m.capa, m.indice);
  else if (m.tipo === 'camara') esperandoCamara.get(m.id)?.(m);
});
$('saltar').addEventListener('click', () => enviar({ tipo: 'saltar' }));

let sinMapa = null;
async function cargarMapa() {
  // Si el mapa aún no está compilado, Vite devolvería esta misma página: se comprueba antes
  if (!import.meta.env.VITE_MAPA_EDIFICIOS) {
    const html = await fetch(URL_EDIFICIOS).then((r) => (r.ok ? r.text() : '')).catch(() => '');
    if (!html.includes('edificio a edificio')) {
      return aviso(t('aviso.falta'));
    }
  }
  marco.src = `${URL_EDIFICIOS}?portada&v=${VERSION}`;
  sinMapa = setTimeout(() => aviso(t('aviso.tarda')), 30000);
}
function aviso(html) {
  $('aviso').innerHTML = html;
  $('aviso').hidden = false;
  $('telon').classList.add('error');
}

// ================= Las verticales =================
const PANELES = ['mapas', 'explora', 'nosotros'];
let panelAbierto = '';
function abrirPanel(id, { hash = true } = {}) {
  if (id === panelAbierto) id = '';
  panelAbierto = id;
  for (const p of PANELES) {
    $(`panel-${p}`).hidden = p !== id;
    document.querySelector(`.vertical[data-panel="${p}"]`).setAttribute('aria-expanded', String(p === id));
  }
  document.body.dataset.panel = id;
  if (id !== 'explora') cerrarFicha();
  if (id !== 'mapas' && !$('detalle-mapa').hidden) cerrarDetalle();
  if (hash) history.replaceState(null, '', id ? `#${id}` : location.pathname + location.search);
}
document.querySelectorAll('.vertical').forEach((b) => b.addEventListener('click', (e) => {
  e.preventDefault();
  abrirPanel(b.dataset.panel);
}));
addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !abierta) return;
  if (!$('visor').hidden) cerrarVisor();
  else if (!$('ficha').hidden) cerrarFicha();
  else abrirPanel('');
});
// #mapas, #explora, #nosotros (o #sobre-mi, #cv), #encargos, #tienda, #dona, #mapa=agua (a pantalla completa),
// #como=agua (su «Cómo está hecho»)
function desdeHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('mapa=')) return abrirVisor(h.slice(5));
  if (h.startsWith('como=')) { abrirPanel('mapas', { hash: false }); return abrirDetalle(h.slice(5)); }
  if (PANELES.includes(h)) return abrirPanel(h, { hash: false });
  const tab = { sobre: 'sobre', 'sobre-mi': 'sobre', cv: 'sobre', encargos: 'encargos', tienda: 'tienda', dona: 'dona' }[h];
  if (tab) { abrirPanel('nosotros', { hash: false }); pestana(tab); }
}

// ----- Nosotros: pestañas -----
function pestana(id) {
  document.querySelectorAll('.pestanas [role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
  document.querySelectorAll('.pestana').forEach((p) => { p.hidden = p.dataset.tab !== id; });
}
document.querySelectorAll('.pestanas [role=tab]').forEach((b) => b.addEventListener('click', () => {
  pestana(b.dataset.tab);
  history.replaceState(null, '', `#${b.dataset.tab === 'sobre' ? 'sobre-mi' : b.dataset.tab}`);
}));

// ================= Explora los mapas =================
// Captura del propio mapa (npm run miniaturas); si aún no existe, la paleta del mapa como reserva
const miniatura = (m) => m.imagen
  ? `<img src="${BASE}${m.imagen}" alt="" loading="lazy" decoding="async">`
  : (m.tonos || []).map((t, i) => `<i style="background:${t};height:${30 + ((i * 37) % 55)}%"></i>`).join('');
function pintarMapas() {
  $('lista-mapas').innerHTML = MAPAS.map((m) => `
    <button class="tarjeta" type="button" data-mapa="${m.id}">
      <span class="miniatura" aria-hidden="true">${miniatura(m)}</span>
      <span class="t-lugar">${escapar(campo(m, 'lugar'))}${m.estado === 'desarrollo' ? ` <span class="etiqueta">${t('desarrollo')}</span>` : ''}</span>
      <span class="t-titulo">${escapar(campo(m, 'titulo'))}</span>
      <span class="t-texto">${escapar(campo(m, 'texto'))}</span>
      <span class="t-fuentes">${escapar(m.fuentes)}</span>
    </button>`).join('');
}
$('lista-mapas').addEventListener('click', (e) => {
  const b = e.target.closest('[data-mapa]');
  if (b) abrirDetalle(b.dataset.mapa);
});
let detalleAbierto = null;
function abrirDetalle(id) {
  const m = MAPAS.find((x) => x.id === id);
  if (!m) return;
  detalleAbierto = id;
  const v = m.video;
  const det = $('detalle-mapa');
  det.innerHTML = `
    <button class="volver-lista" type="button"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('det.todos')}</button>
    <div class="detalle-rejilla">
      <div class="detalle-media">
        ${v ? `<video controls muted playsinline preload="metadata" poster="${BASE}${v.poster}">
            <source src="${BASE}${v.web}" type="video/webm"><source src="${BASE}${v.mp4}" type="video/mp4"></video>`
    : `<span class="miniatura grande" aria-hidden="true">${miniatura(m)}</span>`}
        <div class="detalle-acciones">
          <button class="boton" type="button" data-abrir="${m.id}">${t('det.abrir')}</button>
          ${v?.redes ? `<a class="boton secundario" href="${BASE}${v.redes}" download>${t('det.video')}</a>` : ''}
        </div>
      </div>
      <div class="detalle-texto">
        <span class="t-lugar">${escapar(campo(m, 'lugar'))}${m.estado === 'desarrollo' ? ` <span class="etiqueta">${t('desarrollo')}</span>` : ''}</span>
        <h3>${escapar(campo(m, 'titulo'))}</h3>
        <p>${escapar(campo(m, 'texto'))}</p>
        <h4>${t('det.como')}</h4>
        ${(campo(m, 'como') || []).map(([t, x]) => `<p><b>${escapar(t)}.</b> ${escapar(x)}</p>`).join('')}
        <p class="t-fuentes">${escapar(t('det.fuentes', { f: m.fuentes }))}</p>
      </div>
    </div>`;
  det.hidden = false;
  $('lista-mapas').hidden = true;
  det.querySelector('.volver-lista').addEventListener('click', cerrarDetalle);
  det.querySelector('[data-abrir]').addEventListener('click', () => abrirVisor(m.id));
  history.replaceState(null, '', `#como=${id}`);
}
function cerrarDetalle() {
  detalleAbierto = null;
  $('detalle-mapa').hidden = true;
  $('detalle-mapa').innerHTML = '';
  $('lista-mapas').hidden = false;
  history.replaceState(null, '', '#mapas');
}
let visorAbierto = null;
function abrirVisor(id) {
  const m = MAPAS.find((x) => x.id === id);
  if (!m) return;
  $('visor-mapa').src = `${rutaMapa(id)}?v=${VERSION}`;
  $('visor-mapa').title = campo(m, 'titulo');
  $('visor-titulo').textContent = campo(m, 'titulo');
  visorAbierto = id;
  $('visor').hidden = false;
  document.body.classList.add('con-visor');
  history.replaceState(null, '', `#mapa=${id}`);
  $('visor-volver').focus();
}
function cerrarVisor() {
  visorAbierto = null;
  $('visor').hidden = true;
  $('visor-mapa').src = 'about:blank';      // libera la memoria de la GPU del otro mapa
  document.body.classList.remove('con-visor');
  history.replaceState(null, '', panelAbierto ? `#${panelAbierto}` : location.pathname + location.search);
}
$('visor-volver').addEventListener('click', cerrarVisor);

// ================= Explora València =================
const CATEGORIAS = new Map(GRUPOS.flatMap((g) => g.categorias.map((c) => [c.id, { ...c, grupo: g }])));
const CAPA_A_CATEGORIA = new Map();
for (const c of CATEGORIAS.values()) for (const k of c.capas || []) CAPA_A_CATEGORIA.set(k.id, c);
const cache = new Map();          // id de capa → elementos
const activas = new Set();        // categorías encendidas
let indice = null;
let resolverGrupos;
const gruposListos = new Promise((r) => { resolverGrupos = r; });

function pintarFecha() {
  if (!indice?.fecha || !$('fecha-datos')) return;
  const f = new Date(indice.fecha).toLocaleDateString(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
  $('fecha-datos').textContent = t('fecha.datos', { f });
}
async function cargarIndice() {
  const [ind] = await Promise.all([
    fetch(`${BASE}datos/explora/indice.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
    cargarAgenda(),
  ]);
  indice = ind || { categorias: {} };
  pintarFecha();
  Object.assign(indice.categorias, cuentasAgenda);
  pintarGrupos();
  resolverGrupos();
}

// ----- Agenda: public/datos/agenda.json -----
// { eventos: [{ titulo, tipo (id de categoría de la agenda), inicio, fin?, lugar, c: [lon, lat], enlace?, fuente? }] }
// Solo se muestran los que no han terminado. Cada tipo se convierte en una capa `agenda-<tipo>`.
const cuentasAgenda = {};
const fmtFecha = new Intl.DateTimeFormat(locale(), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
async function cargarAgenda() {
  const j = await fetch(`${BASE}datos/agenda.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  const ahora = Date.now();
  const porTipo = {};
  for (const ev of j?.eventos || []) {
    const fin = new Date(ev.fin || ev.inicio).getTime();
    if (!(fin >= ahora) || !Array.isArray(ev.c)) continue;
    (porTipo[ev.tipo] ||= []).push(ev);
  }
  for (const g of GRUPOS.filter((x) => x.agenda)) {
    for (const c of g.categorias) {
      const evs = (porTipo[c.id] || []).sort((a, b) => a.inicio.localeCompare(b.inicio));
      cuentasAgenda[`agenda-${c.id}`] = evs.length;
      cache.set(`agenda-${c.id}`, Promise.resolve(evs.map((ev) => ({
        c: ev.c, nombre: ev.titulo, enlace: ev.enlace,
        detalle: [fmtFecha.format(new Date(ev.inicio)), ev.lugar, ev.fuente && t('fuente', { f: ev.fuente })].filter(Boolean).join(' · '),
      }))));
    }
  }
}
const fmt = { format: (n) => new Intl.NumberFormat(locale()).format(n) };
const sinDatos = (c) => c.capas.every((k) => !indice?.categorias[k.id]);
function cuenta(c, agenda) {
  if (!indice) return '';
  const n = c.capas.map((k) => indice.categorias[k.id]).filter((x) => x != null);
  if (agenda) return n[0] ? `${fmt.format(n[0])} ${t(n[0] === 1 ? 'evento' : 'eventos')}` : '';
  if (!n.length) return t('sin.datos');
  const lineas = c.capas.find((k) => k.tipo === 'lineas');
  const puntos = c.capas.find((k) => k.tipo === 'puntos');
  if (lineas && puntos) return t('lineas.paradas', { l: fmt.format(indice.categorias[lineas.id] ?? 0), p: fmt.format(indice.categorias[puntos.id] ?? 0) });
  return fmt.format(n[0]);
}
function pintarGrupos() {
  $('grupos').innerHTML = GRUPOS.map((g) => {
    // la agenda sin ningún evento por venir sale entera como «Próximamente»
    const vacia = g.agenda && g.categorias.every(sinDatos);
    return `
    <section class="grupo">
      <h3>${tx(`g.${g.id}`, g.titulo)}${vacia ? ` <span class="etiqueta">${t('proximamente')}</span>` : ''}</h3>
      ${g.texto ? `<p class="grupo-texto">${tx(`g.${g.id}.texto`, g.texto)}</p>` : ''}
      <div class="chips">
        ${g.categorias.map((c) => (sinDatos(c)
    ? `<span class="chip" aria-disabled="true" title="${t(g.agenda ? 'sin.eventos' : 'sin.datos.t')}">${tx(c.id, c.nombre)}${!g.agenda ? `<small>${t('sin.datos')}</small>` : ''}</span>`
    : `<button class="chip" type="button" data-cat="${c.id}" aria-pressed="${activas.has(c.id)}">
            <i class="punto" style="--c:${c.color}"></i><span>${tx(c.id, c.nombre)}</span><small>${cuenta(c, g.agenda)}</small>
          </button>`)).join('')}
      </div>
    </section>`;
  }).join('');
}
$('grupos').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (b) alternar(b.dataset.cat, b);
});

async function cargarCapa(id) {
  if (!cache.has(id)) {
    cache.set(id, fetch(`${BASE}datos/explora/${id}.json`).then((r) => (r.ok ? r.json() : { elementos: [] }))
      .then((j) => j.elementos).catch(() => []));
  }
  return cache.get(id);
}
async function alternar(id, boton) {
  const c = CATEGORIAS.get(id);
  if (activas.has(id)) activas.delete(id);
  else {
    activas.add(id);
    boton.classList.add('cargando');
    await Promise.all(c.capas.map((k) => cargarCapa(k.id)));
    boton.classList.remove('cargando');
  }
  boton.setAttribute('aria-pressed', String(activas.has(id)));
  $('buscar').disabled = activas.size === 0;
  if (!activas.size) { $('buscar').value = ''; buscar(); }
  else if ($('buscar').value) buscar();
  mandarCapas();
}
// Al mapa se mandan primero todas las líneas y luego los puntos (los puntos quedan encima)
async function mandarCapas() {
  const capas = [];
  for (const id of activas) {
    const c = CATEGORIAS.get(id);
    for (const k of c.capas) {
      capas.push({ id: k.id, tipo: k.tipo, color: hexRgb(c.color), ancho: k.ancho, radio: k.radio, edificios: !!k.edificios, elementos: await cargarCapa(k.id) });
    }
  }
  capas.sort((a, b) => (a.tipo === b.tipo ? 0 : a.tipo === 'lineas' ? -1 : 1));
  enviar({ tipo: 'capas', capas });
}

// ----- Ficha del elemento pulsado -----
async function mostrarFicha(capaId, i) {
  const c = CAPA_A_CATEGORIA.get(capaId);
  const el = (await cargarCapa(capaId))[i];
  if (!c || !el) return;
  const punto = typeof el.c[0] === 'number' ? el.c : el.c[Math.floor(el.c.length / 2)];
  const [lon, lat] = punto;
  const color = el.color ? `rgb(${el.color})` : c.color;
  const partes = (el.detalle || '').split(' · ').filter(Boolean);
  $('ficha').innerHTML = `
    <button class="cerrar" type="button" aria-label="${t('cerrar')}">&times;</button>
    <small><i class="punto" style="--c:${color}"></i>${escapar(tx(c.id, c.nombre))}</small>
    <h2>${escapar(el.nombre)}</h2>
    ${partes.map((p) => `<p>${escapar(p)}</p>`).join('')}
    <div class="ficha-enlaces">
      ${/^https?:\/\//.test(el.enlace || '') ? `<a href="${escapar(el.enlace)}" target="_blank" rel="noopener">${t('mas.info')}</a>` : ''}
      <a href="https://www.openstreetmap.org/directions?to=${lat}%2C${lon}" target="_blank" rel="noopener">${t('como.llegar')}</a>
      ${el.osm ? `<a href="https://www.openstreetmap.org/${el.osm}" target="_blank" rel="noopener">${t('ver.osm')}</a>` : ''}
    </div>`;
  $('ficha').hidden = false;
  enviar({ tipo: 'marca', c: punto, edificios: c.capas.some((k) => k.edificios) });
  $('ficha').querySelector('.cerrar').addEventListener('click', cerrarFicha);
}
function cerrarFicha() {
  if (!$('ficha').hidden) enviar({ tipo: 'marca', c: null });
  $('ficha').hidden = true;
}

// ----- Buscador sobre lo que está encendido -----
const normal = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
async function buscar() {
  const q = normal($('buscar').value.trim());
  const ol = $('resultados');
  if (q.length < 2) { ol.hidden = true; ol.innerHTML = ''; return; }
  const encontrados = [];
  const vistos = new Set();
  for (const id of activas) {
    for (const k of CATEGORIAS.get(id).capas) {
      const els = await cargarCapa(k.id);
      els.forEach((el, i) => {
        const clave = `${k.id}|${el.nombre}`;
        if (vistos.has(clave) || !normal(`${el.nombre} ${el.detalle || ''}`).includes(q)) return;
        vistos.add(clave);
        encontrados.push({ capa: k.id, i, el, c: CATEGORIAS.get(id) });
      });
    }
  }
  ol.innerHTML = encontrados.slice(0, 40).map((r, n) => `
    <li><button type="button" data-n="${n}"><i class="punto" style="--c:${r.el.color ? `rgb(${r.el.color})` : r.c.color}"></i>
      <span><b>${escapar(r.el.nombre)}</b><small>${escapar(r.el.detalle?.split(' · ').slice(0, 2).join(' · ') || tx(r.c.id, r.c.nombre))}</small></span></button></li>`).join('')
    || `<li class="vacio">${t('buscar.nada')}</li>`;
  ol.hidden = false;
  ol.onclick = (e) => {
    const b = e.target.closest('[data-n]');
    if (!b) return;
    const r = encontrados[Number(b.dataset.n)];
    const p = typeof r.el.c[0] === 'number' ? r.el.c : r.el.c[Math.floor(r.el.c.length / 2)];
    enviar({ tipo: 'volar', center: p, zoom: typeof r.el.c[0] === 'number' ? 16.4 : 14.2 });
    mostrarFicha(r.capa, r.i);
  };
}
let tBuscar = null;
$('buscar').addEventListener('input', () => { clearTimeout(tBuscar); tBuscar = setTimeout(buscar, 120); });

// ================= Compartir esta vista =================
const esperandoCamara = new Map();
let nCamara = 0;
function pedirCamara() {
  const id = ++nCamara;
  return new Promise((r) => {
    esperandoCamara.set(id, (m) => { esperandoCamara.delete(id); r(m); });
    enviar({ tipo: 'pedir-camara', id });
    setTimeout(() => { if (esperandoCamara.delete(id)) r(null); }, 1500);
  });
}
async function compartir() {
  const cam = await pedirCamara();
  const url = new URL(location.href);
  url.search = '';
  if (cam) {
    const r = (x, d) => Number(x.toFixed(d));
    url.searchParams.set('vista', [r(cam.center[0], 5), r(cam.center[1], 5), r(cam.zoom, 2), r(cam.bearing, 1), r(cam.pitch, 1)].join(','));
  }
  if (activas.size) url.searchParams.set('f', [...activas].join(','));
  url.hash = panelAbierto === 'explora' ? 'explora' : '';
  const texto = url.toString().replace(/%2C/g, ',');
  let ok = false;
  try { await navigator.clipboard.writeText(texto); ok = true; } catch { /* sin permiso: se enseña el enlace */ }
  if (!ok && navigator.share) {
    try { await navigator.share({ title: t('titulo'), url: texto }); return; } catch { /* cancelado */ }
  }
  tostada(ok ? t('compartir.ok') : texto);
}
let tTostada = null;
function tostada(t) {
  const el = $('tostada');
  el.textContent = t;
  el.hidden = false;
  clearTimeout(tTostada);
  tTostada = setTimeout(() => { el.hidden = true; }, 3500);
}
$('compartir').addEventListener('click', compartir);

// ================= Encargos y prensa (src/config.js) =================
function pintarContacto() {
  const asunto = encodeURIComponent(t('contacto.asunto'));
  const destino = CONTACTO.formulario || (CONTACTO.email && `mailto:${CONTACTO.email}?subject=${asunto}`);
  $('cta-contacto').innerHTML = destino
    ? `<a class="boton" href="${escapar(destino)}"${CONTACTO.formulario ? ' target="_blank" rel="noopener"' : ''}>${t('contacto.boton')}</a>`
      + (CONTACTO.email ? ` <span class="nota">${t('contacto.o')} <a href="mailto:${escapar(CONTACTO.email)}">${escapar(CONTACTO.email)}</a></span>` : '')
    : `<button class="boton" type="button" disabled>${t('contacto.pronto')}</button>`;
  if (PRENSA.length) {
    $('prensa').hidden = false;
    $('prensa').querySelector('ul').innerHTML = PRENSA.map((p) => `<li><a href="${escapar(p.enlace)}" target="_blank" rel="noopener">${escapar(p.medio)}</a>: ${escapar(p.titulo)}${p.fecha ? ` <small>(${escapar(p.fecha)})</small>` : ''}</li>`).join('');
  }
}

// ================= Idioma =================
function pintarIdiomas() {
  $('idiomas').innerHTML = IDIOMAS.map((i) => `<button type="button" lang="${i.lang}" title="${i.nombre}" aria-pressed="${i.id === idioma}" data-idioma="${i.id}">${i.etiqueta}</button>`).join('');
}
$('idiomas').addEventListener('click', (e) => {
  const b = e.target.closest('[data-idioma]');
  if (b) cambiarIdioma(b.dataset.idioma);
});
alCambiar(() => {
  pintarIdiomas();
  pintarMapas();
  if (detalleAbierto) abrirDetalle(detalleAbierto);
  if (visorAbierto) { const m = MAPAS.find((x) => x.id === visorAbierto); $('visor-titulo').textContent = campo(m, 'titulo'); }
  if (indice) { pintarGrupos(); pintarFecha(); }
  cerrarFicha();
  if ($('buscar').value) buscar();
  pintarContacto();
});

// ================= Arranque =================
aplicarEstatico();
pintarIdiomas();
pintarContacto();
pintarMapas();
cargarIndice();
cargarMapa();
