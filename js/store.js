// Успехи на этом телефоне: яблоки за каждый уровень. Без имён и анкет.
const KEY = "fatima-english.v2";

function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); return d && typeof d.apples === "object" ? d : { apples: {} }; }
  catch { return { apples: {} }; }
}
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* память закрыта: игра идёт без сохранения */ } }

export const applesOf = (sec, n) => load().apples[`${sec}-${n}`] || 0;
export const isOpen = (sec, n) => n === 1 || applesOf(sec, n - 1) > 0;
export const doneCount = (sec) => [1, 2, 3, 4, 5].filter((n) => applesOf(sec, n) > 0).length;
export const totalApples = () => Object.values(load().apples).reduce((a, b) => a + b, 0);

// Лучший результат остаётся.
export function finishLevel(sec, n, apples) {
  const d = load(), k = `${sec}-${n}`;
  d.apples[k] = Math.max(d.apples[k] || 0, apples);
  save(d);
}
export function resetAll() { save({ apples: {} }); }
