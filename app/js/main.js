// Точка входа: связывает данные, движок и экраны.
// Поток: заставка -> [выбор вида и пола] -> рождение -> [событие -> исход]* -> итог -> заставка.
// Из заставки также доступны «Мои жизни» и «Продолжить жизнь» (автосохранение).
//
// Параметры URL для отладки:
//   ?seed=123            повторить жизнь с тем же зерном (только для первой жизни)
//   ?species=humpback    принудительно вид при случайном рождении
//   ?sex=male            принудительно пол при случайном рождении
//   ?debug=1             список запрошенных слотов арта внизу экрана

import { loadContent } from './content.js';
import { createRng, newSeed } from './rng.js';
import * as engine from './engine.js';
import * as assets from './assets.js';
import * as history from './history.js';
import * as session from './session.js';
import * as ui from './ui.js';
import { renderCard, deliverCard } from './share.js';
import * as achievements from './achievements.js';
import { epitaphFor, earned } from './meta.js';
import { STR, setLang } from './strings.js';
import './strings.en.js';

const params = new URLSearchParams(location.search);
let content;

const LANG_KEY = 'whalelife.lang';
const startLang = () => params.get('lang') ?? localStorage.getItem(LANG_KEY) ?? (navigator.language?.startsWith('ru') ? 'ru' : 'en');

async function loadLang(lang) {
  setLang(lang);
  content = await loadContent(lang);
  engine.setTextHelpers({ names: content.names?.names, roleWords: content.names?.roleWords, years: (n) => STR.years(n) });
  try { localStorage.setItem(LANG_KEY, STR.langCode); } catch { /* хранилище недоступно */ }
}

async function switchLang() {
  await loadLang(STR.langCode === 'ru' ? 'en' : 'ru');
  toTitle();
}

async function boot() {
  await loadLang(startLang());
  await assets.load();
  ui.initArtToggle();
  if (params.has('debug')) startDebugPanel();
  toTitle();
}

// ---- Заставка и боковые экраны ----

function toTitle() {
  ui.setHud(null);
  const saved = session.load(content);
  ui.titleScreen({
    livesLived: history.all().length,
    resume: saved ? { name: saved.life.species.name, age: saved.life.age } : null,
    onBegin: () => confirmNewLife(saved, () => startLife()),
    onChoose: () => confirmNewLife(saved, toChooseSpecies),
    onHistory: toHistory,
    onAchievements: toAchievements,
    onLang: switchLang,
    achievementsCount: Object.keys(achievements.all()).length,
    onResume: () => resumeLife(saved),
  });
}

/** Начало новой жизни стирает автосохранение: спрашиваем, если оно есть. */
function confirmNewLife(saved, proceed) {
  if (saved && !confirm(STR.resumeConfirm)) return;
  proceed();
}

function toChooseSpecies() {
  ui.chooseSpeciesScreen({
    species: Object.values(content.species),
    onPick: toChooseSex,
    onRandom: () => startLife(),
    onBack: toTitle,
  });
}

function toChooseSex(species) {
  ui.chooseSexScreen({
    species,
    onPick: (sex) => (species.regions?.length > 1 ? toChooseRegion(species, sex) : toChooseEra(species, sex, species.regions?.[0]?.id ?? null)),
    onBack: toChooseSpecies,
  });
}

// Дальше по цепочке: вид -> пол -> регион (если их несколько) -> эпоха -> рождение.
function toChooseRegion(species, sex) {
  ui.chooseRegionScreen({
    species,
    onPick: (region) => toChooseEra(species, sex, region.id),
    onRandom: () => toChooseEra(species, sex, null),
    onBack: () => toChooseSex(species),
  });
}

function toChooseEra(species, sex, region) {
  ui.chooseEraScreen({
    eras: content.eras,
    onPick: (era) => startLife({ species: species.id, sex, region, era: era.id }),
    onRandom: () => startLife({ species: species.id, sex, region, era: null }),
    onBack: () => (species.regions?.length > 1 ? toChooseRegion(species, sex) : toChooseSex(species)),
  });
}

function toAchievements() {
  ui.achievementsScreen({ list: content.achievements, have: achievements.all(), onBack: toTitle });
}

function toHistory() {
  ui.historyScreen({
    lives: history.all(),
    species: content.species,
    onBack: toTitle,
    onClear: () => {
      if (confirm(STR.clearConfirm)) {
        history.clear();
        toTitle();
      }
    },
  });
}

// ---- Жизнь ----

let firstRun = true;
/** chosen = { species, sex }: ручной выбор. Без него вид и пол случайны (или заданы параметрами URL). */
function startLife(chosen) {
  // Зерно из URL работает только для первой жизни, дальше каждая новая жизнь случайна.
  const seedParam = firstRun && params.has('seed') ? Number(params.get('seed')) : null;
  firstRun = false;
  const rng = createRng(seedParam ?? newSeed());

  const forced = chosen ?? { species: params.get('species'), sex: params.get('sex'), region: params.get('region'), era: params.get('era') };
  const birth = engine.rollBirth(rng, content, forced);
  const life = engine.createLife(birth, rng);
  const era = eraOf(birth.birthYear);
  life.eraId = era?.id ?? null;

  session.save(life, rng);
  ui.birthScreen({ species: life.species, sex: life.sex, region: birth.region, era, birthYear: birth.birthYear, onStart: () => step(life, rng) });
}

const eraOf = (year) => content.eras.find((e) => year >= e.years[0] && year <= e.years[1]) ?? null;

function resumeLife(saved) {
  if (!saved) return toTitle();
  const rng = createRng(saved.life.seed);
  rng.setState(saved.rngState);
  step(saved.life, rng);
}

function step(life, rng) {
  const event = engine.nextEvent(life, content, rng);
  ui.eventScreen({
    life,
    event,
    ocean: content.ocean?.states.find((s) => s.id === life.ocean) ?? null,
    choices: engine.visibleChoices(life, event),
    onChoose: (i) => {
      const flagsBefore = new Set(Object.keys(life.flags));
      const offspringBefore = life.stats.offspring;
      const ageBefore = life.age;

      const outcome = engine.choose(life, event, i, rng);
      if (!life.ended) session.save(life, rng);

      ui.outcomeScreen({
        life,
        event,
        choiceLabel: event.choices[i].label,
        outcome,
        years: life.age - ageBefore,
        notes: notesFor(life, flagsBefore, offspringBefore, outcome.delta, outcome),
        onNext: () => (life.ended ? finish(life) : step(life, rng)),
      });
    },
  });
}

/** Подсказки под текстом исхода: что изменилось в жизни. */
function notesFor(life, flagsBefore, offspringBefore, delta = {}, extra = {}) {
  const notes = [];
  const gained = life.stats.offspring - offspringBefore;
  if (gained > 0) notes.push({ text: STR.offspringGained(gained), plus: true });
  for (const [m, d] of Object.entries(delta)) notes.push({ text: STR.meterChange(m, d), plus: d > 0, minus: d < 0 });
  const pd = extra.podDelta ?? {};
  if (pd.standing) notes.push({ text: STR.podChange(pd.standing), plus: pd.standing > 0, minus: pd.standing < 0 });
  if (pd.rep) notes.push({ text: STR.repChange(pd.rep), plus: pd.rep > 0, minus: pd.rep < 0 });
  if (pd.role && STR.roleBecame[pd.role]) notes.push({ text: STR.roleBecame[pd.role], plus: pd.role !== 'outcast', minus: pd.role === 'outcast' });
  const lname = (id) => content.lore?.[id]?.name ?? id;
  for (const id of extra.loreChange?.added ?? []) notes.push({ text: STR.loreGained(lname(id)), plus: true });
  for (const id of extra.loreChange?.shared ?? []) notes.push({ text: STR.loreShared(lname(id)), plus: true });
  for (const id of extra.loreChange?.lost ?? []) notes.push({ text: STR.loreLost(lname(id)), minus: true });
  for (const l of extra.lost ?? []) notes.push({ text: STR.lostNote(STR.roles[l.role] ?? l.role, l.name), minus: true });
  for (const flag of Object.keys(life.flags)) {
    if (flag === 'matriarch' && pd.role === 'leader') continue; // то же самое уже сказано про роль
    if (!flagsBefore.has(flag) && STR.flagNotes[flag]) notes.push({ text: STR.flagNotes[flag] });
  }
  return notes;
}

function finish(life) {
  const summary = engine.summarize(life);
  const ctx = { history: history.all(), eras: content.eras };
  const epitaph = epitaphFor(summary, content.epitaphs, ctx)?.text ?? null;
  const fresh = earned(summary, content.achievements, ctx).filter((a) => achievements.unlock([a.id]).length);
  summary.epitaph = epitaph;
  history.add(summary);
  session.clear();
  // Карточка рисуется один раз: показывается на экране и уходит в файл.
  const cardImage = renderCard({ species: life.species, sex: life.sex, summary }).then((blob) => ({ blob, url: URL.createObjectURL(blob) }));
  ui.summaryScreen({
    life,
    summary,
    epitaph,
    fresh,
    content,
    onNewLife: toTitle,
    cardImage,
    onSaveImage: async () => {
      const { blob } = await cardImage;
      await deliverCard(blob, `whalelife-${life.species.id}-${summary.seed}.jpg`);
    },
  });
}

// ---- Отладка: какие слоты арта запросила игра ----
function startDebugPanel() {
  const panel = document.createElement('pre');
  panel.id = 'debug-slots';
  document.body.append(panel);
  const render = () => { panel.textContent = [STR.artMissing, ...assets.requestedSlots()].join('\n'); };
  new MutationObserver(render).observe(document.getElementById('app'), { subtree: true, childList: true });
  render();
}

boot().catch((err) => {
  console.error(err);
  document.getElementById('stage').textContent = STR.bootError(err.message);
});
