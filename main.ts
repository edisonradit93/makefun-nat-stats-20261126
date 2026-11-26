import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-frontend.ts';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outApp = join(out, 'app');
const outShots = join(out, 'screenshots');

mkdirSync(out, { recursive: true });
rmSync(outApp, { recursive: true, force: true });
rmSync(outShots, { recursive: true, force: true });

cpSync('app', outApp, { recursive: true });
cpSync('screenshots', outShots, { recursive: true });

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`Built dossier.json (${dossier.byteLength} bytes) in ${out}`);
