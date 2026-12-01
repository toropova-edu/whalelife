// Итог жизни: эпитафии и достижения. Условия описаны в данных (data/epitaphs.json, data/achievements.json)
// и проверяются по итогу жизни (summary) и истории прошлых жизней.
//
// Поля условий (все необязательные, все должны совпасть):
//   cause / notCause: [id причин], species: [id], sex: [..], regions: [..], tags: { any, all, none }
//   born / died / lived / offspring: { min, max }, ratio: { min, max } (прожито / предполагаемый срок)
//   meters: { strength: { min, max } ... }, flags: { require, forbid }
//   hadRoles / lostRoles: ['friend', 'mate', 'calf'...] — были ли такие близкие и потеряны ли
//   podRole: [роли в стае], podStanding: { min, max }, lore: { min } (число знаний), legacy: { min } (передано дальше)
//   erasSpanned: { min }: сколько эпох охватила жизнь
//   collection: { min } (видов в коллекции), causes: { min } (разных причин конца), lives: { min } (жизней всего)

const inRange = (v, r) => !r || ((r.min == null || v >= r.min) && (r.max == null || v <= r.max));

export function match(s, c = {}, ctx = {}) {
  if (c.cause && !c.cause.includes(s.cause)) return false;
  if (c.notCause && c.notCause.includes(s.cause)) return false;
  if (c.species && !c.species.includes(s.speciesId)) return false;
  if (c.sex && !c.sex.includes(s.sex)) return false;
  if (c.regions && !c.regions.includes(s.regionId)) return false;
  if (c.tags) {
    const has = (t) => (s.tags ?? []).includes(t);
    if (c.tags.any && !c.tags.any.some(has)) return false;
    if (c.tags.all && !c.tags.all.every(has)) return false;
    if ((c.tags.none ?? []).some(has)) return false;
  }
  if (!inRange(s.birthYear, c.born)) return false;
  if (!inRange(s.birthYear + s.years, c.died)) return false;
  if (!inRange(s.years, c.lived)) return false;
  if (!inRange(s.offspring, c.offspring)) return false;
  if (c.ratio && !inRange(s.years / Math.max(1, s.lifespan ?? s.years), c.ratio)) return false;
  for (const [m, r] of Object.entries(c.meters ?? {})) if (!inRange(s.meters?.[m] ?? 0, r)) return false;
  if (c.flags) {
    const f = new Set(s.flags ?? []);
    if ((c.flags.require ?? []).some((x) => !f.has(x))) return false;
    if ((c.flags.forbid ?? []).some((x) => f.has(x))) return false;
  }
  const fam = s.family ?? [];
  if ((c.hadRoles ?? []).some((r) => !fam.some((f) => f.role === r))) return false;
  if ((c.lostRoles ?? []).some((r) => !fam.some((f) => f.role === r && !f.alive))) return false;
  if (c.podRole && !c.podRole.includes(s.podRole)) return false;
  if (c.podStanding && !inRange(s.podStanding ?? 0, c.podStanding)) return false;
  if (c.lore && !inRange((s.lore ?? []).length, c.lore)) return false;
  if (c.legacy && !inRange((s.legacy ?? []).length, c.legacy)) return false;
  if (c.erasSpanned) {
    const eras = ctx.eras ?? [];
    const a = s.birthYear, b = s.birthYear + s.years;
    const n = eras.filter((e) => e.years[0] <= b && e.years[1] >= a).length;
    if (!inRange(n, c.erasSpanned)) return false;
  }
  const hist = ctx.history ?? [];
  if (c.collection && !inRange(new Set([...hist.map((l) => l.speciesId), s.speciesId]).size, c.collection)) return false;
  if (c.causes && !inRange(new Set([...hist.map((l) => l.cause), s.cause]).size, c.causes)) return false;
  if (c.lives && !inRange(hist.length + 1, c.lives)) return false;
  return true;
}

/** Эпитафия: подходящая с наибольшим priority (при равенстве выбирает по зерну жизни, чтобы повтор жизни давал тот же текст). */
export function epitaphFor(summary, epitaphs, ctx) {
  const fit = epitaphs.filter((e) => match(summary, e.when, ctx));
  if (!fit.length) return null;
  const top = Math.max(...fit.map((e) => e.priority ?? 0));
  const best = fit.filter((e) => (e.priority ?? 0) === top);
  return best[(summary.seed >>> 0) % best.length];
}

/** Достижения, которые заслужены этой жизнью. */
export function earned(summary, achievements, ctx) {
  return achievements.filter((a) => match(summary, a.when, ctx));
}
