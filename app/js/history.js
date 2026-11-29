// История прожитых жизней в localStorage. Игра нигде не хранит ничего, кроме этого списка.

const KEY = 'whalelife.history.v1';

export function all() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

export function add(summary) {
  const list = all();
  list.push({ ...summary, at: Date.now() });
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // хранилище недоступно: игра работает без истории
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // хранилище недоступно
  }
}

/** Виды, которыми игрок уже жил: Set из id. */
export function speciesSeen() {
  return new Set(all().map((l) => l.speciesId));
}
