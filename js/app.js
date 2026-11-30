// Маршруты: #/ главный, #/s/раздел уровни, #/play/раздел/n игра.
import { homeScreen, sectionScreen } from "./screens.js?v=1207db80";
import { startLevel, onPlayClick } from "./play.js?v=1207db80";
import { sectionById } from "./levels.js?v=1207db80";
import { isOpen, resetAll } from "./store.js?v=1207db80";
import { install, showInstallButtons } from "./install.js?v=1207db80";

const root = document.getElementById("app");

function render() {
  const [, page = "", id, n] = location.hash.split("/");
  let html = null;
  if (page === "") html = homeScreen();
  else if (page === "s") html = sectionScreen(id);
  else if (page === "play") {
    const k = Number(n);
    if (sectionById(id) && k >= 1 && k <= 5 && isOpen(id, k)) { startLevel(root, id, k); scrollTo(0, 0); return; }
  }
  if (html === null) { location.replace("#/"); return; }
  root.innerHTML = html;
  showInstallButtons();
  scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  if (location.hash.startsWith("#/play/") && onPlayClick(e)) return;
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;
  if (act === "install") install();
  else if (act === "closemodal") { if (e.target === b) b.closest(".sheet-modal")?.remove(); }
  else if (act === "reset" && confirm("Начать заново? Все яблоки на этом телефоне пропадут.")) { resetAll(); render(); }
});

addEventListener("hashchange", render);
render();
