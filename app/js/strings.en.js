// English interface strings. Same keys as strings.js; anything missing falls back to Russian.

import { registerLang, STR } from './strings.js';

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

registerLang('en', {
  langSwitch: 'Русский',
  yearMark: (y) => `${y}`,
  choicesLabel: 'Choices',
  notesLabel: 'What changed',
  meterAria: (m, v) => `${STR.meters[m]}: ${v} of 10`,
  historyTail: (when, sex, years, offspring, cause) => `${when}, ${sex}, ${years}, offspring: ${offspring}. ${cause}`,
  cardPlaceholder: 'SUMMARY CARD',
  artMissing: 'Art slots:',
  bootError: (msg) => `Startup error: ${msg}`,

  gameTitle: 'Life of the Whale',
  tagline: 'Live one whale’s life from the first breath to the last',
  livesLived: (n) => `Lives lived: ${n}`,

  begin: 'Be born',
  chooseOwn: 'Choose who to be',
  myLives: 'My lives',
  back: 'Back',
  resume: 'Continue life',
  resumeInfo: (name, years) => `${name}, ${years}`,
  resumeConfirm: 'Start a new life? The current one will be lost.',

  voice: 'Voice',
  voiceHint: 'Listen to this species’ voice (key S)',
  voiceBirthHint: 'Press S to hear this species’ voice',

  artToggleShow: 'View the art without the interface',
  artToggleHide: 'Bring the interface back',

  stages: { calf: 'Calf', juvenile: 'Youth', adult: 'Prime', elder: 'Old age' },

  meters: { strength: 'Strength', bonds: 'Bonds', experience: 'Experience' },
  meterHints: {
    strength: 'Health and a full belly. The higher it is, the lower the chance of dying and the easier it is to have offspring.',
    bonds: 'Ties to the pod, family and kin. They help you in trouble.',
    experience: 'Knowledge of places, habits and dangers. Experience helps you avoid death.',
  },
  vitalsLabel: 'Condition',
  familyLabel: 'Nearby',
  roles: { mother: 'mother', friend: 'friend', mate: 'mate', rival: 'rival', calf: 'calf' },

  achievementsTitle: 'Achievements',
  achievementsCount: (n, total) => `Earned: ${n} of ${total}`,
  newAchievements: (n) => (n === 1 ? 'New achievement' : `New achievements: ${n}`),

  meterChange: (m, d) => `${STR.meters[m]} ${d > 0 ? '+' : '−'}${Math.abs(d)}`,

  eyebrowWhere: 'Where and when',
  chooseRegionTitle: 'Where to be born?',
  chooseEraTitle: 'When to be born?',
  anyRegion: 'Wherever',
  anyEra: 'Whenever',
  born: (region, year) => (region ? `${region}, ${year}` : `${year}`),
  lifeYears: (from, to) => `${from}–${to}`,
  eraRange: (a, b) => `${a}–${b}`,

  eyebrowEvent: 'Event',
  eyebrowOutcome: 'What happened',
  eyebrowBirth: 'You were born',
  eyebrowChoose: 'Choice',
  eyebrowAtlas: 'Atlas',
  eyebrowSummary: 'Life summary',
  youChose: (label) => `You chose: “${label}”`,
  passed: (years) => `Time passed: ${years}`,

  chooseSpeciesTitle: 'Who to be?',
  chooseSexTitle: (name) => `${name}: female or male?`,
  randomPick: 'Random',

  groups: {
    baleen: 'Baleen whales',
    deep: 'Sperm and beaked whales',
    dolphin: 'Dolphins',
    other: 'Porpoises, river and polar',
  },

  historyTitle: 'My lives',
  collection: (n, total) => `Species discovered: ${n} of ${total}`,
  unknownSpecies: '???',
  noLives: 'You have not lived any lives yet.',
  lifeLine: (name, sex, years, offspring) => `${name}, ${sex}, ${years}, offspring: ${offspring}`,
  clearHistory: 'Clear history',
  clearConfirm: 'Delete the whole life history? This cannot be undone.',
  lifeCause: (c) => `End: ${c}`,

  sex: { female: 'female', male: 'male' },
  startLife: 'Begin life',
  next: 'Next',
  keyHint: 'Enter',

  age: (y) => STR.years(y),
  years: (n) => plural(n, 'year', 'years'),

  summaryLines: {
    species: 'Species',
    sex: 'Sex',
    where: 'Where',
    years: 'Years of life',
    lived: 'Lived',
    offspring: 'Offspring',
    cause: 'How it ended',
    seed: 'Life seed',
  },
  causes: {
    old_age: 'old age',
    unknown: 'unknown',
  },
  newLife: 'Be born again',
  share: 'Copy summary',
  shared: 'Copied',
  saveImage: 'Save image',
  imageBusy: 'Preparing image…',
  imageDone: 'Image saved',
  imageFailed: 'Could not make the image',
  cardCaption: (years, offspring) => `${years} · offspring: ${offspring}`,

  offspringGained: (n) => (n === 1 ? 'A calf was born' : `More offspring: +${n}`),
  flagNotes: {
    scarred: 'You were left with a scar',
    expecting: 'You are expecting a calf',
    entangled: 'You are tangled in gear',
    hearing_loss: 'Your hearing got worse',
    decompression: 'Your body aches after the ascent',
    oil_lungs: 'Breathing has become hard',
    mercury: 'Mercury has built up in your body',
    known_to_watchers: 'People have noticed you',
    known_to_researchers: 'You were added to a catalog',
    rescued_by_humans: 'People rescued you',
    saved_a_friend: 'You saved one of your kin',
    protector: 'You defended the others',
    grieving: 'You are grieving',
    found_new_grounds: 'You found a new place',
    found_a_voice: 'You heard an answer',
    displaced: 'You had to move away',
    matriarch: 'You became the leader',
    hope_for_the_species: 'There is hope for the species',
    passed_on_knowledge: 'You passed on what you know',
    song_recorded: 'Your song was recorded',
  },
});
