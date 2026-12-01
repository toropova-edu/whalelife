// Выгрузка текстов событий по видам для проверки фактов.
// Запуск из папки app: node tools/extract-claims.mjs
// Пишет ../incoming/claims/<вид>.md (события вида) и ../incoming/claims/_<файл>.md (общие файлы).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url)).split(String.fromCharCode(92)).join('/');
const out = root + '../incoming/claims/';
mkdirSync(out, { recursive: true });
const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));
const manifest = read('data/manifest.json');
const species = [manifest.species, ...(manifest.speciesExtra ?? [])].flatMap(read);

function cond(w = {}) {
  const p = [];
  if (w.regions) p.push('регионы: ' + w.regions.join(','));
  if (w.years) p.push(`годы: ${w.years.min ?? ''}–${w.years.max ?? ''}`);
  if (w.sex) p.push('пол: ' + w.sex.join(','));
  if (w.stage) p.push('этап: ' + w.stage.join(','));
  return p.join(' · ');
}
function render(ev) {
  let s = `### ${ev.id}  (${cond(ev.when)})\n${ev.text}\n`;
  for (const c of ev.choices ?? []) {
    s += `- **${c.label}**\n`;
    for (const o of c.outcomes ?? [c.outcome]) s += `  - ${o.text}${o.effects?.die ? ` [СМЕРТЬ: ${o.effects.die.label}]` : ''}\n`;
  }
  return s + '\n';
}
const bySpecies = Object.fromEntries(species.map((s) => [s.id, []]));
const general = {};
for (const file of manifest.events) {
  for (const ev of read(file)) {
    const ids = ev.when?.species;
    if (ids?.length === 1 && bySpecies[ids[0]]) bySpecies[ids[0]].push(ev);
    else (general[file.split('/').pop()] ??= []).push(ev);
  }
}
for (const s of species) {
  const regions = (s.regions ?? []).map((r) => `- ${r.id}: ${r.name}. ${r.desc}`).join('\n');
  writeFileSync(`${out}${s.id}.md`, `# ${s.name} (${s.latin}), id ${s.id}\n\nПараметры: жизнь ${JSON.stringify(s.lifespan)}, зрелость ${JSON.stringify(s.maturity)}, теги ${s.tags.join(',')}\n\nРегионы:\n${regions}\n\nСобытия (${bySpecies[s.id].length}):\n\n${bySpecies[s.id].map(render).join('')}`);
}
for (const [file, list] of Object.entries(general)) writeFileSync(`${out}_${file.replace('.json', '')}.md`, `# ${file} (${list.length} событий)\n\n${list.map(render).join('')}`);
console.log(`видов: ${species.length}, общих файлов: ${Object.keys(general).length}`);
