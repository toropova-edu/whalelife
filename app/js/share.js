// Картинка с итогом жизни для шаринга. Рисуется на canvas из арта игры:
// рамка карточки (summary/card/<вид>), портрет вида и текст. Всё оформление берётся из манифеста арта,
// так что при замене арта картинка меняется сама.

import { srcOf } from './assets.js';
import { STR } from './strings.js';

const WIDTH = 1080;

// Геометрия окна и текстовой плашки в рамке card.png (770×1054): доли от размеров рамки.
// Если рамку перерисуют, поправить эти числа.
const WINDOW = { cx: 0.5, cy: 0.375, r: 0.39 };
const BAND = { x: 0.1, y: 0.725, w: 0.8, h: 0.19 };

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`не загрузилось: ${src}`));
    img.src = src;
  });
}

async function tryLoad(id) {
  const src = srcOf(id);
  if (!src) return null;
  try {
    return await loadImage(src);
  } catch {
    return null;
  }
}

function wrap(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Рисует карточку итога и возвращает PNG-blob. */
export async function renderCard({ species, sex, summary }) {
  // Шрифты для canvas должны быть загружены до рисования, иначе подставится запасной.
  await Promise.all([
    document.fonts.load('60px Marmelad', species.name),
    document.fonts.load('500 38px "Alegreya Sans"', 'Aa Аа'),
    document.fonts.load('italic 34px "Alegreya Sans"', 'Aa Аа'),
    document.fonts.load('700 26px "Alegreya Sans"', 'Aa Аа'),
  ]).catch(() => {});
  const [card, portrait] = await Promise.all([tryLoad(`summary/card/${species.id}`), tryLoad(`species/${species.id}/portrait`)]);

  const k = card ? WIDTH / card.naturalWidth : 1;
  const height = card ? Math.round(card.naturalHeight * k) : Math.round(WIDTH * 1.37);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Фон: рамка карточки или ровная заливка, если арта ещё нет.
  if (card) ctx.drawImage(card, 0, 0, WIDTH, height);
  else {
    ctx.fillStyle = '#e8e8e8';
    ctx.fillRect(0, 0, WIDTH, height);
  }

  // Портрет в круглом окне.
  const cx = WINDOW.cx * WIDTH;
  const cy = WINDOW.cy * height;
  const r = WINDOW.r * WIDTH;
  if (portrait) {
    const maxW = r * 2 * 0.86;
    const maxH = r * 2 * 0.62;
    const scale = Math.min(maxW / portrait.naturalWidth, maxH / portrait.naturalHeight);
    const w = portrait.naturalWidth * scale;
    const h = portrait.naturalHeight * scale;
    ctx.drawImage(portrait, cx - w / 2, cy - h / 2, w, h);
  } else {
    ctx.fillStyle = '#555';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(species.name, cx, cy);
  }

  // Текст в нижней плашке.
  const bx = BAND.x * WIDTH;
  const by = BAND.y * height;
  const bw = BAND.w * WIDTH;
  const bh = BAND.h * height;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#1B2A49';

  let y = by + bh * 0.22;
  // Название: подбираем размер, чтобы длинные («Северо-Атлантический гладкий кит») помещались в одну строку.
  let nameSize = 60;
  ctx.font = `${nameSize}px Marmelad, "Trebuchet MS", sans-serif`;
  while (nameSize > 36 && ctx.measureText(species.name).width > bw) {
    nameSize -= 4;
    ctx.font = `${nameSize}px Marmelad, "Trebuchet MS", sans-serif`;
  }
  for (const line of wrap(ctx, species.name, bw)) {
    ctx.fillText(line, WIDTH / 2, y);
    y += nameSize + 4;
  }

  ctx.font = '500 38px "Alegreya Sans", "Trebuchet MS", sans-serif';
  ctx.fillText(`${STR.sex[sex]}, ${STR.cardCaption(STR.years(summary.years), summary.offspring)}`, WIDTH / 2, y + 8);
  y += 56;

  const cause = summary.causeLabel ?? STR.causes[summary.cause] ?? summary.cause;
  ctx.font = 'italic 34px "Alegreya Sans", "Trebuchet MS", sans-serif';
  for (const line of wrap(ctx, cause, bw)) {
    ctx.fillText(line, WIDTH / 2, y + 8);
    y += 40;
  }

  ctx.font = '700 26px "Alegreya Sans", "Trebuchet MS", sans-serif';
  ctx.fillStyle = '#1E6573';
  ctx.fillText(`${STR.gameTitle} · ${summary.seed}`, WIDTH / 2, by + bh - 12);

  // JPEG: карточка с фактурой бумаги в PNG весит несколько мегабайт, а в JPEG около полумегабайта.
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('canvas.toBlob'))), 'image/jpeg', 0.92));
}

/** Отдаёт картинку пользователю: системное меню «Поделиться» (мобильные), иначе скачивание файла. */
export async function deliverCard(blob, filename) {
  const file = new File([blob], filename, { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: STR.gameTitle });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // пользователь закрыл меню
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
