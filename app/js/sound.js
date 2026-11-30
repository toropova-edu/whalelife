// Голос вида: короткая запись, которая включается только по нажатию клавиши S или кнопки «Голос».
// Звук никогда не включается сам. Записи: assets/audio/ (авторы и лицензии в CREDITS.md).

import { srcOf, has } from './assets.js';

let speciesId = null;
let audio = null;
const listeners = new Set();

export const hasVoice = (id) => has(`audio/${id}`);
export const onChange = (fn) => listeners.add(fn);
const notify = () => listeners.forEach((fn) => fn(isPlaying()));

export function isPlaying() {
  return Boolean(audio && !audio.paused);
}

export function setSpecies(id) {
  if (id === speciesId) return;
  stop();
  speciesId = id;
  audio = null;
  notify();
}

export function stop() {
  if (audio) { audio.pause(); audio.currentTime = 0; }
  notify();
}

/** Включить голос текущего вида, а если он уже звучит, выключить. Возвращает false, если записи нет. */
export function toggle() {
  if (!speciesId || !hasVoice(speciesId)) return false;
  if (isPlaying()) { stop(); return true; }
  if (!audio) {
    audio = new Audio(srcOf(`audio/${speciesId}`));
    audio.volume = 0.7;
    audio.addEventListener('ended', notify);
  }
  audio.currentTime = 0;
  audio.play().then(notify).catch(() => notify());
  return true;
}
