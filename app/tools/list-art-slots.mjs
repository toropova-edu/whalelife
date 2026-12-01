// Список слотов арта, которых ещё нет в assets/manifest.json: то, что нужно нарисовать.
// Запуск из папки app: node tools/list-art-slots.mjs
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url)).split(String.fromCharCode(92)).join('/');
const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));
const manifest = read('data/manifest.json');
const art = read('assets/manifest.json');
const species = [...read(manifest.species), ...(manifest.speciesExtra ?? []).flatMap((f) => read(f))];
const eras = read(manifest.eras);
const achievements = read(manifest.achievements);

const wanted = {
  'Портреты видов (species/<id>/portrait)': species.map((s) => `species/${s.id}/portrait`),
  'Общие фоны местности (bg/biome/<id>)': [...new Set(species.flatMap((s) => s.regions.map((r) => r.biome)))].map((id) => `bg/biome/${id}`),
  'Фоны эпох (bg/era/<id>)': eras.map((e) => `bg/era/${e.id}`),
  'Значки достижений (achievement/<id>)': achievements.map((a) => `achievement/${a.id}`),
};
for (const [title, ids] of Object.entries(wanted)) {
  const missing = ids.filter((id) => !art[id]);
  console.log(`\n${title}: ${missing.length} из ${ids.length} без арта`);
  for (const id of missing) console.log('  ' + id);
}
