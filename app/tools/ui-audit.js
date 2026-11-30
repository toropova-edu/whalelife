// Автоматический обход интерфейса в браузере: проходит все экраны и жизнь до конца,
// ищет обрезанный контент, кнопки вне экрана, горизонтальную прокрутку и мелкие кнопки.
// Запуск: открыть игру (node serve.mjs), в консоли браузера:
//   const { audit } = await import('/tools/ui-audit.js'); console.log(await audit());
// Размер окна меняйте перед запуском (телефон, планшет, ноутбук).

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function audit({ lives = 1 } = {}) {
  window.confirm = () => true;
  const screen = () => document.getElementById('app').dataset.screen;
  const issues = [];
  const seen = [];

  const check = (name) => {
    const stage = document.getElementById('stage');
    const sc = stage.firstElementChild;
    if (!sc) { issues.push(`${name}: нет экрана`); return; }
    const cs = getComputedStyle(sc);
    const r = sc.getBoundingClientRect();
    const scrollable = sc.scrollHeight > sc.clientHeight + 3;
    if (scrollable && !['auto', 'scroll'].includes(cs.overflowY)) issues.push(`${name}: контент обрезан без прокрутки (${sc.scrollHeight} > ${sc.clientHeight})`);
    const prim = sc.querySelector('[data-primary]');
    if (prim) {
      const pr = prim.getBoundingClientRect();
      const inside = pr.bottom <= innerHeight + 1 && pr.top >= 0 && pr.bottom <= r.bottom + 1;
      if (!inside && !scrollable) issues.push(`${name}: главная кнопка вне экрана`);
    }
    if (document.documentElement.scrollWidth > innerWidth + 1) issues.push(`${name}: горизонтальная прокрутка страницы`);
    const wide = [...sc.querySelectorAll('*')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.right > innerWidth + 1 || b.left < -1); });
    if (wide.length) issues.push(`${name}: элементы за краем экрана: ${wide.slice(0, 3).map((e) => e.className || e.tagName).join(', ')}`);
    const small = [...sc.querySelectorAll('button')].filter((b) => { const q = b.getBoundingClientRect(); return q.height > 0 && q.height < 40; });
    if (small.length) issues.push(`${name}: кнопок ниже 40px: ${small.length}`);
    seen.push(name + (scrollable ? ' (прокрутка)' : ''));
  };

  const click = async (target, t = 800) => {
    const e = typeof target === 'string' ? document.querySelector(target) : target;
    if (!e) { issues.push(`нет элемента ${target}`); return false; }
    e.click();
    await sleep(t);
    return true;
  };
  const actionBtn = (re) => [...document.querySelectorAll('.actions .btn')].find((b) => re.test(b.textContent));

  await sleep(400);
  check('title');
  await click(actionBtn(/Выбрать|Choose/));
  check('choose-species');
  await click('.species-card');
  check('choose-sex');
  await click('[data-sex]');
  if (screen() === 'choose-region') { check('choose-region'); await click('.option'); }
  if (screen() === 'choose-era') { check('choose-era'); await click('.option'); }
  check('birth');
  await click('[data-primary]', 1100);

  let steps = 0;
  while (screen() !== 'summary' && steps < 500) {
    const stage = document.getElementById('stage');
    if (screen() === 'event') {
      await sleep(310);
      if (steps < 3 || steps % 20 === 0) check(`event#${steps}`);
      const cs = [...stage.querySelectorAll('.choice')];
      cs[Math.floor(Math.random() * cs.length)].click();
    } else {
      if (steps % 20 === 1) check(`outcome#${steps}`);
      stage.querySelector('[data-primary]')?.click();
    }
    steps++;
    await sleep(12);
  }
  await sleep(1500);
  check('summary');
  await click('.actions .btn--primary', 900);
  check('title (после жизни)');
  const history = actionBtn(/Мои жизни|My lives/);
  if (history) { await click(history); check('history'); await click('.actions .btn--primary', 900); }
  const ach = actionBtn(/Достижения|Achievements/);
  if (ach) { await click(ach); check('achievements'); await click('.actions .btn--primary', 900); }
  return { viewport: `${innerWidth}x${innerHeight}`, steps, seen, issues };
}
