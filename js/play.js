// Экран игры: раунды уровня один за другим, яблоки в конце.
import { buildLevel, sectionById, levelCount } from "./levels.js?v=2c2adee7";
import { paint, esc, shuffle } from "./data.js?v=2c2adee7";
import { pic } from "./pics.js?v=2c2adee7";
import { say, ding, bonk, fanfare } from "./speech.js?v=2c2adee7";
import { apple, speaker, close, arrow } from "./art.js?v=2c2adee7";
import { finishLevel } from "./store.js?v=2c2adee7";

let S = null; // состояние игры
let root = null;

export function startLevel(el, sec, n) {
  root = el;
  S = { sec, n, rounds: buildLevel(sec, n), i: 0, miss: 0, step: 0, done: new Set(), sel: null, busy: false };
  draw();
}

function next(delay = 900) {
  S.busy = true;
  setTimeout(() => {
    S.busy = false; S.i++; S.step = 0; S.done = new Set(); S.sel = null;
    if (S.i >= S.rounds.length) win(); else draw();
  }, delay);
}
function good(el) {
  ding(); el?.classList.add("ok");
  const l = root.querySelector(".lion"); // львёнок радуется
  if (l) { l.classList.remove("jump"); void l.offsetWidth; l.classList.add("jump"); }
}
function bad(el) {
  bonk(); S.miss++;
  if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); }
}

// Содержимое плитки: картинка и (или) надпись.
const lb = (t) => `<span class="lb">${paint(t)}</span>`;
const face = (o) => (o.pic || o.label ? `${o.pic ? pic(o.pic) : ""}${o.label ? `<span class="lb">${paint(o.label)}</span>` : ""}` : speaker);
const cols = (n) => (n === 4 ? 2 : Math.min(n, 3));

function draw(talk = true) {
  const r = S.rounds[S.i];
  const pct = Math.round((S.i / S.rounds.length) * 100);
  root.innerHTML = `<section class="game s-${S.sec}">
    <header class="ghead">
      <a class="b3 white round" href="#/" aria-label="Выйти из уровня">${close}</a>
      <div class="pbar prog" role="progressbar" aria-label="Пройдено" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><span class="lion" style="--p:${pct / 100}"><img src="img/parovoz.webp" alt="" draggable="false"></span></div>
      <button class="b3 sun round" data-a="again" aria-label="Послушать ещё раз"${r.speak ? "" : ' style="visibility:hidden" tabindex="-1"'}>${speaker}</button>
    </header>
    <div class="gbody">
      <div class="station"><i class="roof"></i><div class="ask"><b>${esc(r.ask)}</b><span class="ru">${esc(r.ru)}</span></div></div>
      <div class="stage">${body(r)}</div>
    </div></section>`;
  if (talk) setTimeout(() => say(r.speak), 300);
}

function grid(items, kind, attr) {
  const big = items.some((o) => o.pic && o.label) ? " card" : "";
  return `<div class="opts k-${kind}${big}" style="--cols:${cols(items.length)}">${items.map((o, i) =>
    `<button class="tile${o.pic && !o.label ? " p" : ""}" style="--n:${Math.max(4, (o.label || "").length)}" ${attr(i)} aria-label="${esc(o.label || o.say || "")}">${face(o)}</button>`).join("")}</div>`;
}

function body(r) {
  if (r.t === "meet") {
    const kind = r.items[0].pic ? "pic" : r.items[0].label.length > 2 ? "word" : "letter";
    return grid(r.items, kind, (i) => `data-a="meet" data-i="${i}"`);
  }
  if (r.t === "pick") {
    const show = r.show ? `<button class="show${r.show.pic ? " has-pic" : ""}" data-a="show">${face(r.show)}</button>` : "";
    return `${show}${grid(r.opts, r.kind, (i) => `data-a="pick" data-i="${i}"`)}`;
  }
  if (r.t === "pair") {
    const big = r.big || (r.big = shuffle(r.letters, Math.random)), small = r.small || (r.small = shuffle(r.letters, Math.random));
    const row = (ls, a, f) => `<div class="opts k-letter" style="--cols:4">${ls.map((l) =>
      `<button class="tile${S.done.has(l) ? " gone" : ""}" data-a="${a}" data-l="${l}">${lb(f(l))}</button>`).join("")}</div>`;
    return `<div class="pair">${row(big, "big", (l) => l.toUpperCase())}${row(small, "small", (l) => l)}</div>`;
  }
  if (r.t === "build" || r.t === "order") {
    const list = r.t === "build" ? r.parts : r.words;
    const slots = list.map((x, i) => `<span class="slot${i < S.step ? " filled" : ""}">${i < S.step ? paint(x) : ""}</span>`).join("");
    const show = r.t === "build" ? `<button class="show has-pic small" data-a="show">${r.pic ? pic(r.pic) : speaker}</button>` : "";
    const tiles = r.tiles.map((t, k) => `<button class="tile${t.i < S.step ? " gone" : ""}" style="--n:${Math.max(4, t.x.length)}" data-a="part" data-k="${k}">${lb(t.x)}</button>`).join("");
    const kind = r.t === "order" || list.some((x) => x.length > 2) ? "word" : "letter"; // слог pump: плитка как у слова
    return `${show}<div class="slots k-${kind}" style="--len:${list.length}">${slots}</div>
      <div class="opts k-${kind}${r.t === "order" ? " flow" : ""}" style="--cols:${Math.min(r.tiles.length, 4)}">${tiles}</div>`;
  }
  if (r.t === "glue") {
    if (S.step) return `<div class="show has-pic">${face({ pic: r.pic, label: r.word })}</div>`;
    const gt = (t) => `<span class="tile${t.length > 2 ? " long" : ""}">${lb(t)}</span>`;
    return `<div class="glue">${gt(r.on)}<span class="plus" aria-hidden="true">·</span>${gt(r.rime)}</div>
      <button class="b3 sun blend" data-a="blend">${arrow}<span>Blend!</span></button>`;
  }
  if (r.t === "read") {
    const words = r.words.map((w, i) => `<button class="${S.done.has(i) ? "on" : ""}" data-a="rword" data-i="${i}">${paint(w)}</button>`).join(" ");
    return `<div class="read big">${words}</div>`;
  }
  if (r.t === "yn") {
    const words = r.text.split(" ").map((w) => `<button data-a="word" data-w="${esc(w.replace(/[^\w']/g, ""))}">${paint(w)}</button>`).join(" ");
    return `<div class="show has-pic">${pic(r.pic)}</div><div class="read">${words}</div>
      <div class="yn"><button class="b3" data-a="yn" data-v="1">Yes</button><button class="b3 coral" data-a="yn" data-v="0">No</button></div>`;
  }
  return "";
}

function win() {
  const apples = S.miss <= 1 ? 3 : S.miss <= 3 ? 2 : 1;
  finishLevel(S.sec, S.n, apples);
  fanfare();
  setTimeout(() => say(apples === 3 ? "Excellent!" : "Well done!"), 500);
  const colors = ["#FF6B57", "#FFC531", "#6CC24A", "#4C9BF5", "#9B6BF2", "#fff"];
  const conf = Array.from({ length: 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${colors[i % 6]};border-radius:${i % 2 ? "50%" : "3px"};animation-delay:${(i % 9) * 0.08}s"></i>`).join("");
  const sec = sectionById(S.sec);
  const nextBtn = S.n < levelCount(S.sec) ? `<a class="b3 wide" href="#/play/${S.sec}/${S.n + 1}">Дальше: уровень ${S.n + 1}</a>` : `<a class="b3 wide" href="#/">Другой раздел</a>`;
  root.insertAdjacentHTML("beforeend", `<div class="win" role="dialog" aria-label="Уровень пройден"><div class="confetti">${conf}</div><div class="box">
    <img class="win-lion" src="img/lev-rad.webp" alt="" draggable="false">
    <h2>${apples === 3 ? "Excellent!" : "Well done!"}</h2>
    <p class="hint">${esc(sec.ru)}: уровень ${S.n} пройден</p>
    <div class="apples">${[1, 2, 3].map((k) => apple(k <= apples)).join("")}</div>
    ${nextBtn}<a class="b3 white wide" href="#/">К поезду</a></div></div>`);
}

export function onPlayClick(e) {
  if (!S) return false;
  const b = e.target.closest("[data-a]");
  if (!b || !root.contains(b)) return false;
  const r = S.rounds[S.i], a = b.dataset.a;
  if (a === "again") { say(r.speak); return true; }
  if (S.busy) return true;
  if (a === "show") say(r.show?.say || r.word || r.speak);
  else if (a === "word") { say(b.dataset.w); b.classList.add("on"); }
  else if (a === "meet") {
    const i = Number(b.dataset.i);
    say(r.items[i].say); b.classList.add("ok"); S.done.add(i);
    if (S.done.size === r.items.length) next(1600);
  } else if (a === "pick") {
    const i = Number(b.dataset.i), o = r.opts[i];
    if (o.say) say(o.say);
    if (i === r.answer) {
      good(b);
      const lb = root.querySelector(".show .lb");
      if (lb && r.show.label.startsWith("_")) lb.innerHTML = paint(o.label + r.show.label.slice(1));
      next(1300);
    } else bad(b);
  } else if (a === "big" || a === "small") {
    say(b.dataset.l.toUpperCase());
    if (a === "big") { root.querySelectorAll('[data-a="big"]').forEach((x) => x.classList.remove("sel")); S.sel = b.dataset.l; b.classList.add("sel"); return true; }
    if (!S.sel) { bad(b); return true; }
    if (S.sel === b.dataset.l) {
      ding(); S.done.add(b.dataset.l); S.sel = null;
      root.querySelectorAll(`[data-l="${b.dataset.l}"]`).forEach((x) => x.classList.add("gone"));
      if (S.done.size === r.letters.length) next(500);
    } else { bad(b); S.sel = null; root.querySelectorAll('[data-a="big"]').forEach((x) => x.classList.remove("sel")); }
  } else if (a === "part") {
    const t = r.tiles[b.dataset.k];
    const want = (r.t === "build" ? r.parts : r.words)[S.step];
    if (t.x === want && t.i >= S.step) {
      ding(); S.step++;
      if (r.t === "order") say(t.x);
      const full = S.step === r.tiles.length;
      if (full) {
        // Повтор буквы (see): плитка с тем же знаком тоже уходит по порядку.
        draw(false); setTimeout(() => say(r.word || r.speak), 250); next(1700);
      } else {
        // Плитка уходит, если её номер ещё впереди: меняем местами одинаковые знаки.
        const k = r.tiles.findIndex((x) => x.i === S.step - 1);
        if (r.tiles[k] !== t) { const j = r.tiles.indexOf(t); [r.tiles[k].i, r.tiles[j].i] = [r.tiles[j].i, r.tiles[k].i]; }
        draw(false);
      }
    } else bad(b);
  } else if (a === "rword") {
    const i = Number(b.dataset.i);
    if (i !== S.done.size) { bad(b); return true; } // читаем слева направо
    say(r.words[i]); b.classList.add("on"); S.done.add(i);
    if (S.done.size === r.words.length) { good(); setTimeout(() => say(r.text), 700); next(2600); }
  } else if (a === "blend") {
    S.step = 1; draw(false); good(root.querySelector(".show"));
    setTimeout(() => say(r.word), 200); next(1900);
  } else if (a === "yn") {
    if ((b.dataset.v === "1") === r.answer) { good(b); say(r.answer ? "Yes!" : "No!"); next(1100); }
    else bad(b);
  }
  return true;
}

// Только для проверки на компьютере: открыть любой раунд.
if (["127.0.0.1", "localhost"].includes(location.hostname)) {
  window.__fe = { state: () => S, round(i) { S.i = i; S.step = 0; S.done = new Set(); S.busy = false; draw(false); } };
}
