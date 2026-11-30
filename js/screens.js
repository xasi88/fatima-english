// Экраны: главный (4 раздела) и раздел (5 уровней).
import { SECTIONS, sectionById } from "./levels.js?v=ae771cd6";
import { applesOf, isOpen, doneCount, totalApples } from "./store.js?v=ae771cd6";
import { esc, paint } from "./data.js?v=ae771cd6";
import { pic } from "./pics.js?v=ae771cd6";
import { apple, lock, back } from "./art.js?v=ae771cd6";
import { VERSION } from "./version.js?v=ae771cd6";

const sample = (s) => s.sample.includes("+")
  ? `<span class="lb">${s.sample.split("+").map(paint).join('<i class="plus">·</i>')}</span>`
  : `${s.samplePic ? pic(s.samplePic) : ""}<span class="lb">${paint(s.sample)}</span>`;

const chip = () => `<span class="chip" aria-label="Яблок: ${totalApples()}">${apple(true)}<b>${totalApples()}</b></span>`;

export function homeScreen() {
  const cards = SECTIONS.map((s, i) => {
    const d = doneCount(s.id);
    const dots = [1, 2, 3, 4, 5].map((n) => `<i class="${applesOf(s.id, n) ? "on" : ""}"></i>`).join("");
    return `<a class="sec ${s.color}" href="#/s/${s.id}">
      <span class="num">${i + 1}</span>
      <span class="txt"><b>${esc(s.ru)}</b><span>${esc(s.about)}</span><span class="dots" aria-label="Пройдено ${d} из 5">${dots}</span></span>
      <span class="sample">${sample(s)}</span></a>`;
  }).join("");
  return `<section class="home">
    <header class="hhead"><img class="logo-lion" src="img/lev.webp" alt="" draggable="false"><h1>Fatima English</h1>${chip()}</header>
    <p class="lead">Учимся читать по-английски: от буквы до слова. Идите по порядку или начните с любого раздела.</p>
    <nav class="secs">${cards}</nav>
    <div class="foot">
      <button class="b3 white wide hide" data-act="install">Установить на телефон</button>
      <button class="link" data-act="credits">Голоса и картинки</button>
      <button class="link" data-act="reset">Начать заново</button>
      <span class="ver">Версия ${VERSION}</span>
    </div>
  </section>`;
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
