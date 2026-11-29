// Маршруты: #/ карта (или приветствие), #/play/n игра, #/adult взрослым,
// #/edit/id анкета, #/sheets и #/sheet/n листы для печати.
import { helloScreen, mapScreen, adultScreen, sheetsScreen, editScreen } from "./screens.js?v=aed412bb";
import { player, saveKid, exportText, importText } from "./store.js?v=aed412bb";
import { buildSheet, LESSONS } from "./lessons.js?v=aed412bb";
import { startIsland, onPlayClick } from "./play.js?v=aed412bb";
import { install, showInstallButtons } from "./install.js?v=aed412bb";
import { esc } from "./words.js?v=aed412bb";
import { say } from "./speech.js?v=aed412bb";

const root = document.getElementById("app");
let draft = null;

function sheetScreen(kid, n) {
  if (!(n >= 1 && n <= 10)) return null;
  return `<section class="adult"><div class="wrap">
    <div class="top noprint"><a class="b3 white round" href="#/sheets" aria-label="Назад">‹</a><h1>${n}. ${esc(LESSONS[n - 1][0])}</h1></div>
    <article class="sheet" style="background:#fff;border:3px solid var(--night);border-radius:20px">${buildSheet(kid, n)}</article>
    <div class="dock noprint"><button class="b3 plum" data-act="print">Печать или PDF</button></div>
  </div></section>`;
}

function render() {
  const [, page = "", id, n] = location.hash.split("/");
  const kid = player();
  let html = null;
  if (page !== "edit") draft = null;
  if (page === "edit") {
    const r = editScreen(id, draft && (draft.id === id || id === "new") ? draft : null);
    if (r) { draft = r.kid; html = r.html; }
  } else if (!kid) html = helloScreen();
  else if (page === "") html = mapScreen(kid);
  else if (page === "hello") html = helloScreen();
  else if (page === "adult") html = adultScreen(kid);
  else if (page === "sheets") html = sheetsScreen(kid);
  else if (page === "sheet") html = sheetScreen(kid, Number(id));
  else if (page === "play") {
    const k = Number(id);
    if (k >= 1 && k <= Math.min(10, kid.at)) { startIsland(root, kid, k); scrollTo(0, 0); return; }
  }
  if (html === null) { location.hash = "#/"; return; }
  root.innerHTML = html;
  showInstallButtons();
  if (page === "" && kid) {
    const now = root.querySelector(".node.now");
    if (now) setTimeout(() => now.scrollIntoView({ block: "center", behavior: "instant" in document.body.style ? "instant" : "auto" }), 30);
  } else scrollTo(0, 0);
}

function toast(text) {
  const t = document.createElement("div");
  t.className = "toast"; t.textContent = text;
  document.body.append(t);
  setTimeout(() => t.remove(), 2200);
}

function readForm(form) {
  for (const el of form.querySelectorAll("[data-f]")) {
    const f = el.dataset.f, i = Number(el.dataset.i);
    if (f === "role") draft.family[i].role = el.value;
    else if (f === "fname") draft.family[i].name = el.value;
    else draft[f] = el.value;
  }
}

document.addEventListener("click", (e) => {
  if (location.hash.startsWith("#/play/") && onPlayClick(e)) return;
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act, form = b.closest("form");
  if (form && draft) readForm(form);
  if (act === "boy") { draft.boy = b.dataset.v === "1"; render(); }
  else if (act === "addrow") { draft.family.push({ role: "brother", name: "" }); render(); root.querySelector(`[data-f="fname"][data-i="${draft.family.length - 1}"]`)?.focus(); }
  else if (act === "delrow") { draft.family.splice(Number(b.dataset.i), 1); render(); }
  else if (act === "adult") location.hash = "#/adult";
  else if (act === "install") install();
  else if (act === "closemodal") { if (e.target === b) b.closest(".sheet-modal")?.remove(); }
  else if (act === "print") window.print();
  else if (act === "reset") {
    const kid = player();
    if (confirm("Начать острова заново? Яблоки пропадут, имена останутся.")) { kid.done = []; kid.at = 1; kid.apples = {}; saveKid(kid); location.hash = "#/"; }
  } else if (act === "export") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([exportText()], { type: "application/json" }));
    a.download = `fatima-english-${new Date().toISOString().slice(0, 10)}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  }
});

root.addEventListener("change", async (e) => {
  if (e.target.dataset.act !== "import") return;
  const file = e.target.files[0];
  if (!file) return;
  try { importText(await file.text()); render(); toast("Копия загружена"); }
  catch { toast("Это не файл копии"); }
});

root.addEventListener("submit", (e) => {
  e.preventDefault();
  readForm(e.target);
  draft.name = draft.name.trim();
  if (!draft.name) { toast("Напишите имя ребёнка"); return; }
  draft.family = draft.family.filter((f) => f.name.trim());
  draft.apples = draft.apples || {};
  saveKid(draft);
  const first = !location.hash.includes(draft.id);
  draft = null;
  location.hash = first ? "#/play/1" : "#/adult";
  if (first) say("Let's play!");
  else toast("Сохранено");
});

addEventListener("hashchange", render);
render();
