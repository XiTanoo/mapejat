import { defineConfig } from 'vite';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, normalize, sep } from 'node:path';

const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.bin': 'application/octet-stream', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2',
};

// Los mapas compilados (npm run mapas), los vídeos (npm run videos) y las miniaturas (npm run miniaturas) se sirven tal cual desde public/, sin pasar por Vite:
// no se vigilan (en Windows recompilarlos con el servidor en marcha tumbaba el vigilante, EBUSY) y, al no
// vigilarse, Vite no conocía los archivos nuevos y los devolvía como 404.
function mapasEstaticos() {
  const publico = resolve('public');
  const CARPETAS = ['/mapas/', '/videos/', '/miniaturas/'];
  return {
    name: 'mapas-estaticos',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const ruta = decodeURIComponent((req.url || '').split('?')[0]);
        if (!CARPETAS.some((c) => ruta.startsWith(c))) return next();
        let archivo = normalize(resolve(publico, '.' + ruta));
        if (!archivo.startsWith(publico + sep)) return next();
        try {
          if (statSync(archivo).isDirectory()) archivo = resolve(archivo, 'index.html');
          const st = statSync(archivo);
          res.setHeader('Content-Type', TIPOS[extname(archivo).toLowerCase()] || 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-cache');
          res.setHeader('Accept-Ranges', 'bytes');
          // peticiones por rangos: los vídeos las usan para avanzar y retroceder
          const rango = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
          if (rango) {
            const ini = rango[1] ? Number(rango[1]) : Math.max(0, st.size - Number(rango[2]));
            const fin = rango[1] && rango[2] ? Math.min(Number(rango[2]), st.size - 1) : st.size - 1;
            res.statusCode = 206;
            res.setHeader('Content-Range', `bytes ${ini}-${fin}/${st.size}`);
            res.setHeader('Content-Length', fin - ini + 1);
            return createReadStream(archivo, { start: ini, end: fin }).pipe(res);
          }
          res.setHeader('Content-Length', st.size);
          createReadStream(archivo).pipe(res);
        } catch {
          res.statusCode = 404;
          res.end('No existe. ¿Has ejecutado npm run mapas / npm run videos?');
        }
      });
    },
  };
}

// base relativa: dist/ funciona servido desde cualquier carpeta
export default defineConfig({
  base: './',
  // versión de la compilación, para que los mapas incrustados no salgan de la caché del navegador (src/main.js)
  define: { __VERSION__: JSON.stringify(Date.now().toString(36)) },
  plugins: [mapasEstaticos()],
  server: {
    port: 5180,
    open: true,
    watch: { ignored: ['**/public/mapas/**', '**/public/videos/**', '**/public/miniaturas/**', '**/datos/raw/**'] },
  },
});
