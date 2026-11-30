// Полученные достижения в localStorage: { id: время получения }.

const KEY = 'whalelife.achievements.v1';

export function all() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

/** Записать достижения; возвращает те, что получены впервые. */
export function unlock(ids) {
  const have = all();
  const fresh = ids.filter((id) => !have[id]);
  for (const id of fresh) have[id] = Date.now();
  if (fresh.length) {
    try { localStorage.setItem(KEY, JSON.stringify(have)); } catch { /* хранилище недоступно */ }
  }
  return fresh;
}

export function clear() {
  try { localStorage.removeItem(KEY); } catch { /* хранилище недоступно */ }
}
