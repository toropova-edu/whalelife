// Проверка данных и симуляция.
// 1) загружает данные так же, как игра (правки, шкалы из флагов), печатает предупреждения валидатора;
// 2) строгая проверка ссылок и полей;
// 3) прогоняет случайные жизни: все виды, пол, регионы и эпохи; ищет жизни, которые падают или не кончаются;
// 4) печатает таблицу по видам.
// Запуск из папки app: node tools/check-content.mjs

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRng } from '../js/rng.js';
import * as engine from '../js/engine.js';
import { applyPatches, deriveMeterEffects, validate } from '../js/content.js';

const root = fileURLToPath(new URL('../', import.meta.url)).replace(/\\/g, '/');
const read = (p) => JSON.parse(readFileSync(root + p, 'utf8'));

const manifest = read('data/manifest.json');
const speciesList = [...read(manifest.species), ...(manifest.speciesExtra ?? []).flatMap((f) => read(f))];
const species = Object.fromEntries(speciesList.map((s) => [s.id, s]));
const eras = read(manifest.eras);
const meters = read(manifest.meters);
const patches = read(manifest.patches);
const names = manifest.names ? read(manifest.names) : null;
const ocean = manifest.ocean ? read(manifest.ocean) : null;
const epitaphs = manifest.epitaphs ? read(manifest.epitaphs) : [];
const achievements = manifest.achievements ? read(manifest.achievements) : [];
const loreList = [].concat(manifest.lore ?? []).flatMap(read);
const lore = Object.fromEntries(loreList.map((l) => [l.id, l]));
engine.setTextHelpers({ names: names?.names, roleWords: names?.roleWords });
const events = {};
for (const f of manifest.events) for (const ev of read(f)) {
  if (events[ev.id]) console.log('DUP id', ev.id);
  events[ev.id] = ev;
}
applyPatches(events, patches);
deriveMeterEffects(events, meters);
validate(species, events, eras);
const content = { species, events, eras, names, ocean, epitaphs, achievements, lore };

// ---- статическая проверка ----
const problems = [];
const setFlags = new Set();
for (const ev of Object.values(events)) for (const ch of ev.choices) for (const o of ch.outcomes ?? [ch.outcome]) {
  if (!o) { problems.push(`${ev.id}: пустой исход у «${ch.label}»`); continue; }
  for (const f of o.effects?.setFlags ?? []) setFlags.add(f);
  for (const b of [].concat(o.effects?.bond ?? [])) { if (b.add) setFlags.add(`had_${b.add}`); if (b.lose) setFlags.add(`lost_${b.lose}`); }
}
const regionsBySpecies = Object.fromEntries(speciesList.map((s) => [s.id, new Set(s.regions.map((r) => r.id))]));
for (const ev of Object.values(events)) {
  for (const sp of ev.when?.species ?? []) if (!species[sp]) problems.push(`${ev.id}: вид ${sp}`);
  for (const f of ev.when?.flags?.require ?? []) if (!setFlags.has(f)) problems.push(`${ev.id}: флаг ${f} не ставится`);
  // регион должен существовать хотя бы у одного из указанных видов
  for (const r of [...(ev.when?.regions ?? []), ...(ev.when?.notRegions ?? [])]) {
    const sps = ev.when?.species ?? Object.keys(species);
    if (!sps.some((s) => regionsBySpecies[s]?.has(r))) problems.push(`${ev.id}: регион ${r} не существует у видов ${sps.join(',')}`);
  }
  const y = ev.when?.years; if (y && y.min != null && y.max != null && y.min > y.max) problems.push(`${ev.id}: годы min > max`);
  for (const ch of ev.choices) {
    if (!ch.outcome && !ch.outcomes) problems.push(`${ev.id}: у выбора нет исхода`);
    for (const f of ch.when?.flags?.require ?? []) if (!setFlags.has(f)) problems.push(`${ev.id}: флаг выбора ${f} не ставится`);
    for (const o of ch.outcomes ?? [ch.outcome]) {
      if (!o?.text) problems.push(`${ev.id}: исход без текста`);
      for (const k of Object.keys(o?.effects ?? {})) if (!['setFlags', 'clearFlags', 'stats', 'advance', 'schedule', 'die', 'bond', 'pod', 'lore'].includes(k)) problems.push(`${ev.id}: неизвестный эффект ${k}`);
      for (const s of o?.effects?.schedule ?? []) if (!events[s.event]) problems.push(`${ev.id}: schedule -> ${s.event}`);
      if (o?.effects?.die && !o.effects.die.label) problems.push(`${ev.id}: смерть без label`);
    }
  }
}
for (const ev of Object.values(events)) {
  const ids = [...(ev.when?.lore?.require ?? []), ...(ev.when?.lore?.forbid ?? [])];
  for (const ch of ev.choices ?? []) {
    ids.push(...(ch.when?.lore?.require ?? []), ...(ch.when?.lore?.forbid ?? []));
    for (const o of ch.outcomes ?? [ch.outcome]) ids.push(...(o?.effects?.lore?.add ?? []), ...(o?.effects?.lore?.lose ?? []), ...(o?.effects?.lore?.share ?? []));
  }
  for (const id of ids) if (!lore[id]) problems.push(`${ev.id}: неизвестное знание ${id}`);
  if (ev.when?.pod && ev.when?.species && !ev.when.species.every((id) => species[id]?.pod)) problems.push(`${ev.id}: условие pod у вида без стаи`);
}
for (const s of speciesList) {
  if (!s.regions?.length) problems.push(`${s.id}: нет регионов`);
  const w = s.regions.reduce((n, r) => n + (r.weight ?? 1), 0);
  if (w <= 0) problems.push(`${s.id}: нулевой вес регионов`);
}
console.log(problems.length ? 'ПРОБЛЕМЫ:\n' + problems.join('\n') : `данные ок: ${Object.keys(events).length} событий, ${speciesList.reduce((n, s) => n + s.regions.length, 0)} регионов, ${eras.length} эпохи`);

// ---- симуляция ----
function playLife(s, sex, regionId, eraId, seed) {
  const rng = createRng(seed);
  const birth = engine.rollBirth(rng, content, { species: s.id, sex, region: regionId, era: eraId });
  const life = engine.createLife(birth, rng);
  let steps = 0, filler = 0, guard = 0;
  while (!life.ended) {
    const ev = engine.nextEvent(life, content, rng);
    const vis = engine.visibleChoices(life, ev);
    if (!vis.length) throw new Error(`нет доступных выборов: ${ev.id}`);
    engine.choose(life, ev, rng.pick(vis).index, rng);
    steps++; if (ev.filler) filler++;
    if (++guard > 600) throw new Error('жизнь не заканчивается');
  }
  return { life, steps, filler };
}

let bad = 0;
const N = 160;
console.log('\nвид / пол              | жизнь ср. | своей смертью | потомков | событий | проходных % | силы при конце');
for (const s of speciesList) {
  for (const sex of s.sexes) {
    let years = 0, natural = 0, off = 0, steps = 0, filler = 0, str = 0;
    for (let i = 1; i <= N; i++) {
      try {
        const { life, steps: st, filler: fl } = playLife(s, sex, null, null, i * 7919 + sex.length);
        years += life.age; off += life.stats.offspring; steps += st; filler += fl; str += life.stats.strength;
        if (life.cause === 'old_age' || life.cause === 'peaceful') natural++;
      } catch (e) { console.log(`FAIL ${s.id}/${sex}/${i}: ${e.message}`); bad++; break; }
    }
    console.log(`${(s.id + '/' + sex).padEnd(23)}| ${(years / N).toFixed(0).padStart(5)}     | ${(100 * natural / N).toFixed(0).padStart(5)} %       | ${(off / N).toFixed(1).padStart(5)}    | ${(steps / N).toFixed(0).padStart(5)}   | ${(100 * filler / Math.max(1, steps)).toFixed(0).padStart(6)}      | ${(str / N).toFixed(1)}`);
  }
}

// все сочетания вид × регион × эпоха: жизнь должна идти без исключений
let combos = 0;
for (const s of speciesList) for (const r of s.regions) for (const e of eras) {
  for (let i = 1; i <= 4; i++) {
    combos++;
    try { playLife(s, s.sexes[i % 2], r.id, e.id, i * 104729 + combos); }
    catch (err) { console.log(`FAIL ${s.id}/${r.id}/${e.id}: ${err.message}`); bad++; break; }
  }
}
console.log(bad ? `\nошибок: ${bad}` : `\nвсе жизни завершаются (в том числе ${combos} сочетаний вид × регион × эпоха)`);
