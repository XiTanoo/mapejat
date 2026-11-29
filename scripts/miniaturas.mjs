// Captura la miniatura de cada mapa del catálogo (public/miniaturas/<id>.jpg) a partir del mapa ya
// compilado (npm run mapas), sin interfaz. Necesita el servidor en marcha (npm run dev) y Chrome.
// Uso: npm run miniaturas            → todas
//      npm run miniaturas -- agua    → solo esas
// Usa puppeteer-core de MapasDatos para no duplicar la dependencia.
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = resolve(import.meta.dirname, '..');
const { default: puppeteer } = await import(pathToFileURL(
  resolve(raiz, '../MapasDatos/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js')).href);

const SERVIDOR = process.env.SERVIDOR || 'http://localhost:5180';
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ANCHO = 1200, ALTO = 675;   // 16:9, se muestra a ~330 px en la tarjeta y a ~600 px en el detalle

// Por mapa: la vista que se captura y cuánto esperar a que esté dibujada
const TOMAS = {
  // la ciudad hoy, sin la intro grabada
  edificios: { url: 'mapas/edificios/index.html?sinintro', espera: 14 },
  // en enero (agua fría, tonos azules), parada y sin la animación de entrada, encuadrada en l'Horta
  agua: { url: 'mapas/agua/index.html?intro=0&t=0.5&paused=1#10.75/39.39/-0.44/-8/52', espera: 14 },
  arbolado: { url: 'mapas/arbolado/index.html', espera: 22 },
  // las partículas necesitan unos segundos para dibujar las estelas; panel y leyenda se ocultan con SIN_UI
  // encuadre 16:9 sobre todo el Mediterráneo, de Gibraltar a Levante
  golf: { url: 'mapas/golf/index.html?vista=-5.5,30.5,36.2,45.8', espera: 14 },
  // el relieve y la ortofoto tardan en llegar; la vista inicial ya enseña los inicios de ruta
  sendas: { url: 'mapas/sendas/index.html', espera: 25 },
  // la escena del incendio: ortofoto, humo y focos tardan en cargar
  devesa: { url: 'mapas/devesa/index.html', espera: 25 },
};

// Oculta toda la interfaz y deja solo los lienzos del mapa
const SIN_UI = `
  body * { visibility: hidden !important; }
  canvas, canvas * { visibility: visible !important; }
  #histo { visibility: hidden !important; }
  .maplibregl-ctrl, .cesium-widget-credits, .cesium-credit-lightbox-overlay { display: none !important; }
`;

const pedidos = process.argv.slice(2);
const salida = resolve(raiz, 'public/miniaturas');
mkdirSync(salida, { recursive: true });

const navegador = await puppeteer.launch({
  executablePath: CHROME, headless: 'new',
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', `--window-size=${ANCHO},${ALTO}`],
});
for (const [id, t] of Object.entries(TOMAS)) {
  if (pedidos.length && !pedidos.includes(id)) continue;
  const p = await navegador.newPage();
  await p.setViewport({ width: ANCHO, height: ALTO });
  await p.goto(`${SERVIDOR}/${t.url}`, { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, t.espera * 1000));
  await p.addStyleTag({ content: SIN_UI });
  await new Promise((r) => setTimeout(r, 600));
  const archivo = resolve(salida, `${id}.jpg`);
  await p.screenshot({ path: archivo, type: 'jpeg', quality: 82 });
  console.log(`· ${id} → public/miniaturas/${id}.jpg`);
  await p.close();
}
await navegador.close();
