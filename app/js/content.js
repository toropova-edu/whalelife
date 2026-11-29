// Загрузка данных игры: виды (с регионами), эпохи, события, правила шкал и правки событий. Всё в data/ и описывается JSON.

import { METERS } from './engine.js';

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Не удалось загрузить ${url}: ${res.status}`);
  return res.json();
}

export async function loadContent() {
  const manifest = await getJson('data/manifest.json');
  const speciesList = await getJson(manifest.species);
  const eras = await getJson(manifest.eras);
  const meters = await getJson(manifest.meters);
  const patches = await getJson(manifest.patches);

  const events = {};
  for (const file of manifest.events) {
    const list = await getJson(file);
    for (const ev of list) {
      if (events[ev.id]) console.warn(`Повторный id события: ${ev.id} (${file})`);
      events[ev.id] = ev;
    }
  }

  const species = Object.fromEntries(speciesList.map((s) => [s.id, s]));
  applyPatches(events, patches);
  deriveMeterEffects(events, meters);
  validate(species, events, eras);
  return { species, events, eras };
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
