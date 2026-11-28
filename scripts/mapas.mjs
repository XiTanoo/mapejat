// Compila cada mapa del catálogo (src/mapas.js) con base relativa en public/mapas/<id>/.
// Uso: npm run mapas            → todos
//      npm run mapas -- agua    → solo esos
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TODOS as MAPAS } from '../src/mapas.js';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pedidos = process.argv.slice(2);
let fallos = 0;
for (const m of MAPAS) {
  if (pedidos.length && !pedidos.includes(m.id)) continue;
  const dir = resolve(raiz, m.carpeta);
  const salida = resolve(raiz, 'public/mapas', m.id);
  if (!existsSync(resolve(dir, 'package.json'))) { console.warn(`· ${m.id}: no existe ${dir}`); fallos++; continue; }
  if (!existsSync(resolve(dir, 'node_modules'))) {
    console.log(`· ${m.id}: npm install`);
    spawnSync('npm', ['install'], { cwd: dir, stdio: 'inherit', shell: true });
  }
  console.log(`· ${m.id}: compilando ${dir} → public/mapas/${m.id}`);
  const r = spawnSync('npx', ['vite', 'build', '--base', './', '--outDir', `"${salida}"`, '--emptyOutDir'],
    { cwd: dir, stdio: 'inherit', shell: true, env: { ...process.env, BASE_PATH: './' } });
  if (r.status !== 0) { console.error(`  ${m.id}: falló la compilación`); fallos++; }
}
process.exit(fallos ? 1 : 0);
