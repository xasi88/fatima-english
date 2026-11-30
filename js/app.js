// Маршруты: #/ главный, #/s/раздел уровни, #/play/раздел/n игра.
import { homeScreen, sectionScreen, drawRails } from "./screens.js?v=2c2adee7";
import { startLevel, onPlayClick } from "./play.js?v=2c2adee7";
import { sectionById, levelCount } from "./levels.js?v=2c2adee7";
import { isOpen, resetAll } from "./store.js?v=2c2adee7";
import { install, showInstallButtons } from "./install.js?v=2c2adee7";
import { esc } from "./data.js?v=2c2adee7";

const root = document.getElementById("app");

function render() {
  const [, page = "", id, n] = location.hash.split("/");
  let html = null;
  if (page === "") html = homeScreen();
  else if (page === "s") html = sectionScreen(id);
  else if (page === "play") {
    const k = Number(n);
    if (sectionById(id) && k >= 1 && k <= levelCount(id) && isOpen(id, k)) { startLevel(root, id, k); scrollTo(0, 0); return; }
  }
  if (html === null) { location.replace("#/"); return; }
  root.innerHTML = html;
  drawRails(root);
  showInstallButtons();
  scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  if (location.hash.startsWith("#/play/") && onPlayClick(e)) return;
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;
  if (act === "install") install();
  else if (act === "credits") credits();
  else if (act === "closemodal") { if (e.target === b) b.closest(".sheet-modal")?.remove(); }
  else if (act === "reset" && confirm("Начать заново? Все яблоки на этом телефоне пропадут.")) { resetAll(); render(); }
});

// Чьи голоса: лицензии CC BY и CC BY-SA требуют назвать авторов записей.
async function credits() {
  let clips = {};
  try { clips = (await (await fetch("audio/index.json")).json()).clips; } catch { /* без сети список из кэша */ }
  const by = new Map();
  for (const c of Object.values(clips)) {
    const k = `${c.author || "автор не указан"} (${c.license || "открытая лицензия"})`;
    if (!by.has(k)) by.set(k, c.src);
  }
  const list = [...by].map(([k, src]) => `<li><a href="${esc(src)}" target="_blank" rel="noopener">${esc(k)}</a></li>`).join("");
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-modal" data-act="closemodal"><div class="box credits">
    <h2>Голоса и картинки</h2>
    <p class="hint">Слова читают живые люди. Записи взяты с Wiktionary, Wikimedia Commons и Tatoeba по открытым лицензиям. Картинки нарисованы для этого приложения.</p>
    <ol>${list}</ol>
    <button class="b3 wide" data-act="closemodal">Понятно</button></div></div>`);
}

addEventListener("hashchange", render);
addEventListener("resize", () => drawRails(root));
document.fonts?.ready.then(() => drawRails(root));
render();
