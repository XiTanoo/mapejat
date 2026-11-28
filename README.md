# Mapejat

«Mapejat» es «mapeado» en valenciano: la ciudad y l'Horta contadas con mapas de datos.

La portada que reúne todos los mapas. Al entrar se reproduce entero el mapa de la historia de València
(el proyecto [MapasDatos](../MapasDatos), en modo `?portada`): sin año, sin hitos y sin poder tocarlo.
Al llegar a 2025 aparecen suavemente, de izquierda a derecha, las cuatro verticales y el mapa del
Catastro se vuelve interactivo:

1. **Mapejat** (logo): vuelve al inicio y cierra los paneles.
2. **Explora los mapas**: catálogo de mapas (`src/mapas.js`), que se abren a pantalla completa en un visor.
3. **Explora València**: capas que se encienden sobre el mapa de edificios: transporte público
   (Metrovalencia, EMT, Cercanías, Valenbisi), servicios básicos, comercio local y cultura, con
   buscador y ficha de cada sitio. La **Agenda** (música, charlas…) está marcada como «Próximamente»: aún no tiene fuente de datos.
4. **Nosotros**: Sobre nosotros, Tienda, Dona y Trabaja con nosotros. Los textos son borradores
   y los botones están desactivados.

## Arrancar

```bash
npm install
npm run mapas    # compila MapasDatos, AguaValencia y ArboladoTuria en public/mapas/<id>/
npm run miniaturas  # (con npm run dev en marcha) captura la miniatura de cada mapa en public/miniaturas/
npm run datos    # genera public/datos/explora/ desde OpenStreetMap (usa la caché de datos/raw)
npm run dev      # http://localhost:5180
```

- `npm run mapas -- edificios` recompila solo ese mapa. **Hay que volver a ejecutarlo** cada vez que
  cambie uno de los proyectos de mapas.
- `npm run datos:actualizar` vuelve a descargarlo todo de Overpass.
- En desarrollo se puede usar directamente el servidor de MapasDatos, sin recompilar:
  `VITE_MAPA_EDIFICIOS=http://localhost:5173/ npm run dev`.
- `?sinintro` (o «reducir movimiento» en el sistema) salta la película.
  Enlaces directos: `#mapas`, `#explora`, `#nosotros`, `#tienda`, `#dona`, `#trabaja`, `#mapa=agua`.

## Cómo se conectan portada y mapa

El mapa de edificios va en un `<iframe>` y los dos se hablan por `postMessage`:

| Mapa → portada | |
|---|---|
| `listo` | datos cargados (la portada puede pedir `saltar`) |
| `empieza` | arranca la película: se levanta el telón |
| `fin-intro` | ha llegado a 2025: aparecen las verticales |
| `clic {capa, indice}` | se ha pulsado un elemento de Explora València |

| Portada → mapa | |
|---|---|
| `saltar` | va directo a hoy (la cámara se aleja suavemente) |
| `capas [{id, tipo, color, ancho, radio, elementos}]` | capas de puntos o líneas, dibujadas encima de los edificios |
| `volar {center, zoom}` | lleva la cámara a un sitio |
| `marca {c}` | rodea con un aro el elemento elegido (`c: null` lo quita) |

El código del lado del mapa está en `MapasDatos/src/main.js` (sección «Modo portada»). Sin `?portada`, ese
mapa funciona igual que antes. Sus rutas de datos son ahora relativas (`import.meta.env.BASE_URL`), así
que funciona servido desde cualquier carpeta.

## Explora València: datos

`datos/procesar_explora.py` descarga de Overpass, dentro del encuadre del mapa de edificios, los puntos
(farmacias, gasolineras, paradas, estaciones…) y las relaciones de ruta (metro, EMT, Cercanías), y escribe
`public/datos/explora/<capa>.json` más `indice.json` con los totales. Las reglas de clasificación están en
el script; nombres, grupos y colores, en `src/explora.js`, y los id tienen que coincidir. De cada línea se
guarda un solo sentido. El metro usa los colores oficiales de cada línea que trae OSM; el resto, la paleta
categórica para fondo oscuro.

Para añadir una categoría: una regla en `categoria_punto` (o `categoria_linea`), una entrada en `GRUPOS` y
`npm run datos:actualizar`.

## Sitios propios

Lo que falta en OpenStreetMap (por ejemplo, las ludotecas: en OSM no hay ninguna en València) se añade a mano
en `datos/propios/<categoría>.json` (formato en `datos/propios/LEEME.md`) y se vuelve a ejecutar `npm run datos`.

## Agenda

`public/datos/agenda.json`:

```json
{ "actualizado": "2026-12-01", "eventos": [
  { "titulo": "Torneo de Magic", "tipo": "juegos-eventos", "inicio": "2026-12-06T17:00", "fin": "2026-12-06T21:00",
    "lugar": "Nombre del sitio", "c": [-0.3755, 39.4745], "enlace": "https://…", "fuente": "Espacio.Libre" }
] }
```

`tipo` es el id de una categoría del grupo Agenda (`musica`, `charlas`, `exposiciones`, `teatro`, `ferias`,
`juegos-eventos`). Solo se muestran los eventos que no han terminado; una categoría sin eventos sale como
«Próximamente». Su edificio se destaca igual que en el resto de Explora.

**Espacio.Libre**: es la fuente natural de «Torneos, partidas y rol». Hoy su Supabase solo deja leer los
eventos con sesión iniciada y el estado (aceptado, cancelado…) se calcula en el cliente, así que hace falta en
ese proyecto una vista o función pública que dé los eventos públicos ya aceptados con su lugar, y un script
aquí que la convierta a este formato. Ojo: los dos servidores de desarrollo usan el puerto 5180.

## Portfolio

- **Cómo está hecho**: cada mapa de «Explora los mapas» tiene su ficha con vídeo, fuentes y proceso (`como` en
  `src/mapas.js`). Enlace directo: `#como=edificios`.
- **Miniaturas**: `npm run miniaturas` abre cada mapa compilado en Chrome sin interfaz y guarda una captura
  16:9 en `public/miniaturas/<id>.jpg` (`imagen` en `src/mapas.js`). La vista de cada mapa está en
  `scripts/miniaturas.mjs`. Necesita el servidor de desarrollo en marcha.
- **Vídeos**: `npm run videos` copia la película de MapasDatos (`videos/intro-web`) y recomprime la versión
  vertical para redes (`videos/redes.mp4`) en `public/videos/`. Necesita ffmpeg. Si se vuelve a grabar el mapa
  (`npm run grabar` en MapasDatos), hay que repetirlo.
- **Encargos**: pestaña en Nosotros. El correo o formulario de contacto y la lista de prensa están en
  `src/config.js`; lo que esté vacío no se muestra.
- **Compartir esta vista**: copia un enlace con la cámara y los filtros (`?vista=lon,lat,zoom,rumbo,inclinación&f=farmacias,metro#explora`).
  Quien lo abre entra sin película, directamente en esa vista.
- **Cámara**: en la portada, al acabar la película el mapa no sale de València y l'Horta (`LIMITES_PORTADA` en
  `MapasDatos/src/main.js`).

## Pendiente / ideas

- Agenda: buscar una fuente (agenda municipal, Ticketmaster/Eventbrite, la de cada sala) y fecharla.
- Tienda, donaciones y empleo: enlaces y textos definitivos. Contacto de encargos en `src/config.js`.
- Valenbisi y EMT en tiempo real (huecos libres, próximos autobuses) con las APIs abiertas.
- Miniaturas reales de cada mapa en «Explora los mapas».
