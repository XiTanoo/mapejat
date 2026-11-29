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
    estado: 'desarrollo',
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
    id: 'sendas',
    carpeta: '../Sendas3D',
    titulo: 'Sendas 3D',
    lugar: 'Comunitat Valenciana',
    texto: '375 rutas de senderismo de montaña y costa sobre el relieve en 3D, pintadas por pendiente, con su perfil y un recorrido a vista de pájaro.',
    fuentes: 'OpenStreetMap · IGN (PNOA, MDT) · Cesium',
    imagen: 'miniaturas/sendas.jpg',
    como: [
      ['Datos', 'Las rutas salen de OpenStreetMap (119 en Alacant, 104 en Castelló y 152 en València). El relieve es Cesium World Terrain y la ortofoto, el PNOA del IGN.'],
      ['Proceso', 'Un script convierte cada ruta en un trazado con alturas y calcula distancia, desnivel, pendientes, tiempo MIDE y kilómetros-esfuerzo. En el navegador, CesiumJS pinta la ruta elegida por pendiente sobre el relieve y agrupa los puntos de inicio.'],
      ['Sin conexión', 'Cada ruta se puede descargar con su franja de ortofoto y relieve del IGN para usarla sin cobertura en el monte. Las funciones de comunidad (opiniones, avisos, fotos) no están activas en esta versión.'],
    ],
    ca: {
      titulo: 'Sendes 3D',
      lugar: 'Comunitat Valenciana',
      texto: '375 rutes de senderisme de muntanya i costa sobre el relleu en 3D, pintades per pendent, amb el seu perfil i un recorregut a vista d\'ocell.',
      como: [
        ['Dades', 'Les rutes ixen d\'OpenStreetMap (119 a Alacant, 104 a Castelló i 152 a València). El relleu és Cesium World Terrain i l\'ortofoto, el PNOA de l\'IGN.'],
        ['Procés', 'Un script convertix cada ruta en un traçat amb altures i calcula distància, desnivell, pendents, temps MIDE i quilòmetres-esforç. En el navegador, CesiumJS pinta la ruta triada per pendent sobre el relleu i agrupa els punts d\'inici.'],
        ['Sense connexió', 'Cada ruta es pot descarregar amb la seua franja d\'ortofoto i relleu de l\'IGN per a usar-la sense cobertura a la muntanya. Les funcions de comunitat (opinions, avisos, fotos) no estan actives en esta versió.'],
      ],
    },
    en: {
      titulo: 'Trails 3D',
      lugar: 'Valencian Community',
      texto: '375 mountain and coastal hiking routes on 3D terrain, coloured by slope, with their elevation profile and a bird\'s-eye flythrough.',
      como: [
        ['Data', 'Routes come from OpenStreetMap (119 in Alicante, 104 in Castellón and 152 in Valencia). Terrain is Cesium World Terrain and imagery is the IGN PNOA orthophoto.'],
        ['Process', 'A script turns each route into a 3D track and computes distance, elevation gain, slopes, MIDE time and effort-kilometres. In the browser, CesiumJS paints the selected route by slope on the terrain and clusters the trailheads.'],
        ['Offline', 'Each route can be downloaded with a strip of IGN imagery and terrain to use without coverage in the mountains. Community features (reviews, alerts, photos) are not active in this version.'],
      ],
    },
  },
  {
    id: 'golf',
    carpeta: '../GolfValencia',
    titulo: 'Mar Mediterráneo',
    lugar: 'De Gibraltar a Chipre',
    texto: 'Las corrientes y la temperatura de todo el Mediterráneo, ahora mismo y en los próximos cinco días: el agua atlántica que entra por Gibraltar, la Corriente del Norte, los giros, los remolinos y el agua frente a cada puerto.',
    fuentes: 'Copernicus Marine Service (MED) · CMCC',
    ca: {
      titulo: 'Mar Mediterrània',
      lugar: 'De Gibraltar a Xipre',
      texto: 'Els corrents i la temperatura de tota la Mediterrània, ara mateix i en els pròxims cinc dies: l\'aigua atlàntica que entra per Gibraltar, el Corrent del Nord, els girs, els remolins i l\'aigua davant de cada port.',
      como: [
        ['Dades', 'El model oceànic de la Mediterrània (MED) de Copernicus Marine, que manté el CMCC: corrents de superfície, temperatura i nivell de la mar des del dia anterior fins a cinc dies de previsió. El model calcula cada hora a uns 4 km; perquè tota la mar càpia en el navegador es fa la mitjana a uns 8 km i es pren un instant cada 3 hores.'],
        ['Procés', 'Un script en Python descarrega només eixos trossos i els empaqueta en un binari d\'uns 20 MB. En el navegador, milers de partícules es deixen portar pel corrent, interpolat en l\'espai i en el temps, i deixen una estela que s\'esvaïx: la brillantor és la velocitat i el color, la temperatura.'],
        ['En desenvolupament', 'Les dades són reals, però de moment es descarreguen a mà: la previsió cobrix els dies en què es van baixar. El pas següent és que s\'actualitzen soles cada dia.'],
      ],
    },
    en: {
      titulo: 'Mediterranean Sea',
      lugar: 'From Gibraltar to Cyprus',
      texto: 'Currents and temperature across the whole Mediterranean, right now and over the next five days: Atlantic water flowing in through Gibraltar, the Northern Current, gyres, eddies and the water off every port.',
      como: [
        ['Data', 'The Copernicus Marine Mediterranean (MED) ocean model, run by CMCC: surface currents, temperature and sea level from the previous day to five days ahead. The model runs hourly at about 4 km; to fit the whole sea in the browser it is averaged to about 8 km and sampled every 3 hours.'],
        ['Process', 'A Python script downloads only those pieces and packs them into a binary of about 20 MB. In the browser, thousands of particles drift with the current, interpolated in space and time, leaving a fading trail: brightness is speed and colour is temperature.'],
        ['In development', 'The data is real, but for now it is downloaded by hand: the forecast covers the days around the download. Next step: updating itself every day.'],
      ],
    },
    imagen: 'miniaturas/golf.jpg',
    como: [
      ['Datos', 'El modelo oceánico del Mediterráneo (MED) de Copernicus Marine, que mantiene el CMCC: corrientes de superficie, temperatura y nivel del mar desde el día anterior hasta cinco días de previsión. El modelo calcula cada hora a unos 4 km; para que todo el mar quepa en el navegador se promedia a unos 8 km y se toma un instante cada 3 horas.'],
      ['Proceso', 'Un script en Python descarga solo esos trozos y los empaqueta en un binario de unos 20 MB. En el navegador, miles de partículas se dejan llevar por la corriente, interpolada en el espacio y en el tiempo, y dejan una estela que se desvanece: el brillo es la velocidad y el color, la temperatura.'],
      ['Ahora mismo', 'Los datos se descargan de nuevo con npm run datos. Es un modelo, no una medición: la costa del modelo es más gruesa que la real y en los puertos el detalle se pierde.'],
      ['En desarrollo', 'Los datos son reales, pero de momento se descargan a mano: la previsión cubre los días en que se bajaron. El siguiente paso es que se actualicen solos cada día.'],
    ],
  },
  {
    id: 'devesa',
    // en desarrollo: el escenario (focos, medios, sensores, previsión) es simulado; la tarjeta y el detalle lo avisan
    estado: 'desarrollo',
    carpeta: '../GemeloDehesaSaler',
    titulo: 'Incendios en la Devesa',
    lugar: 'Devesa del Saler, Parc Natural de l\'Albufera',
    texto: 'Un gemelo digital en 3D para vigilar y coordinar un incendio forestal en la Devesa: focos y propagación según el viento, humo y calidad del aire, medios aéreos cargando agua en l\'Albufera y una previsión de 72 horas para cada equipo.',
    fuentes: 'Cesium · Esri World Imagery · escenario simulado',
    ca: {
      titulo: 'Incendis a la Devesa',
      lugar: 'Devesa del Saler, Parc Natural de l\'Albufera',
      texto: 'Un bessó digital en 3D per a vigilar i coordinar un incendi forestal a la Devesa: focus i propagació segons el vent, fum i qualitat de l\'aire, mitjans aeris carregant aigua a l\'Albufera i una previsió de 72 hores per a cada equip.',
      como: [
        ['Escena', 'CesiumJS sobre l\'ortofoto, amb la il·luminació del sol a cada hora, núvols, pluja, boira i el vent en fletxes. Les etiquetes són HTML projectat perquè es lligen nítides damunt del fum.'],
        ['Models', 'La propagació és un model el·líptic que segueix el vent i es retalla amb la mar i l\'Albufera. El fum es dispersa amb un model gaussià que dona l\'índex de qualitat de l\'aire a cada estació.'],
        ['Centre d\'operacions', 'La interfície és la d\'un centre integrat d\'operacions: capes, qualitat de l\'aire i vols en directe, i en mode previsió, la coordinació entre actors, l\'evacuació per sectors, les decisions del govern i els torns de les brigades.'],
        ['En desenvolupament', 'Els focus, els mitjans, els sensors i la previsió són simulats i les geometries de la Devesa, aproximades. El pas següent és connectar dades reals: NASA FIRMS i EFFIS per als focus i AEMET per a la meteorologia.'],
      ],
    },
    en: {
      titulo: 'Fires in the Devesa',
      lugar: 'Devesa del Saler, Albufera Natural Park',
      texto: 'A 3D digital twin to monitor and coordinate a forest fire in the Devesa: hotspots and wind-driven spread, smoke and air quality, aircraft scooping water from the Albufera and a 72-hour forecast for every team.',
      como: [
        ['Scene', 'CesiumJS over the orthophoto, with sunlight for every hour, clouds, rain, fog and wind arrows. Labels are projected HTML so they stay sharp over the smoke.'],
        ['Models', 'Fire spread is an elliptical model that follows the wind and is clipped by the sea and the Albufera. Smoke disperses with a Gaussian plume model that gives the air-quality index at each station.'],
        ['Operations centre', 'The interface is an integrated operations centre: layers, air quality and flights live, and in forecast mode, coordination between actors, evacuation by sector, government decisions and crew shifts.'],
        ['In development', 'Hotspots, resources, sensors and the forecast are simulated, and the Devesa geometries are approximate. Next step: real data from NASA FIRMS and EFFIS for hotspots and AEMET for weather.'],
      ],
    },
    imagen: 'miniaturas/devesa.jpg',
    como: [
      ['Escena', 'CesiumJS sobre la ortofoto, con la luz del sol a cada hora, nubes, lluvia, niebla y el viento en flechas. Las etiquetas son HTML proyectado para que se lean nítidas sobre el humo.'],
      ['Modelos', 'La propagación es un modelo elíptico que sigue al viento y se recorta con el mar y l\'Albufera. El humo se dispersa con un modelo gaussiano que da el índice de calidad del aire en cada estación.'],
      ['Centro de operaciones', 'La interfaz es la de un centro integrado de operaciones: capas, calidad del aire y vuelos en directo, y en modo previsión, la coordinación entre actores, la evacuación por sectores, las decisiones del gobierno y los turnos de las brigadas.'],
      ['En desarrollo', 'Los focos, los medios, los sensores y la previsión son simulados y las geometrías de la Devesa, aproximadas. El siguiente paso es conectar datos reales: NASA FIRMS y EFFIS para los focos y AEMET para la meteorología.'],
    ],
  },
];

export const MAPAS = TODOS.filter((m) => !m.oculto);
// Todos, también los ocultos: para compilarlos (npm run mapas).
export { TODOS };
