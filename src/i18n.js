// Idiomas de la web: castellano, valencià e inglés.
// - Textos cortos: claves en TEXTOS; en el HTML, data-i18n="clave" (texto), data-i18n-html (con enlaces),
//   data-i18n-placeholder, data-i18n-aria y data-i18n-title.
// - Textos largos (el CV, Encargos…): un bloque por idioma con data-solo="es|ca|en" (el CSS oculta los demás).
// - Mapas del catálogo: campos traducidos en src/mapas.js (`ca: {…}`, `en: {…}`), leídos con campo().
// El idioma se elige con ?lang=es|ca|en, se recuerda en localStorage y, la primera vez, sale del navegador.
export const IDIOMAS = [
  { id: 'es', etiqueta: 'ES', nombre: 'Castellano', locale: 'es-ES', lang: 'es' },
  { id: 'ca', etiqueta: 'VA', nombre: 'Valencià', locale: 'ca-ES', lang: 'ca-ES-valencia' },
  { id: 'en', etiqueta: 'EN', nombre: 'English', locale: 'en-GB', lang: 'en' },
];

const TEXTOS = {
  es: {
    'titulo': 'Mapejat · València',
    'descripcion': 'La historia de València en un mapa, mapas de datos de la ciudad y todo lo que hay a tu alrededor: transporte, servicios, comercio local y cultura.',
    'telon.sub': 'cargando la ciudad',
    'saltar': 'Saltar',
    'inicio': 'Mapejat, inicio',
    'v.mapas': 'Explora los mapas', 'v.mapas.sub': 'datos de la ciudad, en mapas',
    'v.explora': 'Explora València', 'v.explora.sub': 'transporte, servicios, comercio',
    'v.yo': 'Sobre mí', 'v.yo.sub': 'cv · encargos · contacto',
    'mapas.intro': 'Cada mapa cuenta una historia con datos abiertos.',
    'explora.intro': 'Elige qué quieres ver sobre el mapa.',
    'buscar': 'Buscar', 'buscar.ph': 'Buscar en lo que está encendido',
    'explora.fuente': 'Datos de © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a><span id="fecha-datos"></span>. ¿Falta algo o está mal? Se puede corregir en OpenStreetMap.',
    'fecha.datos': ', descargados el {f}',
    'tab.sobre': 'Sobre mí', 'tab.encargos': 'Encargos', 'tab.tienda': 'Tienda', 'tab.dona': 'Dona',
    'prensa': 'Se ha publicado en',
    'visor.volver': 'Volver al inicio',
    'compartir': 'Compartir esta vista', 'compartir.title': 'Copia un enlace a lo que estás viendo',
    'compartir.ok': 'Enlace copiado: pégalo donde quieras',
    'idioma': 'Idioma',
    'aviso.falta': 'Falta el mapa de edificios. Ejecuta <code>npm run mapas</code> para compilarlo en public/mapas/.',
    'aviso.tarda': 'El mapa está tardando en cargar…',
    'det.todos': 'Todos los mapas', 'det.abrir': 'Abrir el mapa', 'det.video': 'Descargar vídeo vertical',
    'det.como': 'Cómo está hecho', 'det.fuentes': 'Fuentes: {f}',
    'proximamente': 'Próximamente', 'sin.eventos': 'Aún no hay eventos', 'sin.datos.t': 'Aún no hay datos', 'sin.datos': 'sin datos',
    'evento': 'evento', 'eventos': 'eventos', 'lineas.paradas': '{l} líneas · {p} paradas',
    'cerrar': 'Cerrar', 'mas.info': 'Más información', 'como.llegar': 'Cómo llegar', 'ver.osm': 'Ver en OpenStreetMap',
    'fuente': 'Fuente: {f}', 'buscar.nada': 'Nada con ese nombre en lo que está encendido.',
    'contacto.asunto': 'Encargo de un mapa', 'contacto.boton': 'Cuéntame tu idea', 'contacto.o': 'o escribe a',
    'contacto.pronto': 'Contacto próximamente',
    'desarrollo': 'En desarrollo',
  },
  ca: {
    'titulo': 'Mapejat · València',
    'descripcion': 'La història de València en un mapa, mapes de dades de la ciutat i tot el que hi ha al teu voltant: transport, serveis, comerç local i cultura.',
    'telon.sub': 'carregant la ciutat',
    'saltar': 'Botar',
    'inicio': 'Mapejat, inici',
    'v.mapas': 'Explora els mapes', 'v.mapas.sub': 'dades de la ciutat, en mapes',
    'v.explora': 'Explora València', 'v.explora.sub': 'transport, serveis, comerç',
    'v.yo': 'Sobre mi', 'v.yo.sub': 'cv · encàrrecs · contacte',
    'mapas.intro': 'Cada mapa conta una història amb dades obertes.',
    'explora.intro': 'Tria què vols veure sobre el mapa.',
    'buscar': 'Cercar', 'buscar.ph': 'Cerca en el que està encés',
    'explora.fuente': 'Dades de © col·laboradors d\'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a><span id="fecha-datos"></span>. Falta alguna cosa o està malament? Es pot corregir a OpenStreetMap.',
    'fecha.datos': ', descarregades el {f}',
    'tab.sobre': 'Sobre mi', 'tab.encargos': 'Encàrrecs', 'tab.tienda': 'Botiga', 'tab.dona': 'Dona',
    'prensa': 'S\'ha publicat a',
    'visor.volver': 'Tornar a l\'inici',
    'compartir': 'Compartir esta vista', 'compartir.title': 'Copia un enllaç al que estàs veient',
    'compartir.ok': 'Enllaç copiat: apega\'l on vulgues',
    'idioma': 'Idioma',
    'aviso.falta': 'Falta el mapa d\'edificis. Executa <code>npm run mapas</code> per a compilar-lo en public/mapas/.',
    'aviso.tarda': 'El mapa està tardant a carregar…',
    'det.todos': 'Tots els mapes', 'det.abrir': 'Obrir el mapa', 'det.video': 'Descarregar vídeo vertical',
    'det.como': 'Com està fet', 'det.fuentes': 'Fonts: {f}',
    'proximamente': 'Pròximament', 'sin.eventos': 'Encara no hi ha esdeveniments', 'sin.datos.t': 'Encara no hi ha dades', 'sin.datos': 'sense dades',
    'evento': 'esdeveniment', 'eventos': 'esdeveniments', 'lineas.paradas': '{l} línies · {p} parades',
    'cerrar': 'Tancar', 'mas.info': 'Més informació', 'como.llegar': 'Com arribar', 'ver.osm': 'Veure a OpenStreetMap',
    'fuente': 'Font: {f}', 'buscar.nada': 'No hi ha res amb eixe nom en el que està encés.',
    'contacto.asunto': 'Encàrrec d\'un mapa', 'contacto.boton': 'Conta\'m la teua idea', 'contacto.o': 'o escriu a',
    'contacto.pronto': 'Contacte pròximament',
    'desarrollo': 'En desenvolupament',
  },
  en: {
    'titulo': 'Mapejat · Valencia',
    'descripcion': 'The history of Valencia on a map, data maps of the city and everything around you: transport, services, local shops and culture.',
    'telon.sub': 'loading the city',
    'saltar': 'Skip',
    'inicio': 'Mapejat, home',
    'v.mapas': 'Explore the maps', 'v.mapas.sub': 'city data, as maps',
    'v.explora': 'Explore Valencia', 'v.explora.sub': 'transport, services, shops',
    'v.yo': 'About me', 'v.yo.sub': 'cv · commissions · contact',
    'mapas.intro': 'Each map tells a story with open data.',
    'explora.intro': 'Choose what you want to see on the map.',
    'buscar': 'Search', 'buscar.ph': 'Search what is switched on',
    'explora.fuente': 'Data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors<span id="fecha-datos"></span>. Something missing or wrong? It can be fixed in OpenStreetMap.',
    'fecha.datos': ', downloaded on {f}',
    'tab.sobre': 'About me', 'tab.encargos': 'Commissions', 'tab.tienda': 'Shop', 'tab.dona': 'Donate',
    'prensa': 'Featured in',
    'visor.volver': 'Back to home',
    'compartir': 'Share this view', 'compartir.title': 'Copy a link to what you are seeing',
    'compartir.ok': 'Link copied: paste it anywhere',
    'idioma': 'Language',
    'aviso.falta': 'The buildings map is missing. Run <code>npm run mapas</code> to build it into public/mapas/.',
    'aviso.tarda': 'The map is taking a while to load…',
    'det.todos': 'All maps', 'det.abrir': 'Open the map', 'det.video': 'Download vertical video',
    'det.como': 'How it is made', 'det.fuentes': 'Sources: {f}',
    'proximamente': 'Coming soon', 'sin.eventos': 'No events yet', 'sin.datos.t': 'No data yet', 'sin.datos': 'no data',
    'evento': 'event', 'eventos': 'events', 'lineas.paradas': '{l} lines · {p} stops',
    'cerrar': 'Close', 'mas.info': 'More information', 'como.llegar': 'Directions', 'ver.osm': 'View on OpenStreetMap',
    'fuente': 'Source: {f}', 'buscar.nada': 'Nothing with that name in what is switched on.',
    'contacto.asunto': 'Map commission', 'contacto.boton': 'Tell me your idea', 'contacto.o': 'or write to',
    'contacto.pronto': 'Contact coming soon',
    'desarrollo': 'In development',
  },
};

// Explora València: grupos y categorías (src/explora.js guarda el castellano)
const EXPLORA = {
  ca: {
    'g.agenda': 'Agenda', 'g.agenda.texto': 'Concerts, xarrades, tornejos i tot el que passa a la ciutat.',
    'g.transporte': 'Transport públic', 'g.servicios': 'Serveis bàsics', 'g.comercio': 'Comerç local', 'g.juegos': 'Jocs', 'g.cultura': 'Cultura',
    musica: 'Música', charlas: 'Xarrades', exposiciones: 'Exposicions', teatro: 'Teatre i dansa', ferias: 'Mercadets i fires',
    'juegos-eventos': 'Tornejos, partides i rol', metro: 'Metrovalencia', emt: 'Autobús EMT', tren: 'Rodalia', valenbisi: 'Valenbisi',
    farmacias: 'Farmàcies', salud: 'Hospitals i centres de salut', bancos: 'Caixers i bancs', correos: 'Correus',
    mercados: 'Mercats municipals', hornos: 'Forns i pastisseries', fruterias: 'Fruiteries', carnicerias: 'Carnisseries i xarcuteries',
    pescaderias: 'Peixateries', librerias: 'Llibreries', ferreterias: 'Ferreteries',
    'tiendas-juegos': 'Botigues de TCG, rol i wargames', ludotecas: 'Ludoteques i locals de joc',
    museos: 'Museus', escena: 'Teatres, cines i sales', bibliotecas: 'Biblioteques', 'centros-civicos': 'Centres cívics',
  },
  en: {
    'g.agenda': 'What\'s on', 'g.agenda.texto': 'Concerts, talks, tournaments and everything happening in the city.',
    'g.transporte': 'Public transport', 'g.servicios': 'Basic services', 'g.comercio': 'Local shops', 'g.juegos': 'Games', 'g.cultura': 'Culture',
    musica: 'Music', charlas: 'Talks', exposiciones: 'Exhibitions', teatro: 'Theatre and dance', ferias: 'Markets and fairs',
    'juegos-eventos': 'Tournaments, games and RPG', metro: 'Metrovalencia', emt: 'EMT bus', tren: 'Commuter rail', valenbisi: 'Valenbisi',
    farmacias: 'Pharmacies', salud: 'Hospitals and health centres', bancos: 'ATMs and banks', correos: 'Post offices',
    mercados: 'Municipal markets', hornos: 'Bakeries and pastry shops', fruterias: 'Greengrocers', carnicerias: 'Butchers and delis',
    pescaderias: 'Fishmongers', librerias: 'Bookshops', ferreterias: 'Hardware stores',
    'tiendas-juegos': 'TCG, RPG and wargame shops', ludotecas: 'Game libraries and venues',
    museos: 'Museums', escena: 'Theatres, cinemas and venues', bibliotecas: 'Libraries', 'centros-civicos': 'Community centres',
  },
};

function inicial() {
  const valido = (x) => IDIOMAS.some((i) => i.id === x);
  const url = new URLSearchParams(location.search).get('lang');
  if (valido(url)) return url;
  try { const g = localStorage.getItem('mapejat.idioma'); if (valido(g)) return g; } catch { /* sin almacenamiento */ }
  for (const l of navigator.languages || [navigator.language || 'es']) {
    const base = l.toLowerCase().slice(0, 2);
    if (base === 'ca') return 'ca';
    if (base === 'es') return 'es';
    if (base === 'en') return 'en';
  }
  return 'es';
}

export let idioma = inicial();
export const info = () => IDIOMAS.find((i) => i.id === idioma);
export const locale = () => info().locale;
export function t(clave, vars = {}) {
  const txt = TEXTOS[idioma][clave] ?? TEXTOS.es[clave] ?? clave;
  return txt.replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '');
}
// nombre de un grupo o categoría de Explora; `def` es el castellano de src/explora.js
export const tx = (clave, def) => (idioma === 'es' ? def : EXPLORA[idioma]?.[clave] ?? def);
// campo traducido de un mapa del catálogo (src/mapas.js)
export const campo = (m, k) => m[idioma]?.[k] ?? m[k];

export function aplicarEstatico(raiz = document) {
  const html = document.documentElement;
  html.lang = info().lang;
  html.dataset.idioma = idioma;
  document.title = t('titulo');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t('descripcion'));
  raiz.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  raiz.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  raiz.querySelectorAll('[data-i18n-placeholder]').forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  raiz.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  raiz.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
}

const oyentes = [];
export const alCambiar = (f) => oyentes.push(f);
export function cambiarIdioma(id) {
  if (id === idioma || !IDIOMAS.some((i) => i.id === id)) return;
  idioma = id;
  try { localStorage.setItem('mapejat.idioma', id); } catch { /* sin almacenamiento */ }
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.set('lang', id); history.replaceState(null, '', url); }
  aplicarEstatico();
  for (const f of oyentes) f();
}
