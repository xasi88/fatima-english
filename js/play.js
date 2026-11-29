// Экран игры: раунды острова один за другим, награда яблоками.
import { buildIsland, ISLANDS } from "./levels.js?v=aed412bb";
import { paint, esc, shuffle, seeded } from "./words.js?v=aed412bb";
import { say, sayLetter, ding, bonk, fanfare } from "./speech.js?v=aed412bb";
import { apple, speaker, close } from "./art.js?v=aed412bb";
import { finishIsland } from "./store.js?v=aed412bb";

let S = null; // состояние игры
let root = null;

const tile = (inner, attrs = "", cls = "") => `<button class="tile ${cls}" ${attrs}>${inner}</button>`;
const letterHtml = (ch, both) => paint(both ? ch.toUpperCase() + ch : ch);

export function startIsland(el, kid, n) {
  root = el;
  S = { kid, n, rounds: buildIsland(kid, n), i: 0, miss: 0, step: 0, tapped: new Set(), sel: null };
  draw();
}

function next(delay = 650) {
  setTimeout(() => {
    S.i++; S.step = 0; S.tapped = new Set(); S.sel = null;
    if (S.i >= S.rounds.length) win(); else draw();
  }, delay);
}
function good(el) { ding(); el?.classList.add("ok"); }
function bad(el) { bonk(); S.miss++; if (el) { el.classList.remove("no"); void el.offsetWidth; el.classList.add("no"); } }

function draw(talk = true) {
  const r = S.rounds[S.i];
  const pct = Math.round((S.i / S.rounds.length) * 100);
  root.innerHTML = `<section class="game i${S.n}">
    <div class="ghead">
      <a class="b3 white round" href="#/" aria-label="На карту">${close.replace(/#fff/g, "#232046")}</a>
      <div class="prog" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
      <button class="b3 sun round" data-a="again" aria-label="Послушать ещё раз">${speaker}</button>
    </div>
    <div class="gbody">
      <div class="ask"><span>${esc(r.ask)}<span class="ru">${esc(r.ru)}</span></span></div>
      ${body(r)}
    </div></section>`;
  if (talk) setTimeout(() => say(r.speak), 250);
}

function body(r) {
  if (r.t === "tap") {
    return `<div class="opts">${r.letters.map((l, i) => tile(l.length > 1 ? paint(l, [l]) : letterHtml(l, true), `data-a="tap" data-i="${i}"`)).join("")}</div>`;
  }
  if (r.t === "pick") {
    let top = "";
    if (r.mode === "team") top = `<div class="tile word noeyes big-word">${paint(r.show.replace(r.hide, "_".repeat(r.hide.length)))}</div>`;
    else if (r.show) top = `<button class="tile word" data-a="sayw" data-w="${esc(r.show)}">${paint(r.show)}</button>`;
    const opts = r.opts.map((o, i) => tile(r.mode === "letter" ? letterHtml(o) : paint(o, r.mode === "team" ? [o] : []),
      `data-a="pick" data-i="${i}"`, r.mode === "word" ? "word" : r.mode === "team" ? "word noeyes" : "")).join("");
    return `${top}<div class="opts">${opts}</div>`;
  }
  if (r.t === "pair") {
    const rnd = seeded(r.letters.join(""));
    const big = shuffle(r.letters, rnd), small = shuffle(r.letters, rnd);
    return `<div class="opts">${big.map((l) => tile(paint(l.toUpperCase()), `data-a="big" data-l="${l}"`)).join("")}</div>
      <div class="opts">${small.map((l) => tile(paint(l), `data-a="small" data-l="${l}"`)).join("")}</div>`;
  }
  if (r.t === "build" || r.t === "order") {
    const wide = r.t === "order" ? " wide" : "";
    const slots = (r.parts || r.words).map((x, i) => `<div class="slot${wide}${i < S.step ? " filled" : ""}">${i < S.step ? paint(x) : ""}</div>`).join("");
    const tiles = r.tiles.map((t, k) => tile(paint(t.x, t.x.length > 1 && r.t === "build" ? [t.x.toLowerCase()] : []),
      `data-a="part" data-k="${k}"`, (t.i < S.step ? "gone " : "") + (r.t === "order" || t.x.length > 1 ? "word noeyes" : ""))).join("");
    const show = r.t === "build" ? `<button class="tile word" data-a="sayw" data-w="${esc(r.word)}">${speaker.replace(/#fff/g, "#232046").replace('aria-hidden="true"', 'aria-hidden="true" width="34" height="34"')}</button>` : "";
    return `${show}<div class="slots">${slots}</div><div class="opts">${tiles}</div>`;
  }
  if (r.t === "read" || r.t === "yn") {
    const words = r.text.split(" ").map((w) => `<button data-a="word" data-w="${esc(w.replace(/[^\w']/g, ""))}">${paint(w)}</button>`).join(" ");
    const foot = r.t === "read"
      ? `<button class="b3 wide" data-a="done">I read it!</button>`
      : `<div class="yn"><button class="b3" data-a="yn" data-v="1">Yes</button><button class="b3 coral" data-a="yn" data-v="0">No</button></div>`;
    return `<div class="read">${words}</div>${foot}`;
  }
  return "";
}

function win() {
  const apples = S.miss <= 1 ? 3 : S.miss <= 4 ? 2 : 1;
  finishIsland(S.kid.id, S.n, apples);
  fanfare();
  setTimeout(() => say(apples === 3 ? "Excellent!" : "Well done!"), 500);
  const colors = ["#FF5A4E", "#FFC93C", "#62CC4A", "#2F6DF6", "#8A4DF0", "#fff"];
  const conf = Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${colors[i % 6]};border-radius:${i % 2 ? "50%" : "3px"};animation-delay:${(i % 10) * 0.08}s"></i>`).join("");
  const nextBtn = S.n < 10 ? `<a class="b3 wide" href="#/play/${S.n + 1}">Дальше: остров ${S.n + 1}</a>` : "";
  root.insertAdjacentHTML("beforeend", `<div class="win"><div class="confetti">${conf}</div><div class="box">
    <h2>${apples === 3 ? "Excellent!" : "Well done!"}</h2>
    <p class="hint">${esc(ISLANDS[S.n - 1][0])} пройден</p>
    <div class="apples">${[1, 2, 3].map((k) => apple(k <= apples)).join("")}</div>
    ${nextBtn}<a class="b3 white wide" href="#/">На карту</a></div></div>`);
}

export function onPlayClick(e) {
  if (!S) return false;
  const b = e.target.closest("[data-a]");
  if (!b || !root.contains(b)) return false;
  const r = S.rounds[S.i], a = b.dataset.a;
  if (a === "again") say(r.speak);
  else if (a === "sayw" || a === "word") { say(b.dataset.w); b.classList.add("on"); }
  else if (a === "tap") {
    const l = r.letters[b.dataset.i];
    if (l.length > 1) say(l === "th" ? "th, this" : l === "sh" ? "sh, ship" : l === "ch" ? "ch, chip" : l === "ee" ? "ee, see" : "oo, moon"); else sayLetter(l);
    b.classList.add("ok"); S.tapped.add(b.dataset.i);
    if (S.tapped.size === r.letters.length) { ding(); next(1400); }
  } else if (a === "pick") {
    const i = Number(b.dataset.i), o = r.opts[i];
    if (r.mode === "letter") sayLetter(o); else if (r.mode === "word") say(o);
    if (i === r.answer) {
      good(b);
      if (r.mode === "team") { const w = root.querySelector(".big-word"); if (w) w.innerHTML = paint(r.show, [r.hide]); say(r.show); }
      next(1100);
    } else bad(b);
  } else if (a === "big" || a === "small") {
    sayLetter(b.dataset.l);
    if (a === "big") { root.querySelectorAll('[data-a="big"]').forEach((x) => x.classList.remove("ok")); S.sel = b; b.classList.add("ok"); return true; }
    if (!S.sel) { bad(b); return true; }
    if (S.sel.dataset.l === b.dataset.l) {
      ding(); S.sel.classList.add("gone"); b.classList.add("gone"); S.sel = null; S.step++;
      if (S.step === r.letters.length) next(500);
    } else { bad(b); S.sel.classList.remove("ok"); S.sel = null; }
  } else if (a === "part") {
    const t = r.tiles[b.dataset.k];
    const want = (r.parts || r.words)[S.step];
    if (t.x === want) {
      ding(); S.step++;
      if (r.t === "build" && t.x.length === 1) sayLetter(t.x); else say(t.x);
      if (S.step === (r.parts || r.words).length) { draw(false); setTimeout(() => say(r.word || r.speak), 300); next(1500); }
      else draw(false);
    } else bad(b);
  } else if (a === "done") { ding(); next(200); }
  else if (a === "yn") {
    if ((b.dataset.v === "1") === r.answer) { good(b); say(r.answer ? "Yes!" : "No!"); next(900); }
    else bad(b);
  }
  return true;
}

// Только для проверки на компьютере: состояние игры для скрипта-прохода.
if (location.hostname === "127.0.0.1") window.__feState = () => S;
