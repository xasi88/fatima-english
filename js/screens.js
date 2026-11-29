// Экраны: Дети, ребёнок (путь уроков), анкета ребёнка.
import { kids, getKid, saveKid, removeKid, newKid, ROLES } from "./store.js?v=7344af0d";
import { LESSONS } from "./lessons.js?v=7344af0d";
import { esc } from "./words.js?v=7344af0d";

const avatar = (k) => esc(((k.name || "?").trim()[0] || "?").toUpperCase());
const dots = (k) => `<div class="dots">${LESSONS.map((_, i) => `<i class="${k.done.includes(i + 1) ? "on" : ""}"></i>`).join("")}</div>`;

export function listScreen() {
  const list = kids();
  const items = list.map((k) => `
    <a class="sticker kid appear" href="#/kid/${k.id}">
      <span class="av">${avatar(k)}</span>
      <span><span class="nm">${esc(k.name)}</span><br>
      <span class="sub">${k.done.length === 10 ? "Все 10 уроков пройдены" : `Урок ${k.at} из 10`}</span>${dots(k)}</span>
    </a>`).join("");
  return `
    <h1>Дети</h1>
    ${items || `<p class="empty">Пока нет детей. Добавьте первого ребёнка: имя, мама, папа, братья и сёстры. Из этих слов приложение соберёт 10 уроков.</p>`}
    <div class="tools noprint">
      <button class="btn small" data-act="export">Сохранить копию</button>
      <label class="btn small">Загрузить копию<input type="file" accept=".json,application/json" data-act="import" hidden></label>
    </div>
    <p class="hint">Данные хранятся в этом телефоне. Копия нужна, чтобы перенести их на ноутбук или не потерять.</p>
    <div class="dock"><a class="btn main" href="#/edit/new">Добавить ребёнка</a></div>`;
}

export function kidScreen(id) {
  const k = getKid(id);
  if (!k) return null;
  const path = LESSONS.map(([ru], i) => {
    const n = i + 1;
    const cls = k.done.includes(n) ? "done" : n === k.at ? "now" : "";
    return `<a class="sticker ls ${cls}" href="#/lesson/${k.id}/${n}"><span class="n">${n}</span><span class="lt">${esc(ru)}</span></a>`;
  }).join("");
  return `
    <div class="top"><a class="btn back" href="#/" aria-label="Назад">‹</a><h1>${esc(k.name)}</h1>
      <a class="btn small" href="#/edit/${k.id}">Слова</a></div>
    <div class="path">${path}</div>
    <div class="dock"><a class="btn main" href="#/lesson/${k.id}/${k.at}">Открыть урок ${k.at}</a></div>`;
}

function roleSelect(role, i) {
  return `<select class="input" data-f="role" data-i="${i}" aria-label="Кто это">${ROLES.map(([v, ru]) =>
    `<option value="${v}"${v === role ? " selected" : ""}>${ru}</option>`).join("")}</select>`;
}
function famRow(f, i) {
  return `<div class="row">${roleSelect(f.role, i)}
    <div class="field"><input class="input" data-f="fname" data-i="${i}" value="${esc(f.name)}" placeholder="Имя" aria-label="Имя"></div>
    <button class="btn del" data-act="delrow" data-i="${i}" aria-label="Убрать">×</button></div>`;
}

export function editScreen(id, draft) {
  const k = draft || (id === "new" ? newKid() : getKid(id));
  if (!k) return null;
  return {
    kid: k,
    html: `
    <div class="top"><a class="btn back" href="${id === "new" ? "#/" : "#/kid/" + k.id}" aria-label="Назад">‹</a>
      <h1>${id === "new" ? "Новый ребёнок" : "Слова ребёнка"}</h1></div>
    <form class="form" data-form="kid" autocomplete="off">
      <div class="field"><label for="f-name">Имя ребёнка</label>
        <input id="f-name" class="input" data-f="name" value="${esc(k.name)}" placeholder="Например: Амина" required></div>
      <div class="field"><label for="f-sur">Фамилия</label>
        <input id="f-sur" class="input" data-f="surname" value="${esc(k.surname)}" placeholder="Например: Алиева"></div>
      <div class="seg" role="group" aria-label="Кто">
        <button type="button" class="btn" data-act="boy" data-v="0" aria-pressed="${!k.boy}">Девочка</button>
        <button type="button" class="btn" data-act="boy" data-v="1" aria-pressed="${!!k.boy}">Мальчик</button></div>
      <h2>Семья и близкие</h2>
      <div class="form" data-list="family">${k.family.map(famRow).join("")}</div>
      <button type="button" class="btn" data-act="addrow">Добавить человека</button>
      <div class="field"><label for="f-likes">Любимые слова через запятую</label>
        <input id="f-likes" class="input" data-f="likes" value="${esc(k.likes)}" placeholder="Например: cat, ball, apple"></div>
      <p class="hint">Можно писать по-русски: на листе слова будут латиницей. Имя «Амина» станет Amina.</p>
      ${id === "new" ? "" : `<button type="button" class="btn" data-act="delkid">Удалить ребёнка</button>`}
      <div class="dock"><button class="btn main" type="submit">Сохранить</button></div>
    </form>`,
  };
}

export { saveKid, removeKid };
