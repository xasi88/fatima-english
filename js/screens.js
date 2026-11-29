// Экраны: приветствие, карта островов, раздел взрослых, анкета ребёнка.
import { getKid, newKid, ROLES, appleCount } from "./store.js?v=aed412bb";
import { LESSONS } from "./lessons.js?v=aed412bb";
import { ISLANDS } from "./levels.js?v=aed412bb";
import { esc, paint } from "./words.js?v=aed412bb";
import { apple, lock, check, gear, mapSvg } from "./art.js?v=aed412bb";
import { VERSION } from "./version.js?v=aed412bb";

export function helloScreen() {
  return `<section class="hello">
    <div class="letters"><span class="tile"><span class="v">A</span><span class="v">a</span></span><span class="tile">${paint("Bb")}</span><span class="tile">${paint("Cc")}</span></div>
    <h1>Fatima English</h1>
    <p>Учимся читать по-английски на именах своей семьи. 10 островов, буквы говорят.</p>
    <a class="b3 sun" href="#/edit/new">Начать</a>
    <button class="b3 white hide" data-act="install">Установить на телефон</button>
    <p class="hint" style="color:#fff">Первый шаг для взрослого: впишите имя ребёнка и его семью.</p>
  </section>`;
}

export function mapScreen(kid) {
  const { svg, pts, H } = mapSvg(10);
  const pos = (p) => `left:${(p.x / 400) * 100}%;top:${(p.y / H) * 100}%`;
  const nodes = pts.map((p, i) => {
    const n = i + 1, done = kid.done.includes(n), open = n <= kid.at;
    const cls = done && n !== kid.at ? "done" : n === kid.at && !kid.done.includes(n) ? "now" : open ? "done" : "lock";
    const inner = cls === "lock" ? lock : n;
    const apples = done ? `<span class="apples">${[1, 2, 3].map((k) => apple(k <= (kid.apples?.[n] || 0))).join("")}</span>` : "";
    const node = open
      ? `<a class="node ${cls}" style="${pos(p)}" href="#/play/${n}" aria-label="Остров ${n}: ${esc(ISLANDS[i][0])}">${inner}${apples}</a>`
      : `<span class="node lock" style="${pos(p)}" aria-label="Остров ${n} закрыт">${inner}</span>`;
    const hint = cls === "now" ? `<span class="go-hint" style="left:${(p.x / 400) * 100}%;top:calc(${(p.y / H) * 100}% - 54px)">Play!</span>` : "";
    const label = `<span class="label" style="left:${(p.x / 400) * 100}%;top:calc(${(p.y / H) * 100}% + ${done ? 66 : 52}px)">${esc(ISLANDS[i][0])}</span>`;
    return node + hint + label;
  }).join("");
  return `<section class="map-screen">
    <div class="bar">
      <span class="chip"><span class="ava">${esc((kid.name[0] || "?").toUpperCase())}</span>${esc(kid.name)}</span>
      <span class="grow"></span>
      <span class="chip">${apple()} ${appleCount(kid)}</span>
      <button class="b3 white round" data-act="adult" aria-label="Для взрослых">${gear}</button>
    </div>
    <div class="map">${svg}${nodes}</div>
    <div class="map-foot"><button class="b3 white wide hide" data-act="install">Установить на телефон</button></div>
  </section>`;
}

export function adultScreen(kid) {
  return `<section class="adult"><div class="wrap">
    <div class="top"><a class="b3 white round" href="#/" aria-label="Назад">‹</a><h1>Для взрослых</h1></div>
    <div class="list">
      <a class="b3 blue" href="#/edit/${kid.id}">Имена семьи и любимые слова</a>
      <a class="b3 plum" href="#/sheets">Листы уроков для печати</a>
      <button class="b3 white" data-act="export">Сохранить копию прогресса</button>
      <label class="b3 white">Загрузить копию<input type="file" accept=".json,application/json" data-act="import" hidden></label>
      <button class="b3 white hide" data-act="install">Установить на телефон</button>
      <button class="b3 white" data-act="reset">Начать острова заново</button>
    </div>
    <h2>Как играть</h2>
    <p class="hint">Ребёнок проходит острова по порядку. Каждый остров: урок из плана Фатимы. Буквы и слова говорят, если на них нажать. Звук идёт из английского голоса телефона: включите звук. За остров ребёнок получает до трёх яблок.</p>
    <p class="hint" style="margin-top:16px">Пройдено островов: ${kid.done.length} из 10. Версия ${VERSION}.</p>
  </div></section>`;
}

export function sheetsScreen(kid) {
  return `<section class="adult"><div class="wrap">
    <div class="top"><a class="b3 white round" href="#/adult" aria-label="Назад">‹</a><h1>Листы для печати</h1></div>
    <div class="list">${LESSONS.map(([ru], i) => `<a class="b3 white" href="#/sheet/${i + 1}">${i + 1}. ${esc(ru)}</a>`).join("")}</div>
    <p class="hint">Лист собирается из слов ${esc(kid.name)}. Печать или PDF: кнопка на листе.</p>
  </div></section>`;
}

function roleSelect(role, i) {
  return `<select class="input" data-f="role" data-i="${i}" aria-label="Кто это">${ROLES.map(([v, ru]) =>
    `<option value="${v}"${v === role ? " selected" : ""}>${ru}</option>`).join("")}</select>`;
}
function famRow(f, i) {
  return `<div class="row">${roleSelect(f.role, i)}
    <div class="field"><input class="input" data-f="fname" data-i="${i}" value="${esc(f.name)}" placeholder="Имя" aria-label="Имя"></div>
    <button type="button" class="b3 white round" data-act="delrow" data-i="${i}" aria-label="Убрать">×</button></div>`;
}

export function editScreen(id, draft) {
  const k = draft || (id === "new" ? newKid() : getKid(id));
  if (!k) return null;
  return {
    kid: k,
    html: `<section class="adult"><div class="wrap">
    <div class="top"><a class="b3 white round" href="${id === "new" ? "#/hello" : "#/adult"}" aria-label="Назад">‹</a>
      <h1>${id === "new" ? "Кто будет играть?" : "Слова ребёнка"}</h1></div>
    <form class="form" data-form="kid" autocomplete="off">
      <div class="field"><label for="f-name">Имя ребёнка</label>
        <input id="f-name" class="input" data-f="name" value="${esc(k.name)}" placeholder="Например: Амина" required></div>
      <div class="field"><label for="f-sur">Фамилия</label>
        <input id="f-sur" class="input" data-f="surname" value="${esc(k.surname)}" placeholder="Например: Алиева"></div>
      <div class="seg" role="group" aria-label="Кто">
        <button type="button" class="b3 coral" data-act="boy" data-v="0" aria-pressed="${!k.boy}">Девочка</button>
        <button type="button" class="b3 blue" data-act="boy" data-v="1" aria-pressed="${!!k.boy}">Мальчик</button></div>
      <h2>Семья и близкие</h2>
      <div class="form">${k.family.map(famRow).join("")}</div>
      <button type="button" class="b3 white" data-act="addrow">Добавить человека</button>
      <div class="field"><label for="f-likes">Любимые слова через запятую</label>
        <input id="f-likes" class="input" data-f="likes" value="${esc(k.likes)}" placeholder="Например: cat, ball, apple"></div>
      <p class="hint">Можно писать по-русски: в игре слова будут латиницей. Имя «Амина» станет Amina.</p>
      <div class="dock"><button class="b3 sun" type="submit">${check.replace(/#fff/g, "#232046")} ${id === "new" ? "Готово, играть" : "Сохранить"}</button></div>
    </form></div></section>`,
  };
}
