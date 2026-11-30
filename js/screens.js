// Экраны: главный (поезд из 4 вагонов) и раздел (5 уровней с названиями).
import { SECTIONS, sectionById, levelCount } from "./levels.js?v=2c2adee7";
import { applesOf, isOpen, totalApples, doneCount } from "./store.js?v=2c2adee7";
import { esc, paint } from "./data.js?v=2c2adee7";
import { apple, lock, back } from "./art.js?v=2c2adee7";
import { VERSION } from "./version.js?v=2c2adee7";

const chip = () => `<span class="chip" aria-label="Яблок: ${totalApples()}">${apple(true)}<b>${totalApples()}</b></span>`;

// Главный экран: поезд. Паровоз со львёнком, 5 вагонов-разделов.
// В вагоне 5 окошек: текущий уровень и соседние. В окошке буква или звук уровня.
function okno(s, n) {
  const got = applesOf(s.id, n), open = isOpen(s.id, n), t = esc(s.short[n - 1]);
  if (got) return `<a class="okno done" href="#/play/${s.id}/${n}" aria-label="Уровень ${n}: пройден">${apple(true)}</a>`;
  if (open) return `<a class="okno now" href="#/play/${s.id}/${n}" aria-label="Уровень ${n}: играть">${t}</a>`;
  return `<span class="okno lock" aria-label="Уровень ${n} закрыт">${t}</span>`;
}
function okna(s) {
  const all = levelCount(s.id), cur = Math.min(all, doneCount(s.id) + 1);
  const from = Math.max(1, Math.min(all - 4, cur - 1));
  return Array.from({ length: Math.min(5, all) }, (_, k) => okno(s, from + k)).join("");
}

export function homeScreen() {
  const wagons = SECTIONS.map((s) => `<div class="row"><div class="wagon w-${s.id}">
      <a class="wname" href="#/s/${s.id}" aria-label="${esc(s.ru)}: все уровни">${esc(s.ru)} <small>${doneCount(s.id)}/${levelCount(s.id)}</small></a>
      <div class="okna">${okna(s)}</div></div></div>`).join("");
  return `<section class="home">
    <header class="top"><h1>Fatima English</h1>${chip()}</header>
    <p class="teacher">Школа чтения учителя Фатимы</p>
    <p class="lead">Едем по порядку: буквы, звуки, слоги, слова. Нажми окошко и играй</p>
    <div class="line"><svg class="rails" aria-hidden="true"></svg>
      <div class="row loco"><img class="engine" src="img/parovoz.webp" alt="" draggable="false"></div>
      ${wagons}
    </div>
    <div class="foot">
      <button class="b3 white wide hide" data-act="install">Установить на телефон</button>
      <button class="link" data-act="credits">Голоса и картинки</button>
      <button class="link" data-act="reset">Начать заново</button>
      <span class="ver">Версия ${VERSION}</span>
    </div>
  </section>`;
}

// Рельсы под колёсами: прямо под каждым рядом, поворот полукругом на краю.
export function drawRails(root) {
  const line = root.querySelector(".line"), svg = line?.querySelector(".rails");
  if (!svg) return;
  const W = line.clientWidth, rows = [...line.querySelectorAll(".row")];
  const ys = rows.map((r) => r.offsetTop + r.offsetHeight - 6);
  const H = ys[ys.length - 1] + 16, rx = 22;
  // o: сдвиг рельса от середины пути (0 середина, ±5 две нитки). Нитка идёт то снаружи поворота, то внутри.
  const path = (o) => {
    const sh = (k) => (k % 2 ? o : -o);
    let d = `M ${W} ${ys[0] + sh(0)} L ${rx} ${ys[0] + sh(0)}`;
    for (let k = 1; k < ys.length; k++) {
      const left = k % 2 === 1, x = left ? rx : W - rx, ds = sh(k) - sh(k - 1);
      d += ` A ${rx + ds / 2} ${(ys[k] - ys[k - 1] + ds) / 2} 0 0 ${left ? 0 : 1} ${x} ${ys[k] + sh(k)} L ${left ? W - rx : rx} ${ys[k] + sh(k)}`;
    }
    return d + ` H ${ys.length % 2 ? 0 : W}`;
  };
  const mid = path(0);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.style.height = H + "px";
  svg.innerHTML = `<path d="${mid}" class="bed"/><path d="${mid}" class="ties"/><path d="${path(5)}" class="steel"/><path d="${path(-5)}" class="steel"/>`;
}

export function sectionScreen(id) {
  const s = sectionById(id);
  if (!s) return null;
  const cur = doneCount(id) + 1;
  const levels = s.names.map((name, k) => {
    const n = k + 1, open = isOpen(id, n), got = applesOf(id, n);
    const apples = `<span class="apples">${[1, 2, 3].map((a) => apple(a <= got)).join("")}</span>`;
    const inner = `<span class="num">${open ? n : lock}</span><span class="txt"><b>Уровень ${n}</b><span>${paint(name)}</span></span>${apples}`;
    return open
      ? `<a class="lvl${got ? " done" : ""}${n === cur ? " cur" : ""}" href="#/play/${id}/${n}">${inner}</a>`
      : `<span class="lvl lock" aria-label="Уровень ${n} закрыт: сначала пройдите уровень ${n - 1}">${inner}</span>`;
  }).join("");
  return `<section class="sect ${s.color}">
    <header class="hhead"><a class="b3 white round" href="#/" aria-label="К разделам">${back}</a><h1>${esc(s.ru)}</h1>${chip()}</header>
    <p class="lead">${esc(s.about)}. Следующий уровень откроется после прошлого.</p>
    <nav class="lvls">${levels}</nav>
  </section>`;
}
