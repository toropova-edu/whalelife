// Реестр арта. Весь визуал в игре запрашивается через slot(id).
// Пока файла нет, показывается серая болванка с подписью id.
// Когда арт готов, достаточно прописать путь в assets/manifest.json (код менять не нужно).
//
// Формат записи в manifest.json:
//   "bg/title": "assets/bg/title.webp"                                   // картинка
//   "species/humpback/idle": { "src": "assets/sprites/humpback_idle.png",
//                               "frames": 8, "fps": 6 }                   // спрайтлист: кадры в одну строку слева направо
//
// Соглашение об id (слоты по видам лежат под species/<id>/...):
//   bg/title, bg/birth, bg/stage/<calf|juvenile|adult|elder>, bg/event/<eventId>, bg/summary
//   species/<id>/portrait, species/<id>/idle
//   summary/card/<id>
//   ui/<name>

let manifest = {};
const requested = new Set();

export async function load() {
  try {
    const res = await fetch('assets/manifest.json');
    if (res.ok) manifest = await res.json();
  } catch {
    // нет манифеста: остаются одни болванки
  }
}

/**
 * Элемент-слот под арт.
 * kind: 'bg' | 'portrait' | 'card' | 'icon' | 'sprite' (влияет только на размер болванки)
 */
export function slot(id, { kind = 'bg', label } = {}) {
  requested.add(id);
  const entry = manifest[id];
  const el = document.createElement('div');
  el.dataset.artId = id;

  if (entry && typeof entry === 'object' && entry.frames > 1) {
    el.className = `slot slot--${kind} slot--sprite`;
    el.style.backgroundImage = `url("${entry.src}")`;
    el.style.setProperty('--frames', entry.frames);
    el.style.setProperty('--dur', `${entry.frames / (entry.fps ?? 8)}s`);
    if (entry.w && entry.h) {
      el.style.aspectRatio = `${entry.w} / ${entry.h}`; // пропорции одного кадра
      el.style.width = `min(100%, ${entry.w}px)`;
    }
    return el;
  }

  const src = typeof entry === 'string' ? entry : entry?.src;
  if (src) {
    el.className = `slot slot--${kind}`;
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.onerror = () => placeholder(el, id, label); // путь есть, файла нет: остаёмся на болванке
    el.append(img);
    return el;
  }

  placeholder(el, id, label, kind);
  return el;
}

function placeholder(el, id, label, kind) {
  el.className = `slot slot--${kind ?? el.className.match(/slot--(\w+)/)?.[1] ?? 'bg'} slot--ph`;
  el.replaceChildren(document.createTextNode(label ? `${label}\n${id}` : id));
  el.style.whiteSpace = 'pre-line';
}

/** Путь к файлу арта для слота (или null). Нужен там, где арт рисуется на canvas. */
export function srcOf(id) {
  const entry = manifest[id];
  return typeof entry === 'string' ? entry : entry?.src ?? null;
}

/** Есть ли для слота настоящий арт (запись в манифесте). */
export function has(id) {
  return Boolean(manifest[id]);
}

/** Записать id как «желаемые» (запрошенные), даже если арта для них нет: нужно для списка художнику. */
export function noteWanted(ids) { for (const id of ids) requested.add(id); }

/** Все id, которые игра успела запросить. Нужно, чтобы собрать список арта для художника. */
export function requestedSlots() {
  return [...requested].sort();
}
