// Все тексты интерфейса. Тексты событий лежат в data/events/*.json.

export const STR = {
  // служебное
  langCode: 'ru',
  langSwitch: 'English', // название языка, на который переключает кнопка
  yearMark: (y) => `${y} г.`,
  choicesLabel: 'Варианты',
  notesLabel: 'Что изменилось',
  meterAria: (m, v) => `${STR.meters[m]}: ${v} из 10`,
  historyTail: (when, sex, years, offspring, cause) => `${when}, ${sex}, ${years}, потомков: ${offspring}. ${cause}`,
  cardPlaceholder: 'КАРТОЧКА ИТОГА',
  artMissing: 'Слоты арта:',
  bootError: (msg) => `Ошибка запуска: ${msg}`,

  gameTitle: 'Life of the Whale',
  tagline: 'Проживите жизнь кита от первого вдоха до последнего',
  livesLived: (n) => `Прожито жизней: ${n}`,

  begin: 'Родиться',
  chooseOwn: 'Выбрать, кем родиться',
  myLives: 'Мои жизни',
  back: 'Назад',
  resume: 'Продолжить жизнь',
  resumeInfo: (name, years) => `${name}, ${years}`,
  resumeConfirm: 'Начать новую жизнь? Текущая будет потеряна.',

  voice: 'Голос',
  voiceBirthHint: 'Нажмите S, чтобы услышать голос этого вида',
  voiceHint: 'Послушать голос этого вида (клавиша S)',

  artToggleShow: 'Смотреть арт без интерфейса',
  artToggleHide: 'Вернуть интерфейс',

  // Вехи жизни (полоса сверху)
  stages: { calf: 'Детство', juvenile: 'Юность', adult: 'Зрелость', elder: 'Старость' },

  // Шкалы жизни
  meters: { strength: 'Силы', bonds: 'Связи', experience: 'Опыт' },
  meterHints: {
    strength: 'Здоровье и сытость. Чем выше, тем меньше шанс погибнуть и тем легче оставить потомство.',
    bonds: 'Связи со стаей, семьёй и сородичами. Они выручают в беде.',
    experience: 'Знание мест, повадок и опасностей. Опыт помогает избегать гибели.',
  },
  vitalsLabel: 'Состояние',
  familyLabel: 'Рядом',
  rememberLabel: 'Помнят',
  goneAt: (age) => `ушли, когда вам было ${age}`,
  roles: { mother: 'мать', friend: 'друг', mate: 'спутник', rival: 'соперник', calf: 'детёныш', sibling: 'брат или сестра', grandmother: 'бабушка', teacher: 'наставник', researcher: 'исследователи', fisher: 'рыбак', watcher: 'наблюдатели', ranger: 'смотритель' },
  podLabels: { matriline: 'Семья', unit: 'Группа', herd: 'Стадо', fission: 'Стая', band: 'Стая' },
  podRoles: { member: 'участник', leader: 'вожак', ally: 'союзник', outcast: 'изгнанник', elder: 'старейшина' },
  podStanding: (n) => `положение ${n} из 10`,
  podStandingHint: 'Как вас ценят в стае. Чем выше, тем чаще вас выручают и тем больше вам доверяют.',
  podRep: (r) => (r > 0 ? 'репутация: добрая' : 'репутация: суровая'),
  podChange: (d) => `Положение в стае ${d > 0 ? '+' : '\u2212'}${Math.abs(d)}`,
  repChange: (d) => `Репутация ${d > 0 ? '+' : '\u2212'}${Math.abs(d)}`,
  roleBecame: { leader: 'Вы стали вожаком', outcast: 'Вас изгнали из стаи', ally: 'У вас появились союзники', member: 'Вы вернулись в стаю', elder: 'Вас считают старейшиной' },
  loreGained: (n) => `Вы узнали: ${n}`,
  loreLost: (n) => `Утрачено знание: ${n}`,
  loreShared: (n) => `Передано дальше: ${n}`,
  lostNote: (role, name) => `${role}${name ? ' ' + name : ''}: больше нет рядом`,

  achievementsTitle: 'Достижения',
  achievementsCount: (n, total) => `Получено: ${n} из ${total}`,
  newAchievements: (n) => (n === 1 ? 'Новое достижение' : `Новые достижения: ${n}`),
  meterChange: (m, d) => `${STR.meters[m]} ${d > 0 ? '+' : '−'}${Math.abs(d)}`,

  // Где и когда
  eyebrowWhere: 'Где и когда',
  chooseRegionTitle: 'Где родиться?',
  chooseEraTitle: 'Когда родиться?',
  anyRegion: 'Где придётся',
  anyEra: 'Когда придётся',
  born: (region, year) => (region ? `${region}, ${year} год` : `${year} год`),
  lifeYears: (from, to) => `${from}–${to}`,
  eraRange: (a, b) => `${a}–${b}`,

  eyebrowEvent: 'Событие',
  eyebrowOutcome: 'Что случилось',
  eyebrowBirth: 'Вы родились',
  eyebrowChoose: 'Выбор',
  eyebrowAtlas: 'Атлас',
  eyebrowSummary: 'Итог жизни',
  youChose: (label) => `Вы выбрали: «${label}»`,
  passed: (years) => `Прошло: ${years}`,

  chooseSpeciesTitle: 'Кем родиться?',
  chooseSexTitle: (name) => `${name}: самка или самец?`,
  randomPick: 'Случайно',

  groups: {
    baleen: 'Усатые киты',
    deep: 'Кашалоты и клюворылы',
    dolphin: 'Дельфины',
    other: 'Свиньи, речные и полярные',
  },

  historyTitle: 'Мои жизни',
  collection: (n, total) => `Открыто видов: ${n} из ${total}`,
  unknownSpecies: '???',
  noLives: 'Вы ещё не прожили ни одной жизни.',
  lifeLine: (name, sex, years, offspring) => `${name}, ${sex}, ${years}, потомков: ${offspring}`,
  clearHistory: 'Очистить историю',
  clearConfirm: 'Удалить всю историю жизней? Это нельзя отменить.',
  lifeCause: (c) => `Конец: ${c}`,

  sex: { female: 'самка', male: 'самец' },
  startLife: 'Начать жизнь',
  next: 'Дальше',
  keyHint: 'Enter',

  age: (y) => STR.years(y),
  years: (n) => {
    const m10 = n % 10, m100 = n % 100;
    const w = m10 === 1 && m100 !== 11 ? 'год' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'года' : 'лет';
    return `${n} ${w}`;
  },

  summaryLines: {
    species: 'Вид',
    sex: 'Пол',
    where: 'Где',
    years: 'Годы жизни',
    lived: 'Прожито',
    offspring: 'Потомков',
    cause: 'Причина конца',
    seed: 'Зерно жизни',
    pod: 'Место в стае',
    lore: 'Знания',
    legacy: 'Передано дальше',
  },
  causes: {
    old_age: 'старость',
    unknown: 'неизвестна',
  },
  newLife: 'Родиться снова',
  share: 'Скопировать итог',
  shared: 'Скопировано',
  saveImage: 'Сохранить картинку',
  imageBusy: 'Готовлю картинку…',
  imageDone: 'Картинка сохранена',
  imageFailed: 'Не получилось сделать картинку',
  cardCaption: (years, offspring) => `${years} · потомков: ${offspring}`,

  // Подсказки после выбора: что изменилось (по флагам, которые поставил исход)
  offspringGained: (n) => (n === 1 ? 'Появился потомок' : `Потомков стало больше: +${n}`),
  flagNotes: {
    scarred: 'Остался шрам',
    expecting: 'Вы ждёте детёныша',
    entangled: 'Вы запутались в снасти',
    hearing_loss: 'Слух стал хуже',
    decompression: 'Тело болит после подъёма',
    oil_lungs: 'Дыхание стало тяжёлым',
    mercury: 'В теле накопилась ртуть',
    known_to_watchers: 'О вас узнали люди',
    known_to_researchers: 'Вас занесли в каталог',
    rescued_by_humans: 'Вас спасли люди',
    saved_a_friend: 'Вы спасли сородича',
    protector: 'Вы защитили других',
    grieving: 'Вы горюете',
    found_new_grounds: 'Вы нашли новое место',
    found_a_voice: 'Вы услышали ответ',
    displaced: 'Пришлось сменить место',
    matriarch: 'Вы стали вожаком',
    hope_for_the_species: 'Для вида появилась надежда',
    passed_on_knowledge: 'Вы передали знания',
    song_recorded: 'Вашу песню записали',
  },
};

/** Тексты на других языках: словарь с теми же ключами. Подменяет значения прямо в STR (импорты остаются рабочими). */
const DICTS = { ru: null };
const RU = { ...STR };
export function registerLang(code, dict) { DICTS[code] = dict; }
export function setLang(code) {
  const dict = DICTS[code];
  for (const k of Object.keys(STR)) delete STR[k];
  Object.assign(STR, RU, dict ?? {});
  STR.langCode = dict ? code : 'ru';
  document.documentElement.lang = STR.langCode;
}
