// Покрытие переводов: сколько событий и данных переведено на язык.
// Запуск из папки app: node tools/check-translations.mjs en
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const lang = process.argv[2] ?? 'en';
const root = fileURLToPath(new URL('../', import.meta.url)).split(String.fromCharCode(92)).join('/');
const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));
const manifest = read('data/manifest.json');
const cyr = /[А-Яа-яЁё]/;
let total = 0, done = 0, bad = 0;
const lines = [];

for (const file of manifest.events) {
  const base = file.split('/').pop();
  const events = read(file);
  const path = `data/${lang}/events/${base}`;
  const tr = existsSync(root + path) ? read(path) : {};
  let n = 0;
  for (const ev of events) {
    total++;
    const t = tr[ev.id];
    if (!t) continue;
    // структура должна совпадать с русским событием
    const problems = [];
    if (!t.text) problems.push('нет text');
    if (cyr.test(JSON.stringify(t))) problems.push('кириллица в переводе');
    ev.choices.forEach((c, i) => {
      const tc = t.choices?.[i];
      if (!tc?.label) problems.push(`нет label у выбора ${i + 1}`);
      const outs = c.outcomes ?? [c.outcome];
      const tos = c.outcomes ? tc?.outcomes : tc?.outcome ? [tc.outcome] : [];
      if ((tos?.length ?? 0) !== outs.length) problems.push(`выбор ${i + 1}: исходов ${tos?.length ?? 0} вместо ${outs.length}`);
      outs.forEach((o, j) => {
        if (!tos?.[j]?.text) problems.push(`выбор ${i + 1}, исход ${j + 1}: нет text`);
        if (o.effects?.die && !tos?.[j]?.die) problems.push(`выбор ${i + 1}, исход ${j + 1}: нет die`);
      });
    });
    if (t.choices && t.choices.length !== ev.choices.length) problems.push('число выборов не совпадает');
    if (problems.length) { bad++; lines.push(`  ${ev.id}: ${problems.join('; ')}`); } else { n++; done++; }
  }
  lines.push(`${base.padEnd(28)} ${n}/${events.length}`);
}
console.log(lines.join('\n'));
console.log(`\nПереведено событий (${lang}): ${done} из ${total}${bad ? `, с проблемами: ${bad}` : ''}`);
