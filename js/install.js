// Установка на телефон: кнопка Android/Chrome и подсказка для iPhone.
let prompt = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

export function showInstallButtons() {
  const can = !standalone() && (prompt || ios());
  document.querySelectorAll('[data-act="install"]').forEach((b) => b.classList.toggle("hide", !can));
}

addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); prompt = e; showInstallButtons(); });
addEventListener("appinstalled", () => { prompt = null; showInstallButtons(); });

export async function install() {
  if (prompt) {
    prompt.prompt();
    await prompt.userChoice.catch(() => null);
    prompt = null; showInstallButtons();
    return;
  }
  document.body.insertAdjacentHTML("beforeend", `<div class="sheet-modal" data-act="closemodal"><div class="box">
    <h2>Установить на iPhone</h2>
    <ol><li>Внизу нажмите «Поделиться» (квадрат со стрелкой).</li>
    <li>Выберите «На экран Домой».</li><li>Нажмите «Добавить».</li></ol>
    <p class="hint">На экране появится значок Fatima English. Игра откроется без браузера.</p>
    <button class="b3 wide" data-act="closemodal">Понятно</button></div></div>`);
}

if ("serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").catch(() => {});
  // Новая версия: перезагрузить один раз, чтобы файлы не смешались (скилл «Выкладка», 5).
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) location.reload(); });
}
