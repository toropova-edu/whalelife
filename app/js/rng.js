// Детерминированный ГСЧ (mulberry32). Одно и то же зерно даёт ту же жизнь.
// Зерно показывается на итоговом экране, чтобы жизнь можно было повторить или разобрать.

export function newSeed() {
  return (Math.random() * 2 ** 32) >>> 0;
}

export function createRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    seed,
    next,
    /** Внутреннее состояние: нужно, чтобы продолжить жизнь после перезагрузки страницы. */
    getState: () => a,
    setState: (s) => { a = s >>> 0; },
    /** целое в [min, max] включительно */
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    /** выбор по весам: weight(item) -> число >= 0 */
    weighted(items, weight = () => 1) {
      const ws = items.map((it) => Math.max(0, weight(it)));
      const total = ws.reduce((s, w) => s + w, 0);
      if (total <= 0) return items[0];
      let r = next() * total;
      for (let i = 0; i < items.length; i++) {
        r -= ws[i];
        if (r < 0) return items[i];
      }
      return items[items.length - 1];
    },
  };
}
