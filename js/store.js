// Хранение детей в браузере телефона (localStorage). Облака нет: решение автора.
const KEY = "fatima-english.v1";

export const ROLES = [
  ["mom", "Мама", "Mom"], ["dad", "Папа", "Dad"],
  ["brother", "Брат", "Brother"], ["sister", "Сестра", "Sister"],
  ["grandma", "Бабушка", "Grandma"], ["grandpa", "Дедушка", "Grandpa"],
  ["uncle", "Дядя", "Uncle"], ["aunt", "Тётя", "Aunt"],
  ["friend", "Друг", "Friend"], ["teacher", "Учитель", "Teacher"],
];

function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { kids: [] }; }
  catch { return { kids: [] }; }
}
function write(db) { localStorage.setItem(KEY, JSON.stringify(db)); }

export function newKid() {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name: "", surname: "", boy: false,
    family: [{ role: "mom", name: "" }, { role: "dad", name: "" }],
    likes: "", done: [], at: 1, apples: {},
  };
}
export const kids = () => read().kids;
export const getKid = (id) => read().kids.find((k) => k.id === id);

export function saveKid(kid) {
  const db = read();
  const i = db.kids.findIndex((k) => k.id === kid.id);
  if (i < 0) db.kids.push(kid); else db.kids[i] = kid;
  write(db);
}
export function removeKid(id) {
  const db = read();
  db.kids = db.kids.filter((k) => k.id !== id);
  write(db);
}
export function toggleDone(id, n) {
  const kid = getKid(id);
  if (!kid) return;
  const has = kid.done.includes(n);
  kid.done = has ? kid.done.filter((x) => x !== n) : [...kid.done, n].sort((a, b) => a - b);
  kid.at = has ? n : Math.min(10, n + 1);
  saveKid(kid);
  return !has;
}

// Остров пройден: яблоки (лучший результат), следующий остров открыт.
export function finishIsland(id, n, apples) {
  const kid = getKid(id);
  if (!kid) return;
  kid.apples = kid.apples || {};
  kid.apples[n] = Math.max(kid.apples[n] || 0, apples);
  if (!kid.done.includes(n)) kid.done = [...kid.done, n].sort((a, b) => a - b);
  kid.at = Math.max(kid.at || 1, Math.min(10, n + 1));
  saveKid(kid);
}
export const appleCount = (kid) => Object.values(kid.apples || {}).reduce((a, b) => a + b, 0);
export const player = () => kids()[0] || null;

export const exportText = () => JSON.stringify(read(), null, 1);
export function importText(text) {
  const db = JSON.parse(text);
  if (!db || !Array.isArray(db.kids)) throw new Error("bad file");
  const cur = read();
  for (const k of db.kids) {
    const i = cur.kids.findIndex((x) => x.id === k.id);
    if (i < 0) cur.kids.push(k); else cur.kids[i] = k;
  }
  write(cur);
  return db.kids.length;
}

// Кириллица в латиницу: Фатима вводит имя как привыкла, ребёнок читает латиницу.
const T = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y",
  к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f",
  х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya", ӏ: "",
};
export function latin(s) {
  if (!/[а-яё]/i.test(s)) return s;
  return s.replace(/[а-яёӏ]/gi, (ch) => {
    const low = ch.toLowerCase();
    const r = T[low] ?? ch;
    return ch === low ? r : r.charAt(0).toUpperCase() + r.slice(1);
  });
}
