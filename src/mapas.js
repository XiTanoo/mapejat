// Catálogo de "Explora los mapas". Cada mapa es un proyecto Vite independiente (carpeta hermana de
// esta) que `npm run mapas` compila con base relativa en public/mapas/<id>/.
// Para añadir uno: una entrada más aquí y volver a ejecutar `npm run mapas`.
// `como`: el «Cómo está hecho» (datos, proceso y decisiones), en párrafos cortos.
// `imagen`: miniatura en public/miniaturas/ (`npm run miniaturas` la captura del propio mapa).
// `video`: vídeos en public/videos/ (`npm run videos` los prepara desde la carpeta del mapa).
// `oculto: true`: el mapa existe pero no sale en la web publicada (p. ej. mientras usa datos de prueba).
const TODOS = [
  {
    id: 'edificios',
    carpeta: '../MapasDatos',
    titulo: 'València, edificio a edificio',
    lugar: 'València y l\'Horta',
    texto: 'Los 60.000 edificios del Catastro en 3D, coloreados por año de construcción, creciendo desde la Valentia romana hasta hoy.',
    fuentes: 'Catastro · OpenStreetMap',
    imagen: 'miniaturas/edificios.jpg',
    video: {
      web: 'videos/edificios.webm', mp4: 'videos/edificios.mp4', poster: 'videos/edificios.jpg',
      redes: 'videos/edificios-redes.mp4',
    },
    como: [
      ['Datos', 'Los edificios salen del Catastro (servicio INSPIRE) de València y de 17 municipios de l\'Horta: la planta de cada parte, sus plantas sobre rasante y el año de construcción. Las calles y el Turia, de OpenStreetMap.'],
      ['Proceso', 'Un proceso en Python (geopandas) une cada parte con su edificio y lo escribe en un binario compacto. En el navegador, deck.gl y MapLibre levantan los 60.000 edificios en 3D; la animación ocurre en la GPU, así que cada fotograma solo cambia dos valores y no se vuelve a subir ningún dato.'],
      ['Las calles', 'OSM no dice cuándo se abrió cada calle. Se estima con los edificios del Catastro que la rodean, y un algoritmo de caminos mínimos hace que la red crezca como un organismo desde la que ya existe.'],
      ['Antes del Catastro', 'El Catastro solo fecha el edificio actual. La Valentia romana, las murallas islámica y cristiana, el Turia antes y después del Plan Sur y el urbanismo antiguo son reconstrucciones aproximadas a partir de fuentes históricas.'],
    ],
  },
  {
    id: 'agua',
    carpeta: '../AguaValencia',
    titulo: 'L\'aigua de l\'Horta',
    lugar: 'València, l\'Horta, l\'Albufera y la Ribera',
    texto: 'Ríos, acequias y brazales en 3D: la altura de cada cauce es su caudal a lo largo del año y el color, la temperatura del agua.',
    fuentes: 'OpenStreetMap · Tribunal de les Aigües · ESTEPA-UV',
    imagen: 'miniaturas/agua.jpg',
    como: [
      ['Datos', 'La red sale de OpenStreetMap y, donde OSM no llega (la Ribera y el entorno de l\'Albufera), del mapa de regadíos tradicionales de ESTEPA-UV, vectorizado línea a línea y georreferenciado contra el contorno del lago. Los tramos enterrados de Mestalla y Rovella están dibujados a mano.'],
      ['Proceso', 'Un proceso en Python reconstruye el grafo: orienta cada cauce en el sentido del agua, comprueba que ninguna acequia aparezca de la nada (todas nacen de una mayor) y calcula la distancia de cada punto al río. En el navegador, un shader WebGL2 propio dibuja cada tramo como una pared cuya altura es el caudal.'],
      ['Modelo', 'El caudal y la temperatura son un modelo, no una medición: el agua del río se templa hacia la temperatura del aire a medida que recorre la huerta, y los turnos de riego siguen el calendario del año.'],
    ],
  },
  {
    id: 'arbolado',
    carpeta: '../ArboladoTuria',
    titulo: 'Arbolado de València',
    lugar: 'Jardí del Túria, València',
    texto: 'Casi 10.000 árboles del antiguo cauce en 3D, uno a uno: su especie, su estado, cuándo florecen y el carbono que guardan.',
    fuentes: 'Ajuntament de València (CC BY 4.0) · Cesium',
    imagen: 'miniaturas/arbolado.jpg',
    como: [
      ['Datos', 'El inventario municipal de arbolado del Geoportal de València: de cada árbol del jardín, la especie, el grupo, la altura, la copa y el perímetro (por clases), el estado, la inclinación y la diana.'],
      ['Proceso', 'Un script descarga el inventario y lo compacta. En el navegador, CesiumJS pone cada árbol sobre el relieve real con una forma según su grupo (frondosa, pino, palmera, conífera, arbusto, tocón o alcorque vacío), su altura y su copa. La cinta inferior resume los tramos del jardín de oeste a este.'],
      ['Estimaciones', 'El CO₂ y la sombra salen de una alometría genérica, sin ecuaciones por especie, y la prioridad de actuación es un índice orientativo: sirven para comparar tramos, no sustituyen una evaluación de riesgo arbóreo.'],
    ],
  },
  {
    id: 'golf',
    oculto: true, // datos sintéticos hasta el login de Copernicus
    carpeta: '../GolfValencia',
    titulo: 'Golf de València',
    lugar: 'Del Delta de l\'Ebre a Dénia',
    texto: 'Las corrientes y la temperatura del mar, ahora mismo y en los próximos cinco días: la Corriente del Norte, los remolinos y el agua frente a cada puerto.',
    fuentes: 'Copernicus Marine Service (IBI) · Puertos del Estado',
    imagen: 'miniaturas/golf.jpg',
    como: [
      ['Datos', 'El modelo oceánico IBI de Copernicus Marine, que mantienen Puertos del Estado y Mercator Océan: corrientes de superficie, temperatura y nivel del mar hora a hora, en una rejilla de unos 2,5 km, desde el día anterior hasta cinco días de previsión.'],
      ['Proceso', 'Un script en Python recorta el golfo y lo empaqueta en un binario de unos 6 MB. En el navegador, miles de partículas se dejan llevar por la corriente, interpolada en el espacio y en el tiempo, y dejan una estela que se desvanece: el brillo es la velocidad y el color, la temperatura.'],
      ['Ahora mismo', 'Los datos se descargan de nuevo con npm run datos. Es un modelo, no una medición: la costa del modelo es más gruesa que la real y en los puertos el detalle se pierde.'],
    ],
  },
];

export const MAPAS = TODOS.filter((m) => !m.oculto);
// Todos, también los ocultos: para compilarlos (npm run mapas).
export { TODOS };
