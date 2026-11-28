// Publica Mapejat en GitHub Pages (https://xitanoo.github.io/mapejat/).
// Compila con Vite, quita los mapas marcados como `oculto` en src/mapas.js y sube dist/ a la rama gh-pages.
// Uso: npm run publicar   (antes: npm run mapas / videos / miniaturas si han cambiado)
import { spawnSync } from 'node:child_process';
import { rmSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TODOS } from '../src/mapas.js';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(raiz, 'dist');
const run = (cmd, args, cwd = raiz) => {
  // shell solo para npx (en Windows es un .cmd); git va sin shell para no partir los argumentos con espacios
  const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: cmd === 'npx' && process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
const salida = (cmd, args) => spawnSync(cmd, args, { cwd: raiz, encoding: 'utf8' }).stdout.trim();

run('npx', ['vite', 'build']);
for (const m of TODOS.filter((m) => m.oculto)) rmSync(resolve(dist, 'mapas', m.id), { recursive: true, force: true });
writeFileSync(resolve(dist, '.nojekyll'), '');

const remoto = salida('git', ['remote', 'get-url', 'origin']);
const nombre = salida('git', ['config', 'user.name']);
const correo = salida('git', ['config', 'user.email']);
rmSync(resolve(dist, '.git'), { recursive: true, force: true });
run('git', ['init', '-q', '-b', 'gh-pages'], dist);
run('git', ['-c', 'core.autocrlf=false', 'add', '-A'], dist);
run('git', ['-c', `user.name=${nombre}`, '-c', `user.email=${correo}`, 'commit', '-q', '-m', `Publicar ${new Date().toISOString()}`], dist);
run('git', ['push', '-f', remoto, 'gh-pages'], dist);
rmSync(resolve(dist, '.git'), { recursive: true, force: true });
console.log('\nPublicado. En uno o dos minutos: https://xitanoo.github.io/mapejat/');
