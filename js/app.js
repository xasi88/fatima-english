// Маршруты и действия. Экраны: #/ дети, #/kid/id, #/edit/id, #/lesson/id/n
import { listScreen, kidScreen, editScreen, saveKid, removeKid } from "./screens.js?v=7344af0d";
import { getKid, toggleDone, exportText, importText } from "./store.js?v=7344af0d";
import { LESSONS, buildSheet } from "./lessons.js?v=7344af0d";
import { esc } from "./words.js?v=7344af0d";
import { VERSION } from "./version.js?v=7344af0d";

const root = document.getElementById("app");
let draft = null;

function lessonScreen(id, n) {
  const k = getKid(id);
  if (!k || !(n >= 1 && n <= 10)) return null;
  const done = k.done.includes(n);
  const prev = n > 1 ? n - 1 : 10, next = n < 10 ? n + 1 : 1;
  return `
    <div class="top"><a class="btn back" href="#/kid/${k.id}" aria-label="Назад">‹</a>
      <h1>${esc(k.name)} · ${n}</h1>
      <button class="btn small ${done ? "ok" : ""}" data-act="done" data-n="${n}">${done ? "Пройден ✓" : "Пройден?"}</button></div>
    <article class="sticker sheet appear">${buildSheet(k, n)}</article>
    <p class="hint noprint" style="margin-top:12px">${esc(LESSONS[n - 1][0])}. Лист меняется только после правки слов ребёнка.</p>
    <div class="dock three">
      <a class="btn" href="#/lesson/${k.id}/${prev}" aria-label="Урок ${prev}">‹ ${prev}</a>
      <button class="btn main" data-act="print">Печать</button>
      <a class="btn" href="#/lesson/${k.id}/${next}" aria-label="Урок ${next}">${next} ›</a></div>`;
}

function render() {
  const [, page, id, n] = location.hash.split("/");
  let html = null;
  if (!page) html = listScreen();
  else if (page === "kid") html = kidScreen(id);
  else if (page === "lesson") html = lessonScreen(id, Number(n));
  else if (page === "edit") {
    const r = editScreen(id, draft && (draft.id === id || id === "new") ? draft : null);
    if (r) { draft = r.kid; html = r.html; }
  }
  if (page !== "edit") draft = null;
  if (html === null) { location.hash = "#/"; return; }
  root.innerHTML = `<div class="wrap">${html}<p class="hint noprint" style="margin-top:32px">Версия ${VERSION}</p></div>`;
  window.scrollTo(0, 0);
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

root.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act, form = b.closest("form");
  if (form && draft) readForm(form);
  if (act === "boy") { draft.boy = b.dataset.v === "1"; render(); }
  else if (act === "addrow") { draft.family.push({ role: "brother", name: "" }); render(); root.querySelector(`[data-f="fname"][data-i="${draft.family.length - 1}"]`)?.focus(); }
  else if (act === "delrow") { draft.family.splice(Number(b.dataset.i), 1); render(); }
  else if (act === "delkid") {
    if (confirm(`Удалить ${draft.name}? Листы этого ребёнка пропадут.`)) { removeKid(draft.id); draft = null; location.hash = "#/"; }
  }
  else if (act === "done") {
    const [, , id, n] = location.hash.split("/");
    const on = toggleDone(id, Number(n));
    render(); toast(on ? "Урок отмечен" : "Отметка снята");
  }
  else if (act === "print") window.print();
  else if (act === "export") {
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
  try { const n = importText(await file.text()); render(); toast(`Загружено детей: ${n}`); }
  catch { toast("Это не файл копии"); }
});

root.addEventListener("submit", (e) => {
  e.preventDefault();
  readForm(e.target);
  draft.name = draft.name.trim();
  if (!draft.name) { toast("Напишите имя ребёнка"); return; }
  draft.family = draft.family.filter((f) => f.name.trim());
  saveKid(draft);
  const id = draft.id;
  draft = null;
  location.hash = `#/kid/${id}`;
  toast("Сохранено");
});

addEventListener("hashchange", render);
render();
