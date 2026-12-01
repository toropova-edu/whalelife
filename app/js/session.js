// Автосохранение текущей жизни в localStorage: можно закрыть вкладку и вернуться.
// Сохраняется состояние жизни и состояние ГСЧ, поэтому продолжение идёт ровно так же, как шло бы без перерыва.

import { lifeTags } from './engine.js';

const KEY = 'whalelife.session.v2';

export function save(life, rng) {
  try {
    const { species, tags, ...rest } = life; // вид и теги восстанавливаются из данных
    localStorage.setItem(KEY, JSON.stringify({ speciesId: species.id, rngState: rng.getState(), life: rest, at: Date.now() }));
  } catch {
    // хранилище недоступно: игра работает без продолжения
  }
}

/** Восстановить сохранённую жизнь: { life, rngState } или null, если сохранения нет или оно устарело. */
export function load(content) {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    const species = raw && content.species[raw.speciesId];
    if (!raw?.life || !species) return null;
    const region = (species.regions ?? []).find((r) => r.id === raw.life.regionId) ?? null;
    const life = { memory: {}, family: [], ocean: 'normal', biomeId: region?.biome ?? null, lore: [], podLore: [], legacy: [], pod: species.pod ? { kind: species.pod.kind, standing: 5, rep: 0, role: 'member' } : null, ...raw.life, species, tags: lifeTags(species, region) };
    if (life.ended) return null;
    return { life, rngState: raw.rngState };
  } catch {
    return null;
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem('whalelife.session.v1'); // сохранение прошлой версии: после обновления шкал оно несовместимо
  } catch {
    // хранилище недоступно
  }
}
