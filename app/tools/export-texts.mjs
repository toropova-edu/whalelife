// Собирает все тексты событий в один читаемый Markdown-файл для вычитки.
// Запуск из папки app: node tools/export-texts.mjs [путь/к/файлу.md]
// По умолчанию пишет в ../event-texts.md (рядом с папкой app).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = process.argv[2] ?? fileURLToPath(new URL('../../event-texts.md', import.meta.url));

const manifest = JSON.parse(readFileSync(root + 'data/manifest.json', 'utf8'));
// патчи (годы, регионы) накладываем так же, как это делает игра
const patches = manifest.patches ? JSON.parse(readFileSync(root + manifest.patches, 'utf8')) : {};
function patched(ev) {
  const p = patches[ev.id];
  return p ? { ...ev, ...p, when: { ...ev.when, ...p.when } } : ev;
}
const species = Object.fromEntries([manifest.species, ...(manifest.speciesExtra ?? [])].flatMap((f) => JSON.parse(readFileSync(root + f, 'utf8'))).map((s) => [s.id, s]));

const STAGES = { calf: 'детство', juvenile: 'юность', adult: 'зрелость', elder: 'старость' };
const SEX = { female: 'самка', male: 'самец' };
const FLAG_NOTES = {};
try {
  // подписи флагов из интерфейса: показываем их так же, как видит игрок
  const src = readFileSync(root + 'js/strings.js', 'utf8');
  for (const m of src.matchAll(/^\s{4}(\w+): '([^']+)',$/gm)) FLAG_NOTES[m[1]] = m[2];
} catch { /* необязательно */ }

function conditions(ev) {
  const w = ev.when ?? {};
  const parts = [];
  if (w.species) parts.push(`вид: ${w.species.map((s) => species[s]?.name ?? s).join(', ')}`);
  if (w.sex) parts.push(`пол: ${w.sex.map((s) => SEX[s]).join(', ')}`);
  if (w.stage) parts.push(`этап: ${w.stage.map((s) => STAGES[s]).join(', ')}`);
  if (w.minAge != null || w.maxAge != null) parts.push(`возраст: ${w.minAge ?? 0}–${w.maxAge ?? '∞'}`);
  if (w.regions) parts.push(`регионы: ${w.regions.join(', ')}`);
  if (w.notRegions) parts.push(`кроме регионов: ${w.notRegions.join(', ')}`);
  if (w.ocean) parts.push(`океан: ${w.ocean.join('/')}`);
  if (w.bonds) parts.push('близкие: ' + [...(w.bonds.require ?? []).map((r) => `есть ${r}`), ...(w.bonds.forbid ?? []).map((r) => `нет ${r}`)].join(', '));
  if (w.since) parts.push('прошлое: ' + w.since.map((s) => `${s.flag ?? s.event} ${s.min ?? 0}+ лет назад`).join(', '));
  if (w.years) parts.push(`годы: ${w.years.min ?? '…'}–${w.years.max ?? '…'}`);
  if (w.tags) parts.push('теги: ' + Object.entries(w.tags).map(([k, v]) => `${{ any: 'любой из', all: 'все', none: 'без' }[k]} ${v.join('/')}`).join('; '));
  if (w.flags?.require) parts.push(`нужно: ${w.flags.require.join(', ')}`);
  if (w.flags?.forbid) parts.push(`не должно быть: ${w.flags.forbid.join(', ')}`);
  if (w.stats) parts.push('счётчики: ' + Object.entries(w.stats).map(([k, r]) => `${k} ≥ ${r.min ?? 0}`).join(', '));
  if (ev.once) parts.push('один раз за жизнь');
  if (ev.cooldown) parts.push(`не чаще раза в ${ev.cooldown} лет`);
  if (ev.queuedOnly) parts.push('только по расписанию (после другого события)');
  if (ev.filler) parts.push('проходное');
  return parts.join(' · ') || 'без условий';
}

function effects(fx = {}) {
  const p = [];
  if (fx.stats?.offspring) p.push(`потомков +${fx.stats.offspring}`);
  for (const f of fx.setFlags ?? []) p.push(FLAG_NOTES[f] ? `«${FLAG_NOTES[f]}»` : `флаг ${f}`);
  if (fx.advance) p.push(`проходит ${fx.advance} г.`);
  for (const s of fx.schedule ?? []) p.push(`позже: ${s.event}`);
  for (const b of [].concat(fx.bond ?? [])) p.push(b.add ? `появился близкий: ${b.add}` : `потерян близкий: ${b.lose}`);
  if (fx.die) p.push(`**конец жизни: ${fx.die.label}**`);
  return p.join('; ');
}

let total = { events: 0, words: 0 };
const countWords = (s) => s.trim().split(/\s+/).length;

function renderEvent(ev) {
  total.events++;
  total.words += countWords(ev.text);
  let md = `#### ${ev.id}\n*${conditions(ev)}*\n\n${ev.text}\n\n`;
  ev.choices.forEach((ch, i) => {
    md += `**${i + 1}. ${ch.label}**${ch.when ? ' *(только при условии)*' : ''}\n`;
    const outs = ch.outcomes ?? [ch.outcome];
    const sum = outs.reduce((s, o) => s + (o.weight ?? 1), 0);
    for (const o of outs) {
      total.words += countWords(o.text);
      const chance = outs.length > 1 ? `${Math.round(100 * (o.weight ?? 1) / sum)}% · ` : '';
      const fx = effects(o.effects);
      md += `- ${chance}${o.text}${fx ? ` *[${fx}]*` : ''}\n`;
    }
    md += '\n';
  });
  return md;
}

// ---- группируем события по файлам ----
const sections = [];
for (const file of manifest.events) {
  const events = JSON.parse(readFileSync(root + file, 'utf8')).map(patched);
  const name = file.split('/').pop().replace('.json', '');
  const sp = species[events[0]?.when?.species?.[0]];
  const title = name === 'shared' ? 'Общие события (по тегам вида)' : name === 'common' ? 'Проходные события' : sp ? `${sp.name} (${sp.latin})` : name;
  sections.push({ title, events });
}

let md = `# Тексты событий «Life of the Whale»\n\nДокумент собран автоматически из \`app/data/events/*.json\`. Правьте тексты в этом файле и пришлите правки, либо сразу в JSON.\n\nУсловные обозначения: у каждого события курсивом написано, когда оно может случиться. Под выбором перечислены исходы: процент означает шанс, в квадратных скобках то, что поменяется в жизни.\n\n`;
const body = sections.map((s) => `### ${s.title}\n\n${s.events.map(renderEvent).join('\n')}`).join('\n---\n\n');
md += `**Всего:** ${total.events} событий, около ${total.words} слов.\n\n## Содержание\n\n${sections.map((s) => `- ${s.title}: ${s.events.length}`).join('\n')}\n\n---\n\n${body}`;

writeFileSync(out, md, 'utf8');
console.log(`записано: ${out}\nсобытий: ${total.events}, слов: ${total.words}`);
