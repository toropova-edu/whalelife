// Экраны. Каждый экран: фон-слот + разметка. Оформление в css/app.css («полевой атлас»).
// Здесь только структура, доступность (фокус, клавиши) и небольшие подсказки: что изменилось после выбора.

import { slot, has } from './assets.js';
import { STR } from './strings.js';
import { yearOf } from './engine.js';

const $app = document.getElementById('app');
const $bg = document.getElementById('bg');
const $stage = document.getElementById('stage');
const $hud = document.getElementById('hud');
const $toggle = document.getElementById('art-toggle');

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CHOICES_DELAY = reduceMotion ? 0 : 280; // ложные нажатия: выборы появляются чуть позже текста

const ATTR_KEYS = new Set(['role', 'tabindex']);

export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'onclick') node.addEventListener('click', v);
    else if (k.startsWith('data-') || k.startsWith('aria-') || ATTR_KEYS.has(k)) node.setAttribute(k, v);
    else node[k] = v;
  }
  node.append(...children.flat().filter((c) => c != null));
  return node;
}

// ---- Мелкие кирпичики ----
const eyebrow = (text) => el('p', { class: 'eyebrow' }, text);
const rule = () => el('div', { class: 'rule', 'aria-hidden': 'true' });

// Шкалы жизни: три полоски по десять делений
const METER_ORDER = ['strength', 'bonds', 'experience'];
function vitals(life) {
  return el('div', { class: 'vitals', role: 'group', 'aria-label': STR.vitalsLabel },
    METER_ORDER.map((m) => {
      const v = life.stats[m];
      return el('div', { class: `vital vital--${m}`, title: STR.meterHints[m] },
        el('span', { class: 'vital__label' }, STR.meters[m]),
        el('span', { class: 'vital__bar', role: 'img', 'aria-label': `${STR.meters[m]}: ${v} из 10` },
          Array.from({ length: 10 }, (_, i) => el('i', { class: i < v ? 'is-on' : '' })),
        ),
      );
    }),
  );
}

function button(label, { primary = false, quiet = false, onclick, hint, data = {} } = {}) {
  const attrs = { type: 'button', class: `btn${primary ? ' btn--primary' : ''}${quiet ? ' btn--quiet' : ''}`, onclick };
  if (primary) attrs['data-primary'] = '';
  for (const [k, v] of Object.entries(data)) attrs[`data-${k}`] = v;
  return el('button', attrs, label, hint && !quiet ? el('span', { class: 'btn__hint', 'aria-hidden': 'true' }, hint) : null);
}

// ---- Кнопка «Арт»: прячет интерфейс, чтобы рассмотреть иллюстрацию ----
export function initArtToggle() {
  $toggle.replaceChildren(slot('ui/eye', { kind: 'icon' }));
  const sync = () => {
    const on = $app.classList.contains('is-art-only');
    const text = on ? STR.artToggleHide : STR.artToggleShow;
    $toggle.setAttribute('aria-label', text);
    $toggle.setAttribute('aria-pressed', String(on));
    $toggle.title = text;
  };
  $toggle.addEventListener('click', () => {
    $app.classList.toggle('is-art-only');
    sync();
  });
  sync();
}

// ---- Клавиши: 1–9 выбирают вариант, Enter жмёт главную кнопку ----
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  const screen = $stage.firstElementChild;
  if (!screen || $app.classList.contains('is-art-only')) return;
  if (/^[1-9]$/.test(e.key)) {
    const box = screen.querySelector('.choices');
    if (box?.classList.contains('is-pending')) return;
    const target = screen.querySelectorAll('.choice')[Number(e.key) - 1];
    if (target) { e.preventDefault(); target.click(); }
  } else if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
    const main = screen.querySelector('[data-primary]');
    if (main) { e.preventDefault(); main.click(); }
  }
});

// ---- Фон: плавная смена слотов ----
let currentBgId = null;
function setBackground(id) {
  if (id === currentBgId) return;
  currentBgId = id;
  const layer = el('div', { class: 'bg-layer' }, slot(id, { kind: 'bg', label: 'ФОН' }));
  $bg.append(layer);
  requestAnimationFrame(() => layer.classList.add('is-on'));
  const old = [...$bg.children].filter((c) => c !== layer);
  setTimeout(() => old.forEach((c) => c.remove()), 700);
}

// ---- Показ экрана ----
function show(screen, { bg, screenId }) {
  setBackground(bg);
  $app.dataset.screen = screenId;
  screen.classList.add('screen');
  screen.setAttribute('tabindex', '-1');
  $stage.replaceChildren(screen);
  requestAnimationFrame(() => {
    screen.classList.add('is-on');
    screen.focus({ preventScroll: true }); // следующий Tab попадёт на первую кнопку экрана
  });
}

// ---- Верхняя полоса ----
const STAGE_ORDER = ['calf', 'juvenile', 'adult', 'elder'];

export function setHud(life) {
  $app.classList.toggle('has-hud', Boolean(life));
  if (!life) { $hud.hidden = true; return; }
  $hud.hidden = false;
  const now = STAGE_ORDER.indexOf(life.stage);
  const portrait = slot(`species/${life.species.id}/portrait`, { kind: 'thumb', label: '' });
  portrait.classList.add('hud__portrait');
  $hud.replaceChildren(
    portrait,
    el('span', { class: 'hud__name' }, life.species.name),
    el('ol', { class: 'stages', 'aria-label': STR.stages[life.stage] },
      STAGE_ORDER.map((s, i) =>
        el('li', { class: i < now ? 'is-done' : i === now ? 'is-now' : '', 'aria-current': i === now ? 'step' : null, title: STR.stages[s] },
          el('span', { class: 'stages__dot', 'aria-hidden': 'true' }),
          el('span', { class: 'stages__label' }, STR.stages[s]),
        ),
      ),
    ),
    el('span', { class: 'hud__age' }, STR.age(life.age)),
  );
}

// ---- Заставка ----
export function titleScreen({ livesLived, resume, onBegin, onChoose, onHistory, onResume }) {
  const actions = resume
    ? [
        button(STR.resume, { primary: true, onclick: onResume, hint: STR.keyHint }),
        button(STR.begin, { onclick: onBegin }),
        button(STR.chooseOwn, { onclick: onChoose }),
      ]
    : [
        button(STR.begin, { primary: true, onclick: onBegin, hint: STR.keyHint }),
        button(STR.chooseOwn, { onclick: onChoose }),
      ];
  if (livesLived) actions.push(button(STR.myLives, { quiet: true, onclick: onHistory }));

  show(
    el('section', { class: 'title-screen', 'data-screen': 'title' },
      el('div', { class: 'title-screen__head' },
        el('h1', { class: 'title-screen__name' }, STR.gameTitle),
        el('p', { class: 'title-screen__tag' }, STR.tagline),
      ),
      el('div', { class: 'title-screen__foot' },
        resume ? el('p', { class: 'title-screen__resume' }, STR.resumeInfo(resume.name, STR.years(resume.age))) : null,
        el('div', { class: 'actions actions--stack' }, actions),
        livesLived ? el('p', { class: 'title-screen__count' }, STR.livesLived(livesLived)) : null,
      ),
    ),
    { bg: 'bg/title', screenId: 'title' },
  );
}

// ---- Рождение ----
export function birthScreen({ species, sex, region, era, birthYear, onStart }) {
  show(
    el('section', { class: 'panel birth', 'data-screen': 'birth' },
      eyebrow(STR.eyebrowBirth),
      // Спрайт, если он есть; иначе портрет.
      has(`species/${species.id}/idle`)
        ? slot(`species/${species.id}/idle`, { kind: 'sprite' })
        : slot(`species/${species.id}/portrait`, { kind: 'portrait', label: species.name }),
      el('h2', { class: 'birth__name' }, species.name),
      el('p', { class: 'latin' }, species.latin),
      el('p', { class: 'birth__sex' }, slot(`ui/${sex}`, { kind: 'icon' }), STR.sex[sex]),
      el('div', { class: 'birth__where' },
        el('p', { class: 'birth__place' }, STR.born(region?.name, birthYear)),
        era ? el('p', { class: 'birth__era' }, era.name) : null,
        region?.desc ? el('p', { class: 'birth__desc' }, region.desc) : null,
      ),
      rule(),
      el('div', { class: 'actions' }, button(STR.startLife, { primary: true, onclick: onStart, hint: STR.keyHint })),
    ),
    { bg: 'bg/birth', screenId: 'birth' },
  );
}

// ---- Событие ----
export function eventScreen({ life, event, choices, onChoose }) {
  setHud(life);
  const box = el('div', { class: 'choices is-pending', role: 'group', 'aria-label': 'Варианты' },
    choices.map((c, i) =>
      el('button', { type: 'button', class: 'choice', onclick: () => onChoose(c.index) },
        el('span', { class: 'choice__key', 'aria-hidden': 'true' }, String(i + 1)),
        el('span', { class: 'choice__label' }, c.label),
      ),
    ),
  );
  setTimeout(() => box.classList.remove('is-pending'), CHOICES_DELAY);

  show(
    el('section', { class: 'panel', 'data-screen': 'event', 'data-event': event.id },
      eyebrow(`${event.title ?? STR.eyebrowEvent} · ${yearOf(life)} г.`),
      vitals(life),
      el('p', { class: 'lead' }, event.text),
      rule(),
      box,
    ),
    { bg: event.art ?? `bg/stage/${life.stage}`, screenId: 'event' },
  );
}

// ---- Исход выбора ----
export function outcomeScreen({ life, event, choiceLabel, outcome, years, notes = [], onNext }) {
  setHud(life);
  show(
    el('section', { class: 'panel', 'data-screen': 'outcome', 'data-event': event.id },
      eyebrow(years ? `${STR.eyebrowOutcome} · ${STR.passed(STR.years(years))} · ${yearOf(life)} г.` : STR.eyebrowOutcome),
      choiceLabel ? el('p', { class: 'quote' }, STR.youChose(choiceLabel)) : null,
      el('p', { class: 'lead' }, outcome.text),
      notes.length
        ? el('ul', { class: 'notes', 'aria-label': 'Что изменилось' }, notes.map((n) => el('li', { class: `note${n.plus ? ' note--plus' : ''}${n.minus ? ' note--minus' : ''}` }, n.text)))
        : null,
      vitals(life),
      rule(),
      el('div', { class: 'actions' }, button(STR.next, { primary: true, onclick: onNext, hint: STR.keyHint })),
    ),
    { bg: outcome.art ?? event.art ?? `bg/stage/${life.stage}`, screenId: 'outcome' },
  );
}

// ---- Итог ----
export function summaryScreen({ life, summary, onNewLife, onSaveImage, cardImage }) {
  setHud(null);
  const L = STR.summaryLines;
  const cause = summary.causeLabel ?? STR.causes[summary.cause] ?? summary.cause;
  const rows = [
    [L.species, life.species.name],
    [L.sex, STR.sex[life.sex]],
    life.regionName ? [L.where, life.regionName] : null,
    [L.years, STR.lifeYears(summary.birthYear, summary.birthYear + summary.years)],
    [L.lived, STR.years(summary.years)],
    [L.offspring, String(summary.offspring)],
    [L.cause, cause],
  ].filter(Boolean);

  const shareBtn = button(STR.share, { quiet: true });
  shareBtn.addEventListener('click', async () => {
    const payload = `${STR.gameTitle}\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n${L.seed}: ${summary.seed}`;
    try {
      await navigator.clipboard.writeText(payload);
      shareBtn.textContent = STR.shared;
    } catch {
      // буфер недоступен: ничего не делаем
    }
  });

  const imageBtn = button(STR.saveImage, { data: { action: 'save-image' } });
  imageBtn.addEventListener('click', async () => {
    imageBtn.disabled = true;
    imageBtn.textContent = STR.imageBusy;
    try {
      await onSaveImage();
      imageBtn.textContent = STR.imageDone;
    } catch (err) {
      console.error(err);
      imageBtn.textContent = STR.imageFailed;
    } finally {
      imageBtn.disabled = false;
    }
  });

  // Слот карточки сначала показывает пустую рамку, затем готовую карточку (ту же, что сохранится в файл).
  const cardSlot = slot(`summary/card/${life.species.id}`, { kind: 'card', label: 'КАРТОЧКА ИТОГА' });
  cardImage?.then(({ url }) => {
    cardSlot.classList.remove('slot--ph');
    cardSlot.replaceChildren(el('img', { src: url, alt: `${life.species.name}, ${STR.sex[life.sex]}, ${STR.years(summary.years)}` }));
  }).catch(() => {}); // не получилось: остаётся рамка

  show(
    el('section', { class: 'panel summary', 'data-screen': 'summary' },
      eyebrow(STR.eyebrowSummary),
      cardSlot,
      el('dl', { class: 'ledger' },
        rows.map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v))),
      ),
      el('p', { class: 'seed' }, `${L.seed}: ${summary.seed}`),
      el('div', { class: 'actions' }, button(STR.newLife, { primary: true, onclick: onNewLife, hint: STR.keyHint }), imageBtn, shareBtn),
    ),
    { bg: 'bg/summary', screenId: 'summary' },
  );
}

// ---- Виды: группы и карточки ----
function groupOf(s) {
  const t = s.tags ?? [];
  return t.includes('baleen') ? 'baleen' : t.includes('deep') ? 'deep' : t.includes('dolphin') ? 'dolphin' : 'other';
}

function speciesCard(s, { seen = true, onclick } = {}) {
  const inner = [
    slot(`species/${s.id}/portrait`, { kind: 'thumb', label: '' }),
    el('span', { class: 'species-card__name' }, seen ? s.name : STR.unknownSpecies),
    seen ? el('span', { class: 'species-card__latin' }, s.latin) : null,
  ];
  const cls = `species-card${seen ? ' is-seen' : ' is-unseen'}`;
  return onclick
    ? el('button', { type: 'button', class: cls, 'data-species': s.id, onclick }, inner)
    : el('div', { class: cls, 'data-species': s.id }, inner);
}

function speciesGroups(list, makeCard) {
  const order = ['baleen', 'deep', 'dolphin', 'other'];
  return el('div', { class: 'species-groups' },
    order.map((g) => {
      const items = list.filter((s) => groupOf(s) === g);
      return items.length
        ? el('section', { class: 'group' },
            el('h3', { class: 'group__title' }, STR.groups[g]),
            el('div', { class: 'species-grid' }, items.map(makeCard)),
          )
        : null;
    }),
  );
}

// ---- Выбор вида ----
export function chooseSpeciesScreen({ species, onPick, onRandom, onBack }) {
  show(
    el('section', { class: 'panel', 'data-screen': 'choose-species' },
      eyebrow(STR.eyebrowChoose),
      el('h2', { class: 'heading' }, STR.chooseSpeciesTitle),
      speciesGroups(species, (s) => speciesCard(s, { onclick: () => onPick(s) })),
      rule(),
      el('div', { class: 'actions' }, button(STR.randomPick, { onclick: onRandom }), button(STR.back, { quiet: true, onclick: onBack })),
    ),
    { bg: 'bg/birth', screenId: 'choose-species' },
  );
}

// ---- Выбор пола ----
export function chooseSexScreen({ species, onPick, onBack }) {
  show(
    el('section', { class: 'panel birth', 'data-screen': 'choose-sex' },
      eyebrow(STR.eyebrowChoose),
      slot(`species/${species.id}/portrait`, { kind: 'portrait', label: species.name }),
      el('h2', { class: 'birth__name' }, species.name),
      el('p', { class: 'latin' }, species.latin),
      rule(),
      el('div', { class: 'actions' },
        species.sexes.map((sex) =>
          button([slot(`ui/${sex}`, { kind: 'icon' }), STR.sex[sex]], { onclick: () => onPick(sex), data: { sex } }),
        ),
        button(STR.back, { quiet: true, onclick: onBack }),
      ),
    ),
    { bg: 'bg/birth', screenId: 'choose-sex' },
  );
}

// ---- Мои жизни ----
export function historyScreen({ lives, species, onBack, onClear }) {
  const all = Object.values(species);
  const seen = new Set(lives.map((l) => l.speciesId));
  const recent = [...lives].reverse().slice(0, 50);

  show(
    el('section', { class: 'panel', 'data-screen': 'history' },
      eyebrow(STR.eyebrowAtlas),
      el('h2', { class: 'heading' }, STR.historyTitle),
      el('p', { class: 'lead' }, STR.collection(seen.size, all.length)),
      speciesGroups(all, (s) => speciesCard(s, { seen: seen.has(s.id) })),
      lives.length
        ? el('ul', { class: 'history__list' },
            recent.map((l) => {
              const sp = species[l.speciesId];
              const cause = l.causeLabel ?? STR.causes[l.cause] ?? l.cause;
              const when = l.birthYear ? ` (${l.regionName ? l.regionName + ', ' : ''}${STR.lifeYears(l.birthYear, l.birthYear + l.years)})` : '';
              return el('li', {}, el('b', {}, sp?.name ?? l.speciesId), `${when}, ${STR.sex[l.sex]}, ${STR.years(l.years)}, потомков: ${l.offspring}. ${STR.lifeCause(cause)}`);
            }),
          )
        : el('p', { class: 'lead' }, STR.noLives),
      rule(),
      el('div', { class: 'actions' },
        button(STR.back, { primary: true, onclick: onBack }),
        lives.length ? button(STR.clearHistory, { quiet: true, onclick: onClear }) : null,
      ),
    ),
    { bg: 'bg/summary', screenId: 'history' },
  );
}

// ---- Выбор региона ----
export function chooseRegionScreen({ species, onPick, onRandom, onBack }) {
  show(
    el('section', { class: 'panel', 'data-screen': 'choose-region' },
      eyebrow(STR.eyebrowWhere),
      el('h2', { class: 'heading' }, STR.chooseRegionTitle),
      el('p', { class: 'latin' }, species.name),
      el('div', { class: 'options' },
        species.regions.map((r) =>
          el('button', { type: 'button', class: 'option', 'data-region': r.id, onclick: () => onPick(r) },
            el('span', { class: 'option__name' }, r.name),
            r.desc ? el('span', { class: 'option__desc' }, r.desc) : null,
          ),
        ),
      ),
      rule(),
      el('div', { class: 'actions' }, button(STR.anyRegion, { onclick: onRandom }), button(STR.back, { quiet: true, onclick: onBack })),
    ),
    { bg: 'bg/birth', screenId: 'choose-region' },
  );
}

// ---- Выбор эпохи ----
export function chooseEraScreen({ eras, onPick, onRandom, onBack }) {
  show(
    el('section', { class: 'panel', 'data-screen': 'choose-era' },
      eyebrow(STR.eyebrowWhere),
      el('h2', { class: 'heading' }, STR.chooseEraTitle),
      el('div', { class: 'options' },
        eras.map((e) =>
          el('button', { type: 'button', class: 'option', 'data-era': e.id, onclick: () => onPick(e) },
            el('span', { class: 'option__name' }, `${e.name} · ${STR.eraRange(e.years[0], e.years[1])}`),
            el('span', { class: 'option__desc' }, e.desc),
          ),
        ),
      ),
      rule(),
      el('div', { class: 'actions' }, button(STR.anyEra, { onclick: onRandom }), button(STR.back, { quiet: true, onclick: onBack })),
    ),
    { bg: 'bg/birth', screenId: 'choose-era' },
  );
}
