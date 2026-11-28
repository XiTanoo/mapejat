// Catálogo de "Explora los mapas". Cada mapa es un proyecto Vite independiente (carpeta hermana de
// esta) que `npm run mapas` compila con base relativa en public/mapas/<id>/.
// Para añadir uno: una entrada más aquí y volver a ejecutar `npm run mapas`.
// `como`: el «Cómo está hecho» (datos, proceso y decisiones), en párrafos cortos.
// `imagen`: miniatura en public/miniaturas/ (`npm run miniaturas` la captura del propio mapa).
// `ca` / `en`: titulo, lugar, texto y como traducidos (si falta alguno, sale el castellano).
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
    ca: {
      titulo: 'València, edifici a edifici',
      lugar: 'València i l\'Horta',
      texto: 'Els 60.000 edificis del Cadastre en 3D, acolorits per any de construcció, creixent des de la Valentia romana fins hui.',
      como: [
        ['Dades', 'Els edificis ixen del Cadastre (servei INSPIRE) de València i de 17 municipis de l\'Horta: la planta de cada part, les seues altures sobre rasant i l\'any de construcció. Els carrers i el Túria, d\'OpenStreetMap.'],
        ['Procés', 'Un procés en Python (geopandas) unix cada part amb el seu edifici i ho escriu en un binari compacte. En el navegador, deck.gl i MapLibre alcen els 60.000 edificis en 3D; l\'animació passa en la GPU, de manera que cada fotograma només canvia dos valors i no es torna a pujar cap dada.'],
        ['Els carrers', 'OSM no diu quan es va obrir cada carrer. S\'estima amb els edificis del Cadastre que l\'envolten, i un algorisme de camins mínims fa que la xarxa cresca com un organisme des de la que ja existix.'],
        ['Abans del Cadastre', 'El Cadastre només data l\'edifici actual. La Valentia romana, les muralles islàmica i cristiana, el Túria abans i després del Pla Sud i l\'urbanisme antic són reconstruccions aproximades a partir de fonts històriques.'],
      ],
    },
    en: {
      titulo: 'Valencia, building by building',
      lugar: 'Valencia and l\'Horta',
      texto: 'The 60,000 Cadastre buildings in 3D, coloured by year of construction, growing from Roman Valentia to today.',
      como: [
        ['Data', 'The buildings come from the Spanish Cadastre (INSPIRE service) for Valencia and 17 towns of l\'Horta: the footprint of each part, its floors above ground and its year of construction. Streets and the Turia come from OpenStreetMap.'],
        ['Process', 'A Python (geopandas) pipeline joins each part to its building and writes a compact binary. In the browser, deck.gl and MapLibre extrude the 60,000 buildings in 3D; the animation runs on the GPU, so each frame changes only two values and no data is uploaded again.'],
        ['The streets', 'OSM does not say when each street opened. It is estimated from the surrounding Cadastre buildings, and a shortest-path algorithm makes the network grow like an organism from the streets that already exist.'],
        ['Before the Cadastre', 'The Cadastre only dates the current building. Roman Valentia, the Islamic and Christian walls, the Turia before and after the Plan Sur and the old urban fabric are approximate reconstructions from historical sources.'],
      ],
    },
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
    ca: {
      titulo: 'L\'aigua de l\'Horta',
      lugar: 'València, l\'Horta, l\'Albufera i la Ribera',
      texto: 'Rius, séquies i braços en 3D: l\'altura de cada llit és el seu cabal al llarg de l\'any i el color, la temperatura de l\'aigua.',
      como: [
        ['Dades', 'La xarxa ix d\'OpenStreetMap i, on OSM no arriba (la Ribera i l\'entorn de l\'Albufera), del mapa de regadius tradicionals d\'ESTEPA-UV, vectoritzat línia a línia i georeferenciat contra el contorn del llac. Els trams soterrats de Mestalla i Rovella estan dibuixats a mà.'],
        ['Procés', 'Un procés en Python reconstruïx el graf: orienta cada llit en el sentit de l\'aigua, comprova que cap séquia aparega del no-res (totes naixen d\'una major) i calcula la distància de cada punt al riu. En el navegador, un shader WebGL2 propi dibuixa cada tram com una paret l\'altura de la qual és el cabal.'],
        ['Model', 'El cabal i la temperatura són un model, no un mesurament: l\'aigua del riu es tempera cap a la temperatura de l\'aire a mesura que recorre l\'horta, i els torns de reg seguixen el calendari de l\'any.'],
      ],
    },
    en: {
      titulo: 'The water of l\'Horta',
      lugar: 'Valencia, l\'Horta, l\'Albufera and la Ribera',
      texto: 'Rivers and irrigation channels in 3D: the height of each channel is its flow through the year, and the colour is the water temperature.',
      como: [
        ['Data', 'The network comes from OpenStreetMap and, where OSM falls short (la Ribera and around l\'Albufera), from the ESTEPA-UV map of traditional irrigation, vectorised line by line and georeferenced against the lake outline. The buried stretches of Mestalla and Rovella are drawn by hand.'],
        ['Process', 'A Python pipeline rebuilds the graph: it orients each channel in the direction of the water, checks that no channel appears from nowhere (each one branches from a larger one) and computes each point\'s distance from the river. In the browser, a custom WebGL2 shader draws each stretch as a wall whose height is the flow.'],
        ['Model', 'Flow and temperature are modelled, not measured: river water warms or cools towards the air temperature as it crosses the huerta, and irrigation turns follow the calendar of the year.'],
      ],
    },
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
    ca: {
      titulo: 'Arbratge de València',
      lugar: 'Jardí del Túria, València',
      texto: 'Quasi 10.000 arbres de l\'antic llit en 3D, un a un: la seua espècie, el seu estat, quan florixen i el carboni que guarden.',
      como: [
        ['Dades', 'L\'inventari municipal d\'arbratge del Geoportal de València: de cada arbre del jardí, l\'espècie, el grup, l\'altura, la copa i el perímetre (per classes), l\'estat, la inclinació i la diana.'],
        ['Procés', 'Un script descarrega l\'inventari i el compacta. En el navegador, CesiumJS posa cada arbre sobre el relleu real amb una forma segons el seu grup (frondosa, pi, palmera, conífera, arbust, soca o escocell buit), la seua altura i la seua copa. La cinta inferior resumix els trams del jardí d\'oest a est.'],
        ['Estimacions', 'El CO₂ i l\'ombra ixen d\'una alometria genèrica, sense equacions per espècie, i la prioritat d\'actuació és un índex orientatiu: servixen per a comparar trams, no substituïxen una avaluació de risc arbori.'],
      ],
    },
    en: {
      titulo: 'Trees of Valencia',
      lugar: 'Jardí del Túria, Valencia',
      texto: 'Almost 10,000 trees of the old riverbed in 3D, one by one: their species, condition, when they bloom and the carbon they store.',
      como: [
        ['Data', 'The city\'s tree inventory from the Valencia Geoportal: for each tree in the park, its species, group, height, crown and girth (by class), condition, lean and target.'],
        ['Process', 'A script downloads the inventory and packs it. In the browser, CesiumJS places each tree on the real terrain with a shape for its group (broadleaf, pine, palm, conifer, shrub, stump or empty pit), its height and its crown. The strip at the bottom summarises the park\'s sections from west to east.'],
        ['Estimates', 'CO₂ and shade come from a generic allometry, without per-species equations, and the action priority is an indicative index: they help compare sections, they do not replace a tree risk assessment.'],
      ],
    },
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
