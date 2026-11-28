// Explora València: qué se puede mostrar sobre el mapa. Cada categoría enciende una o varias capas
// (archivos public/datos/explora/<capa>.json que genera datos/procesar_explora.py).
// Colores: paleta categórica validada para fondo oscuro (skill dataviz); el metro usa los colores
// oficiales de cada línea que trae OpenStreetMap.
const C = {
  azul: '#3987e5', naranja: '#d95926', aqua: '#199e70', amarillo: '#c98500',
  magenta: '#d55181', verde: '#0ca30c', violeta: '#9085e9', rojo: '#e66767', tinta: '#f0efec',
};

export const GRUPOS = [
  {
    // La agenda sale de public/datos/agenda.json (ver README): cada categoría se enciende cuando tiene
    // eventos por venir; si no, aparece como «Próximamente».
    id: 'agenda',
    titulo: 'Agenda',
    texto: 'Conciertos, charlas, torneos y todo lo que pasa en la ciudad.',
    agenda: true,
    categorias: [
      { id: 'musica', nombre: 'Música', color: C.magenta },
      { id: 'charlas', nombre: 'Charlas', color: C.azul },
      { id: 'exposiciones', nombre: 'Exposiciones', color: C.amarillo },
      { id: 'teatro', nombre: 'Teatro y danza', color: C.violeta },
      { id: 'ferias', nombre: 'Mercadillos y ferias', color: C.naranja },
      { id: 'juegos-eventos', nombre: 'Torneos, partidas y rol', color: C.aqua },
    ],
  },
  {
    id: 'transporte',
    titulo: 'Transporte público',
    categorias: [
      { id: 'metro', nombre: 'Metrovalencia', color: C.tinta, capas: [
        { id: 'metro-lineas', tipo: 'lineas', ancho: 3.5 },
        { id: 'metro-estaciones', tipo: 'puntos', radio: 4.5 },
      ] },
      { id: 'emt', nombre: 'Autobús EMT', color: C.azul, capas: [
        { id: 'emt-lineas', tipo: 'lineas', ancho: 1.6 },
        { id: 'emt-paradas', tipo: 'puntos', radio: 3 },
      ] },
      { id: 'tren', nombre: 'Cercanías', color: C.violeta, capas: [
        { id: 'tren-lineas', tipo: 'lineas', ancho: 3 },
        { id: 'tren-estaciones', tipo: 'puntos', radio: 5 },
      ] },
      { id: 'valenbisi', nombre: 'Valenbisi', color: C.rojo, capas: [{ id: 'valenbisi', tipo: 'puntos', radio: 3.5 }] },
    ],
  },
  {
    id: 'servicios',
    titulo: 'Servicios básicos',
    categorias: [
      { id: 'farmacias', nombre: 'Farmacias', color: C.verde },
      { id: 'salud', nombre: 'Hospitales y centros de salud', color: C.magenta },
      { id: 'bancos', nombre: 'Cajeros y bancos', color: C.violeta },
      { id: 'correos', nombre: 'Correos', color: C.naranja },
    ],
  },
  {
    id: 'comercio',
    titulo: 'Comercio local',
    categorias: [
      { id: 'mercados', nombre: 'Mercados municipales', color: C.naranja, radio: 6 },
      { id: 'hornos', nombre: 'Hornos y pastelerías', color: C.amarillo },
      { id: 'fruterias', nombre: 'Fruterías', color: C.verde },
      { id: 'carnicerias', nombre: 'Carnicerías y charcuterías', color: C.rojo },
      { id: 'pescaderias', nombre: 'Pescaderías', color: C.azul },
      { id: 'librerias', nombre: 'Librerías', color: C.magenta },
      { id: 'ferreterias', nombre: 'Ferreterías', color: C.violeta },
    ],
  },
  {
    id: 'juegos',
    titulo: 'Juegos',
    categorias: [
      { id: 'tiendas-juegos', nombre: 'Tiendas de TCG, rol y wargames', color: C.violeta, radio: 5 },
      { id: 'ludotecas', nombre: 'Ludotecas y locales de juego', color: C.aqua, radio: 5 },
    ],
  },
  {
    id: 'cultura',
    titulo: 'Cultura',
    categorias: [
      { id: 'museos', nombre: 'Museos', color: C.magenta, radio: 5.5 },
      { id: 'escena', nombre: 'Teatros, cines y salas', color: C.violeta, radio: 5 },
      { id: 'bibliotecas', nombre: 'Bibliotecas', color: C.azul },
      { id: 'centros-civicos', nombre: 'Centros cívicos', color: C.aqua },
    ],
  },
];

export const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// Las categorías sin capas explícitas tienen una sola capa de puntos. edificios: true → en el mapa se
// destaca el edificio donde está cada sitio. Las de la agenda usan la capa `agenda-<id>`.
for (const g of GRUPOS) for (const c of g.categorias) {
  if (c.capas) continue;
  c.capas = [{ id: g.agenda ? `agenda-${c.id}` : c.id, tipo: 'puntos', radio: c.radio || (g.agenda ? 5.5 : 4.5), edificios: true }];
}
