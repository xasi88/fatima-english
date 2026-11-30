// Экраны: главный (поезд из 4 вагонов) и раздел (5 уровней с названиями).
import { SECTIONS, sectionById } from "./levels.js?v=f73d0203";
import { applesOf, isOpen, totalApples } from "./store.js?v=f73d0203";
import { esc, paint } from "./data.js?v=f73d0203";
import { apple, lock, back } from "./art.js?v=f73d0203";
import { VERSION } from "./version.js?v=f73d0203";

const chip = () => `<span class="chip" aria-label="Яблок: ${totalApples()}">${apple(true)}<b>${totalApples()}</b></span>`;

// Главный экран: поезд. Паровоз со львёнком, 4 вагона-раздела, 5 окошек-уровней в каждом.
function okno(id, n) {
  const got = applesOf(id, n), open = isOpen(id, n);
  if (got) return `<a class="okno done" href="#/play/${id}/${n}" aria-label="Уровень ${n}: пройден">${apple(true)}</a>`;
  if (open) return `<a class="okno now" href="#/play/${id}/${n}" aria-label="Уровень ${n}: играть">${n}</a>`;
  return `<span class="okno lock" aria-label="Уровень ${n} закрыт">${n}</span>`;
}

export function homeScreen() {
  const wagons = SECTIONS.map((s) => `<div class="row"><div class="wagon w-${s.id}">
      <a class="wname" href="#/s/${s.id}" aria-label="${esc(s.ru)}: уровни">${esc(s.ru)}</a>
      <div class="okna">${[1, 2, 3, 4, 5].map((n) => okno(s.id, n)).join("")}</div></div></div>`).join("");
  return `<section class="home">
    <header class="top"><h1>Fatima English</h1>${chip()}</header>
    <p class="lead">Нажми окошко в вагоне и играй</p>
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
  const levels = s.names.map((name, k) => {
    const n = k + 1, open = isOpen(id, n), got = applesOf(id, n);
    const apples = `<span class="apples">${[1, 2, 3].map((a) => apple(a <= got)).join("")}</span>`;
    const inner = `<span class="num">${open ? n : lock}</span><span class="txt"><b>Уровень ${n}</b><span>${paint(name)}</span></span>${apples}`;
    return open
      ? `<a class="lvl${got ? " done" : ""}" href="#/play/${id}/${n}">${inner}</a>`
      : `<span class="lvl lock" aria-label="Уровень ${n} закрыт: сначала пройдите уровень ${n - 1}">${inner}</span>`;
  }).join("");
  return `<section class="sect ${s.color}">
    <header class="hhead"><a class="b3 white round" href="#/" aria-label="К разделам">${back}</a><h1>${esc(s.ru)}</h1>${chip()}</header>
    <p class="lead">${esc(s.about)}. Следующий уровень откроется после прошлого.</p>
    <nav class="lvls">${levels}</nav>
  </section>`;
}
