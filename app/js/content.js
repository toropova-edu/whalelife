// Загрузка данных игры: виды (с регионами), эпохи, события, правила шкал и правки событий. Всё в data/ и описывается JSON.

import { METERS } from './engine.js';

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Не удалось загрузить ${url}: ${res.status}`);
  return res.json();
}

/** Необязательный файл перевода: нет файла, значит остаётся русский текст. */
async function getJsonOptional(url) {
  try {
    const res = await fetch(url);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

export async function loadContent(lang = 'ru') {
  const manifest = await getJson('data/manifest.json');
  const [baseSpecies, eras, extraSpecies] = await Promise.all([getJson(manifest.species), getJson(manifest.eras), Promise.all((manifest.speciesExtra ?? []).map(getJson))]);
  const speciesList = [...baseSpecies, ...extraSpecies.flat()];
  const tr = lang === 'ru' ? null : await loadTranslations(lang, manifest);
  const opt = (path, fallback) => (path ? getJson(path) : Promise.resolve(fallback));
  const [meters, patches, namesData, ocean, epitaphs, achievements, loreList] = await Promise.all([
    getJson(manifest.meters), getJson(manifest.patches), opt(manifest.names, null), opt(manifest.ocean, null), opt(manifest.epitaphs, []), opt(manifest.achievements, []), Promise.all([].concat(manifest.lore ?? []).map(getJson)).then((l) => l.flat()),
  ]);
  let names = namesData;
  if (tr) {
    applyTranslations({ speciesList, eras, epitaphs, achievements, ocean, loreList }, tr);
    if (tr.names) names = { ...names, ...tr.names };
  }

  // все файлы событий (и переводы) грузим параллельно: так игра стартует заметно быстрее
  const loaded = await Promise.all(manifest.events.map(async (file) => {
    const [list, evTr] = await Promise.all([
      getJson(file),
      tr ? getJsonOptional(`data/${lang}/events/${file.split('/').pop()}`) : null,
    ]);
    return { file, list, evTr };
  }));
  const events = {};
  for (const { file, list, evTr } of loaded) {
    for (const ev of list) {
      if (evTr?.[ev.id]) applyEventTranslation(ev, evTr[ev.id]);
      if (events[ev.id]) console.warn(`Повторный id события: ${ev.id} (${file})`);
      events[ev.id] = ev;
    }
  }

  const species = Object.fromEntries(speciesList.map((s) => [s.id, s]));
  applyPatches(events, patches);
  deriveMeterEffects(events, meters);
  validate(species, events, eras);
  const lore = Object.fromEntries(loreList.map((l) => [l.id, l]));
  return { species, events, eras, names, ocean, epitaphs, achievements, lore };
}

// ---- Переводы: data/<язык>/*.json накладываются на русские данные, id остаются теми же ----
async function loadTranslations(lang, manifest) {
  const get = (name) => getJsonOptional(`data/${lang}/${name}.json`);
  const [species, eras, epitaphs, achievements, ocean, names, lore0] = await Promise.all(['species', 'eras', 'epitaphs', 'achievements', 'ocean', 'names', 'lore'].map(get));
  const loreExtra = await Promise.all([].concat(manifest.lore ?? []).slice(1).map((f) => get(f.split('/').pop().replace('.json', ''))));
  const lore = Object.assign({}, lore0, ...loreExtra);
  // переводы дополнительных видов лежат рядом: data/<язык>/species-extra-*.json
  const extras = await Promise.all((manifest.speciesExtra ?? []).map((f) => get(f.split('/').pop().replace('.json', ''))));
  return { species: Object.assign({}, species, ...extras), eras, epitaphs, achievements, ocean, names, lore };
}

export function applyTranslations({ speciesList, eras, epitaphs, achievements, ocean, loreList = [] }, tr) {
  for (const l of loreList) Object.assign(l, tr.lore?.[l.id] ?? {});
  for (const s of speciesList) {
    const t = tr.species?.[s.id];
    if (!t) continue;
    if (t.name) s.name = t.name;
    for (const r of s.regions ?? []) {
      const rt = t.regions?.[r.id];
      if (rt?.name) r.name = rt.name;
      if (rt?.desc) r.desc = rt.desc;
    }
  }
  for (const e of eras) Object.assign(e, tr.eras?.[e.id] ?? {});
  for (const e of epitaphs) if (tr.epitaphs?.[e.id]) e.text = tr.epitaphs[e.id];
  for (const a of achievements) Object.assign(a, tr.achievements?.[a.id] ?? {});
  for (const st of ocean?.states ?? []) Object.assign(st, tr.ocean?.[st.id] ?? {});
}

/** tr = { title?, text, choices: [{ label, outcome: { text, die }, outcomes: [{ text, die }] }] }: по порядку, как в русском событии. */
export function applyEventTranslation(ev, tr) {
  if (tr.title) ev.title = tr.title;
  if (tr.text) ev.text = tr.text;
  const patch = (o, t) => {
    if (!o || !t) return;
    if (t.text) o.text = t.text;
    if (t.die && o.effects?.die) o.effects.die.label = t.die;
  };
  (tr.choices ?? []).forEach((tc, i) => {
    const ch = ev.choices?.[i];
    if (!ch || !tc) return;
    if (tc.label) ch.label = tc.label;
    patch(ch.outcome, tc.outcome);
    (tc.outcomes ?? []).forEach((t, j) => patch(ch.outcomes?.[j], t));
  });
}

/** Правки к событиям из data/event-patches.json: when объединяется, остальные поля заменяются. */
export function applyPatches(events, patches) {
  for (const [id, patch] of Object.entries(patches)) {
    if (id.startsWith('_')) continue;
    const ev = events[id];
    if (!ev) { console.warn(`event-patches: нет события "${id}"`); continue; }
    for (const [k, v] of Object.entries(patch)) {
      ev[k] = k === 'when' ? { ...(ev.when ?? {}), ...v } : v;
    }
  }
}

/**
 * Шкалы из флагов: если у исхода нет явных изменений шкал, они выводятся по таблице data/meters.json
 * (например, флаг fat даёт +2 к силам). Так не нужно размечать каждый из сотен исходов вручную.
 */
export function deriveMeterEffects(events, meters) {
  for (const ev of Object.values(events)) {
    for (const ch of ev.choices ?? []) {
      for (const o of ch.outcomes ?? (ch.outcome ? [ch.outcome] : [])) {
        const fx = (o.effects ??= {});
        const stats = (fx.stats ??= {});
        if (METERS.some((m) => m in stats)) continue;
        for (const flag of fx.setFlags ?? []) {
          for (const [m, v] of Object.entries(meters.flagDeltas[flag] ?? {})) stats[m] = (stats[m] ?? 0) + v;
        }
        if ((stats.offspring ?? 0) > 0) {
          for (const [m, v] of Object.entries(meters.offspringDelta ?? {})) stats[m] = (stats[m] ?? 0) + v;
        }
        for (const m of METERS) if (stats[m] === 0) delete stats[m];
        if (!Object.keys(stats).length) delete fx.stats;
      }
    }
  }
}

// Мягкая проверка: ловит опечатки в id, тегах, регионах и флагах, не роняя игру.
export function validate(species, events, eras) {
  const regionIds = new Set(Object.values(species).flatMap((s) => (s.regions ?? []).map((r) => r.id)));
  const knownTags = new Set(Object.values(species).flatMap((s) => [...(s.tags ?? []), ...(s.regions ?? []).flatMap((r) => r.tags ?? [])]));
  const setFlags = new Set();
  const usedFlags = [];
  for (const ev of Object.values(events)) {
    for (const ch of ev.choices ?? []) {
      for (const o of ch.outcomes ?? (ch.outcome ? [ch.outcome] : [])) {
        for (const f of o.effects?.setFlags ?? []) setFlags.add(f);
        for (const b of [].concat(o.effects?.bond ?? [])) { if (b.add) setFlags.add(`had_${b.add}`); if (b.lose) setFlags.add(`lost_${b.lose}`); }
        if (o.effects?.die && !o.effects.die.label) console.warn(`Событие ${ev.id}: у смерти нет label`);
      }
      for (const f of ch.when?.flags?.require ?? []) usedFlags.push([ev.id, f]);
    }
    for (const f of ev.when?.flags?.require ?? []) usedFlags.push([ev.id, f]);
    for (const [k, list] of Object.entries(ev.when?.tags ?? {})) {
      for (const t of list) if (!knownTags.has(t)) console.warn(`Событие ${ev.id}: неизвестный тег "${t}" (${k})`);
    }
    for (const r of [...(ev.when?.regions ?? []), ...(ev.when?.notRegions ?? [])]) {
      if (!regionIds.has(r)) console.warn(`Событие ${ev.id}: неизвестный регион "${r}"`);
    }
  }
  for (const [evId, f] of usedFlags) {
    if (!setFlags.has(f)) console.warn(`Событие ${evId}: флаг "${f}" требуется, но нигде не ставится`);
  }

  for (const ev of Object.values(events)) {
    for (const s of ev.when?.species ?? []) {
      if (!species[s]) console.warn(`Событие ${ev.id}: неизвестный вид "${s}"`);
    }
    for (const ch of ev.choices ?? []) {
      const outs = ch.outcomes ?? (ch.outcome ? [ch.outcome] : []);
      if (!outs.length) console.warn(`Событие ${ev.id}: у выбора "${ch.label}" нет исходов`);
      for (const o of outs) {
        for (const sc of o.effects?.schedule ?? []) {
          if (!events[sc.event]) console.warn(`Событие ${ev.id}: schedule ссылается на несуществующее "${sc.event}"`);
        }
      }
    }
  }
  if (!eras.length) console.warn('Нет эпох: data/eras.json пуст');
}
