// Движок жизни. Не знает ничего про экран: только состояние, события, выборы.
//
// Жизнь = цепочка событий. Каждое событие:
//   - выбирается из пула по условиям (вид, регион, год, теги, пол, этап, флаги, счётчики) и весам;
//   - показывает текст и 1+ выборов (выбор может быть скрыт условием);
//   - у выбора один исход или несколько с весами (скрытый рандом);
//   - исход меняет флаги, счётчики, шкалы, время, может запланировать событие или закончить жизнь.
//
// Шкалы (0–10): strength (силы), bonds (связи со стаей и сородичами), experience (опыт).
// Они не просто показатель: от них зависят шансы исходов (см. outcomeWeight).

import { createRng } from './rng.js';

export const STAGES = ['calf', 'juvenile', 'adult', 'elder'];
export const METERS = ['strength', 'bonds', 'experience'];

// ---- Тексты, зависящие от языка и данных: имена, слова-замены, склонение лет ----
// Настраивается из main.js после загрузки данных (так движок не знает про язык).
let HELPERS = {
  names: ['Луч', 'Шрам', 'Пена', 'Прилив', 'Эхо', 'Вихрь', 'Янтарь', 'Тень', 'Звон', 'Север'],
  roleWords: { mother: 'мать', friend: 'знакомый', mate: 'спутник', rival: 'соперник', calf: 'детёныш' },
  years: (n) => String(n),
};
export function setTextHelpers(h) { HELPERS = { ...HELPERS, ...h }; }

// ---- Состояние океана: меняется по годам и зависит от эпохи ----
let OCEAN = null; // { states: [...], byEra: { eraId: { stateId: вес } } }

/** Состояние океана в данном году. Один и тот же год в одной жизни всегда даёт одно и то же. */
export function oceanOf(life, content) {
  const cfg = content.ocean;
  if (!cfg) return 'normal';
  const year = yearOf(life);
  const era = content.eras.find((e) => year >= e.years[0] && year <= e.years[1]) ?? content.eras[content.eras.length - 1];
  const weights = cfg.byEra[era.id] ?? cfg.byEra.default ?? {};
  const rng = createRng((life.seed * 2654435761 + year * 40503) >>> 0);
  const ids = cfg.states.map((s) => s.id);
  return rng.weighted(ids, (id) => weights[id] ?? (id === 'normal' ? 1 : 0));
}

/** Подстановка в тексты: {mother} {friend} {mate} {rival} {calf} и {ago:флаг} (сколько лет назад). */
export function fill(life, text) {
  if (!text || !text.includes('{')) return text;
  return text.replace(/\{(\w+)(?::(\w+))?\}/g, (m, key, arg) => {
    if (key === 'ago') {
      const at = life.memory?.[arg];
      return at == null ? m : HELPERS.years(Math.max(1, life.age - at));
    }
    const list = (life.family ?? []).filter((f) => f.role === key);
    const last = list[list.length - 1];
    return last ? last.name : HELPERS.roleWords[key] ?? m;
  });
}

// Роли-люди: знакомые, которые возвращаются (у них нет прозвища, и они не стареют по-китовьи)
export const HUMAN_ROLES = ['researcher', 'fisher', 'watcher', 'ranger'];
// Близкие, которые стареют и могут умереть сами
const MORTAL_ROLES = ['mother', 'friend', 'mate', 'rival', 'sibling', 'grandmother', 'teacher'];

/** Сколько лет близкому сейчас (age0 — возраст в момент знакомства, since — возраст игрока тогда). */
export const memberAge = (life, m) => (m.age0 ?? life.age) + (life.age - (m.since ?? 0));

const rangeOk = (v, r = {}) => (r.min == null || v >= r.min) && (r.max == null || v <= r.max);
const clampN = (v, a, b) => Math.max(a, Math.min(b, v));

/** Условия по стае: { role: [..], notRole: [..], standing: {min,max}, rep: {min,max}, kind: [..] } */
function podOk(life, c) {
  const p = life.pod;
  if (!p) return false;
  if (c.role && !c.role.includes(p.role)) return false;
  if (c.notRole && c.notRole.includes(p.role)) return false;
  if (c.kind && !c.kind.includes(p.kind)) return false;
  return rangeOk(p.standing, c.standing) && rangeOk(p.rep, c.rep);
}
/** Условия по знаниям: { require: [id], forbid: [id] } (знает сам или знает стая) */
function loreOk(life, c) {
  const has = (id) => (life.lore ?? []).includes(id) || (life.podLore ?? []).includes(id);
  return (c.require ?? []).every(has) && !(c.forbid ?? []).some(has);
}

/** Близкие стареют: за прошедшие годы кто-то может уйти. Возвращает тех, кто умер. */
function familyDeaths(life, from, to, rng) {
  const lost = [];
  const L = life.lifespan;
  for (const m of life.family) {
    if (!m.alive || !MORTAL_ROLES.includes(m.role)) continue;
    for (let t = from + 1; t <= to; t++) {
      if (t < 4) continue; // пока вы малыши, мать рядом
      const ma = (m.age0 ?? 0) + (t - (m.since ?? 0));
      const old = ma > 0.6 * L ? Math.pow((ma - 0.6 * L) / (0.5 * L), 2) * 0.3 : 0;
      if (rng.next() < (ma < 5 ? 0 : 0.006) + old) {
        m.alive = false; m.lostAt = t;
        life.flags[`lost_${m.role}`] = true;
        life.memory[`lost_${m.role}`] = t;
        life.queue.push({ event: `fam_loss_${m.role}`, due: from });
        lost.push(m);
        break;
      }
    }
  }
  return lost;
}

/** Живые близкие: роли, которые сейчас рядом. */
export const aliveRoles = (life) => new Set((life.family ?? []).filter((f) => f.alive).map((f) => f.role));

const CALF_UNTIL = 2; // лет детства рядом с матерью
const SPECIFIC_EVENT_CHANCE = 0.8; // шанс взять «настоящее» событие, а не проходной сезон
const METER_MAX = 10;

// ---- Рождение ----

/** Выбор вида, пола, региона и времени. forced = { species, sex, region, era } для отладки и ручного выбора. */
export function rollBirth(rng, content, forced = {}) {
  const all = Object.values(content.species);
  const species = (forced.species && content.species[forced.species]) || rng.pick(all);
  const sex = species.sexes.includes(forced.sex) ? forced.sex : rng.pick(species.sexes);

  const regions = species.regions ?? [];
  const region = regions.find((r) => r.id === forced.region) ?? (regions.length ? rng.weighted(regions, (r) => r.weight ?? 1) : null);

  const era = content.eras.find((e) => e.id === forced.era) ?? rng.weighted(content.eras, (e) => e.weight ?? 1);
  // у вымерших видов жизнь не должна начинаться после последних наблюдений (species.maxBirthYear)
  const lastYear = Math.max(era.years[0], Math.min(era.years[1], species.maxBirthYear ?? era.years[1]));
  const birthYear = rng.int(era.years[0], lastYear);

  return { species, sex, region, birthYear };
}

/** Теги жизни: теги вида плюс теги региона. По ним срабатывают общие события. */
export function lifeTags(species, region) {
  return [...(species.tags ?? []), ...(region?.tags ?? [])];
}

export function createLife({ species, sex, region = null, birthYear = 2000 }, rng) {
  const [lo, hi] = species.lifespan[sex] ?? species.lifespan.any;
  const tags = lifeTags(species, region);
  const matur = species.maturity[sex] ?? species.maturity.any;
  const mother = { role: 'mother', name: rng.pick(HELPERS.names), alive: true, since: 0, age0: rng.int(matur, Math.max(matur + 1, Math.round(((lo + hi) / 2) * 0.45))) };
  return {
    species,
    sex,
    seed: rng.seed,
    regionId: region?.id ?? null,
    regionName: region?.name ?? null,
    biomeId: region?.biome ?? null,
    birthYear,
    tags,
    age: 0,
    lifespan: rng.int(lo, hi),
    stage: 'calf',
    flags: {},
    memory: {}, // флаг -> возраст, в котором он поставлен (чтобы прошлое напоминало о себе)
    family: [mother], // близкие: { role, name, alive, since, age0, lostAt }
    pod: species.pod ? { kind: species.pod.kind, standing: 5, rep: 0, role: 'member' } : null, // стая: положение 0–10, репутация −5..5, роль
    lore: [], // знания, которыми владеете вы
    podLore: [], // знания, которые помнит стая
    legacy: [], // то, что вы передали дальше
    ocean: 'normal',
    stats: { offspring: 0, strength: 6, bonds: tags.includes('solitary') ? 2 : 4, experience: 0 },
    queue: [], // [{event, due}]
    seen: {}, // id события -> сколько раз показано
    lastAge: {}, // id события -> возраст последнего показа (для cooldown)
    log: [],
    ended: false,
    cause: null,
    causeLabel: null,
  };
}

export const yearOf = (life) => life.birthYear + life.age;

export function stageOf(life) {
  const maturity = life.species.maturity[life.sex] ?? life.species.maturity.any;
  if (life.age < CALF_UNTIL) return 'calf';
  if (life.age < maturity) return 'juvenile';
  if (life.age < life.lifespan * 0.8) return 'adult';
  return 'elder';
}

// ---- Условия ----

/** cond: { require: [флаги], forbid: [флаги] } */
function flagsOk(life, cond = {}) {
  const need = cond.require ?? [];
  const ban = cond.forbid ?? [];
  return need.every((f) => life.flags[f]) && !ban.some((f) => life.flags[f]);
}

/** cond: { ключ: { min, max } } по счётчикам и шкалам жизни */
function statsOk(life, cond = {}) {
  return Object.entries(cond).every(([k, r]) => {
    const v = life.stats[k] ?? 0;
    return (r.min == null || v >= r.min) && (r.max == null || v <= r.max);
  });
}

/** cond: { any: [теги], all: [теги], none: [теги] } по тегам жизни (вид + регион) */
function tagsOk(life, cond = {}) {
  const has = (t) => life.tags.includes(t);
  return (!cond.any || cond.any.some(has)) && (!cond.all || cond.all.every(has)) && !(cond.none ?? []).some(has);
}

const yearsOk = (year, r = {}) => (r.min == null || year >= r.min) && (r.max == null || year <= r.max);

function eligible(ev, life) {
  if (ev.queuedOnly) return false;
  if (ev.once && life.seen[ev.id]) return false;
  if (ev.cooldown && life.lastAge[ev.id] != null && life.age - life.lastAge[ev.id] < ev.cooldown) return false;
  const w = ev.when ?? {};
  if (w.species && !w.species.includes(life.species.id)) return false;
  if (w.regions && !w.regions.includes(life.regionId)) return false;
  if (w.notRegions && w.notRegions.includes(life.regionId)) return false;
  if (w.years && !yearsOk(yearOf(life), w.years)) return false;
  if (w.sex && !w.sex.includes(life.sex)) return false;
  if (w.stage && !w.stage.includes(life.stage)) return false;
  if (w.minAge != null && life.age < w.minAge) return false;
  if (w.maxAge != null && life.age > w.maxAge) return false;
  if (w.flags && !flagsOk(life, w.flags)) return false;
  if (w.stats && !statsOk(life, w.stats)) return false;
  if (w.tags && !tagsOk(life, w.tags)) return false;
  if (w.ocean && !w.ocean.includes(life.ocean)) return false;
  if (w.pod && !podOk(life, w.pod)) return false;
  if (w.lore && !loreOk(life, w.lore)) return false;
  if (w.lost && w.lost.some((r) => !life.family.some((f) => f.role === r && !f.alive))) return false;
  if (w.bonds) {
    const alive = aliveRoles(life);
    if ((w.bonds.require ?? []).some((r) => !alive.has(r))) return false;
    if ((w.bonds.forbid ?? []).some((r) => alive.has(r))) return false;
  }
  // since: «через N лет после...» по флагу (memory) или по прошлому показу события (lastAge)
  for (const s of w.since ?? []) {
    const at = s.flag ? life.memory[s.flag] : life.lastAge[s.event];
    if (at == null) return false;
    const passed = life.age - at;
    if ((s.min != null && passed < s.min) || (s.max != null && passed > s.max)) return false;
  }
  return true;
}

/** Выборы, которые сейчас доступны: [{ label, index }]. index — позиция в event.choices. */
export function visibleChoices(life, ev) {
  return ev.choices
    .map((c, index) => ({ c, index }))
    .filter(({ c }) => (!c.when?.flags || flagsOk(life, c.when.flags)) && (!c.when?.stats || statsOk(life, c.when.stats)) && (!c.when?.pod || podOk(life, c.when.pod)) && (!c.when?.lore || loreOk(life, c.when.lore)))
    .map(({ c, index }) => ({ label: fill(life, c.label), index }));
}

/** Событие с подставленными именами и датами (исходное в content не меняется). */
function render(life, ev) {
  return { ...ev, text: fill(life, ev.text) };
}

// ---- Выбор события ----

/** Следующее событие жизни: сначала запланированные, потом из пула. */
export function nextEvent(life, content, rng) {
  life.stage = stageOf(life);
  OCEAN = content.ocean ?? null;
  life.ocean = oceanOf(life, content);

  const dueIdx = life.queue.findIndex((q) => q.due <= life.age);
  if (dueIdx >= 0) {
    const [q] = life.queue.splice(dueIdx, 1);
    const ev = content.events[q.event];
    if (ev) return render(life, mark(life, ev));
  }

  const pool = Object.values(content.events).filter((ev) => eligible(ev, life));
  const specific = pool.filter((ev) => !ev.filler);
  const filler = pool.filter((ev) => ev.filler);
  // В детстве проходные сезоны не нужны: за два года должны успеть настоящие события.
  const preferSpecific = life.stage === 'calf' || rng.next() < SPECIFIC_EVENT_CHANCE || !filler.length;
  const from = specific.length && preferSpecific ? specific : filler;
  if (!from.length) throw new Error(`Нет подходящих событий (${life.species.id}, ${life.sex}, ${life.stage}, ${yearOf(life)}). Добавьте filler-событие.`);
  return render(life, mark(life, rng.weighted(from, (ev) => weightOf(ev, life))));
}

// weight может расти от флагов (weightIf) и меняться по годам (yearWeights)
function weightOf(ev, life) {
  let w = ev.weight ?? 1;
  for (const m of ev.weightIf ?? []) if (life.flags[m.flag]) w *= m.mult;
  const y = yearOf(life);
  for (const r of ev.yearWeights ?? []) if (yearsOk(y, r)) w *= r.mult;
  if (ev.oceanWeights?.[life.ocean]) w *= ev.oceanWeights[life.ocean];
  return w;
}

function mark(life, ev) {
  life.seen[ev.id] = (life.seen[ev.id] ?? 0) + 1;
  life.lastAge[ev.id] = life.age;
  return ev;
}

// ---- Как шкалы меняют шансы ----

const strengthRisk = (s) => (s >= 8 ? 0.6 : s >= 6 ? 0.85 : s >= 4 ? 1 : s >= 2 ? 1.5 : 2.2);
const strengthRepro = (s) => (s >= 8 ? 1.4 : s >= 6 ? 1.1 : s >= 4 ? 0.9 : s >= 2 ? 0.6 : 0.35);
const experienceRisk = (e) => 1 - 0.03 * e; // 10 опыта: на 30% меньше смертельных исходов
const bondsRisk = (b) => 1 - 0.025 * b; // 10 связей: на 25% меньше (стая и семья выручают в беде)

/** Во сколько раз шкалы и вид меняют вес смертельного исхода. */
export function dieMultiplier(life) {
  const s = life.stats;
  const podRisk = life.pod ? 1 - 0.02 * (life.pod.standing - 5) : 1; // в стае, где вас ценят, выручат чаще
  return (life.species.riskScale ?? 1) * strengthRisk(s.strength) * experienceRisk(s.experience) * bondsRisk(s.bonds) * podRisk;
}

function outcomeWeight(life, o) {
  let w = o.weight ?? 1;
  const fx = o.effects ?? {};
  if (fx.die && fx.die.cause !== 'peaceful') {
    w *= dieMultiplier(life);
    // голодные причины зависят от года: в тёплые годы корма меньше, в богатые больше
    const st = OCEAN?.states.find((s) => s.id === life.ocean);
    if (st?.hungerMult && OCEAN.hungerCauses.includes(fx.die.cause)) w *= st.hungerMult;
  }
  if ((fx.stats?.offspring ?? 0) > 0 || (fx.setFlags ?? []).includes('expecting')) w *= strengthRepro(life.stats.strength);
  return w;
}

const clampMeter = (v) => Math.max(0, Math.min(METER_MAX, v));

// ---- Выбор игрока ----

/**
 * Применить выбор. Возвращает показанный исход (копию с полем delta: что изменилось в шкалах).
 * Время сдвигается здесь же: после исхода жизнь уже «на следующем шаге».
 */
export function choose(life, ev, choiceIndex, rng) {
  const choice = ev.choices[choiceIndex];
  const outcomes = choice.outcomes ?? [choice.outcome];
  const outcome = rng.weighted(outcomes, (o) => outcomeWeight(life, o));
  const fx = outcome.effects ?? {};
  const ageBefore = life.age;
  const metersBefore = Object.fromEntries(METERS.map((m) => [m, life.stats[m]]));

  for (const f of fx.setFlags ?? []) {
    if (!life.flags[f]) life.memory[f] = ageBefore; // запоминаем, когда это случилось
    life.flags[f] = true;
  }
  for (const f of fx.clearFlags ?? []) delete life.flags[f];
  // близкие: bond: { add: 'friend' } | { lose: 'friend' } (можно списком)
  for (const b of [].concat(fx.bond ?? [])) {
    if (b.add) {
      const used = new Set(life.family.map((f) => f.name));
      const free = HELPERS.names.filter((n) => !used.has(n));
      const human = HUMAN_ROLES.includes(b.add);
      life.family.push({ role: b.add, name: human ? null : rng.pick(free.length ? free : HELPERS.names), alive: true, since: ageBefore, age0: human || b.add === 'calf' ? 0 : (b.age ?? Math.max(2, ageBefore + rng.int(-4, 6))) });
      life.flags[`had_${b.add}`] = true;
      life.memory[`had_${b.add}`] ??= ageBefore;
    }
    if (b.lose) {
      const target = [...life.family].reverse().find((f) => f.role === b.lose && f.alive);
      if (target) {
        target.alive = false;
        target.lostAt = ageBefore;
        life.flags[`lost_${b.lose}`] = true;
        life.memory[`lost_${b.lose}`] = ageBefore;
      }
    }
  }
  for (const [k, v] of Object.entries(fx.stats ?? {})) {
    life.stats[k] = (life.stats[k] ?? 0) + v;
    if (METERS.includes(k)) life.stats[k] = clampMeter(life.stats[k]);
  }
  // стая: положение, репутация, роль
  const podDelta = {};
  if (fx.pod && life.pod) {
    const p = life.pod, before = { ...p };
    if (fx.pod.standing) p.standing = clampN(p.standing + fx.pod.standing, 0, 10);
    if (fx.pod.rep) p.rep = clampN(p.rep + fx.pod.rep, -5, 5);
    if (fx.pod.role) p.role = fx.pod.role;
    if (p.standing !== before.standing) podDelta.standing = p.standing - before.standing;
    if (p.rep !== before.rep) podDelta.rep = p.rep - before.rep;
    if (p.role !== before.role) podDelta.role = p.role;
  }
  // знания: add — вы узнали, lose — утратили, share — передали стае (или дальше, если стаи нет)
  const loreChange = { added: [], lost: [], shared: [] };
  for (const id of fx.lore?.add ?? []) if (!life.lore.includes(id)) { life.lore.push(id); life.memory[`lore_${id}`] = ageBefore; loreChange.added.push(id); }
  for (const id of fx.lore?.lose ?? []) {
    const had = life.lore.includes(id) || life.podLore.includes(id);
    life.lore = life.lore.filter((x) => x !== id); life.podLore = life.podLore.filter((x) => x !== id);
    if (had) loreChange.lost.push(id);
  }
  for (const id of fx.lore?.share ?? []) {
    const list = life.pod ? life.podLore : life.legacy;
    if (!list.includes(id)) { list.push(id); loreChange.shared.push(id); }
  }
  const delta = {};
  for (const m of METERS) if (life.stats[m] !== metersBefore[m]) delta[m] = life.stats[m] - metersBefore[m];

  // timeScale: у долгожителей события реже, чтобы жизнь в 150 лет не требовала сотни кликов.
  // В детстве шаг не растягиваем, иначе детские события будут пропущены.
  const scale = life.stage === 'calf' ? 1 : (life.species.timeScale ?? 1);
  const years = Math.max(1, Math.round((fx.advance ?? ev.advance ?? 1) * scale));
  life.age += years;

  // inYears: число или [от, до] (случайное время: эхо прошлого приходит неожиданно)
  for (const s of fx.schedule ?? []) {
    const delay = Array.isArray(s.inYears) ? rng.int(s.inYears[0], s.inYears[1]) : s.inYears;
    life.queue.push({ event: s.event, due: ageBefore + delay });
  }

  life.log.push({ age: ageBefore, event: ev.id, choice: choice.label, outcome: outcome.id ?? null });

  if (fx.die) end(life, fx.die.cause ?? 'unknown', fx.die.label ?? null);
  else if (life.age >= life.lifespan) end(life, 'old_age', null);

  life.stage = stageOf(life);
  const lost = life.ended ? [] : familyDeaths(life, ageBefore, life.age, rng);
  if (!life.ended) naturalDrift(life, ageBefore, rng);
  return { ...outcome, text: fill(life, outcome.text), delta, podDelta, loreChange, lost: lost.map((m) => ({ role: m.role, name: m.name })) };
}

/** Естественный ход жизни: сытость тает, старость берёт своё, опыт копится с возрастом. Не показывается игроку. */
function naturalDrift(life, ageBefore, rng) {
  const s = life.stats;
  if (s.strength > 6 && rng.next() < 0.4) s.strength -= 1;
  else if (s.strength < 3 && rng.next() < 0.3) s.strength += 1;
  if (life.stage === 'elder' && rng.next() < 0.3) s.strength = Math.max(0, s.strength - 1);
  // состояние океана тихо двигает силы: тёплый год голоднее, богатый сытнее
  const st = OCEAN?.states.find((x) => x.id === life.ocean);
  if (st?.strengthShift && rng.next() < (st.shiftChance ?? 0.3)) s.strength = clampMeter(s.strength + st.strengthShift);
  const decades = Math.floor(life.age / 10) - Math.floor(ageBefore / 10);
  if (decades > 0) s.experience = clampMeter(s.experience + decades);
}

function end(life, cause, label) {
  life.ended = true;
  life.cause = cause;
  life.causeLabel = label;
  life.age = Math.min(life.age, life.lifespan);
}

/** Итог жизни для экрана сводки и истории. */
export function summarize(life) {
  return {
    speciesId: life.species.id,
    sex: life.sex,
    years: life.age,
    offspring: life.stats.offspring,
    cause: life.cause,
    causeLabel: life.causeLabel,
    seed: life.seed,
    lifespan: life.lifespan,
    tags: life.tags,
    flags: Object.keys(life.flags),
    family: life.family.map((f) => ({ role: f.role, name: f.name, alive: f.alive })),
    podRole: life.pod?.role ?? null,
    podStanding: life.pod?.standing ?? null,
    podKind: life.pod?.kind ?? null,
    lore: [...(life.lore ?? []), ...(life.podLore ?? [])],
    legacy: life.legacy ?? [],
    regionId: life.regionId,
    regionName: life.regionName,
    birthYear: life.birthYear,
    meters: Object.fromEntries(METERS.map((m) => [m, life.stats[m]])),
  };
}
