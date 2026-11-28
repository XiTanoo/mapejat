// Prepara los vídeos de «Explora los mapas» en public/videos/ a partir de los grabados en cada mapa
// (MapasDatos: npm run grabar). Requiere ffmpeg (winget install Gyan.FFmpeg).
//  - edificios.webm / .mp4 / .jpg: la película en horizontal, para verla en la web
//  - edificios-redes.mp4: la versión vertical con año, hitos y créditos, recomprimida para descargar
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { homedir } from 'node:os';

const raiz = resolve(import.meta.dirname, '..');
const salida = resolve(raiz, 'public/videos');
mkdirSync(salida, { recursive: true });

function buscarFfmpeg() {
  if (spawnSync('ffmpeg', ['-version'], { shell: true }).status === 0) return 'ffmpeg';
  // instalación de winget sin el PATH actualizado
  const base = join(homedir(), 'AppData/Local/Microsoft/WinGet/Packages');
  if (!existsSync(base)) return null;
  for (const d of readdirSync(base).filter((n) => n.startsWith('Gyan.FFmpeg'))) {
    for (const v of readdirSync(join(base, d))) {
      const exe = join(base, d, v, 'bin', 'ffmpeg.exe');
      if (existsSync(exe)) return `"${exe}"`;
    }
  }
  return null;
}

const md = resolve(raiz, '../MapasDatos/videos');
const copias = [
  ['intro-web/horizontal.webm', 'edificios.webm'],
  ['intro-web/horizontal.mp4', 'edificios.mp4'],
  ['intro-web/horizontal-poster.jpg', 'edificios.jpg'],
];
for (const [de, a] of copias) {
  const f = join(md, de);
  if (!existsSync(f)) { console.warn(`· falta ${f}`); continue; }
  copyFileSync(f, join(salida, a));
  console.log(`· ${a} (${(statSync(f).size / 1e6).toFixed(1)} MB)`);
}

const redes = join(md, 'redes.mp4');
const destino = join(salida, 'edificios-redes.mp4');
if (existsSync(redes)) {
  const ff = buscarFfmpeg();
  if (!ff) console.warn('· no encuentro ffmpeg: no se recomprime el vídeo para redes');
  else {
    console.log('· edificios-redes.mp4: recomprimiendo (un par de minutos)…');
    const r = spawnSync(ff, ['-y', '-v', 'error', '-i', `"${redes}"`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '29',
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k', `"${destino}"`],
    { stdio: 'inherit', shell: true });
    if (r.status === 0) console.log(`  ${(statSync(destino).size / 1e6).toFixed(1)} MB`);
  }
}
