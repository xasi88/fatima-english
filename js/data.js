// Программа (docs/Программа.md): буквы A-Z, звуки A-Z, сложные звуки, слоги, слова и истории.
// Основа: британская Letters and Sounds и план Фатимы из 10 уроков.

export const ABC = "abcdefghijklmnopqrstuvwxyz".split("");
export const VOWELS = "aeiou";

// Слово-картинка для каждой буквы. x стоит в конце слова: box.
export const KEY = {
  a: "apple", b: "ball", c: "cat", d: "dog", e: "egg", f: "fish", g: "gift", h: "hat",
  i: "ink", j: "jam", k: "kite", l: "leaf", m: "moon", n: "nut", o: "orange", p: "pig",
  q: "queen", r: "rain", s: "sun", t: "tree", u: "umbrella", v: "van", w: "web", x: "box",
  y: "yoyo", z: "zip",
};
// Как голос читает слово (у yoyo своя запись).
export const SAY = { yoyo: "yo-yo" };

// Звуки букв: 3 слова на звук. Звук x стоит в конце слова. Без людей и частей тела: их не рисуем.
export const SOUND_WORDS = {
  a: "apple ant bag", b: "ball bus bed", c: "cat cup cap", d: "dog duck desk", e: "egg hen bed",
  f: "fish fox fan", g: "gift goat gum", h: "hat hen horse", i: "ink pig zip", j: "jam jug jet",
  k: "kite kettle key", l: "leaf lion lamp", m: "moon map mug", n: "nut net nest", o: "orange fox dog",
  p: "pig pen pot", q: "queen quilt quack", r: "rain rat rabbit", s: "sun sock six", t: "tree ten tent",
  u: "umbrella cup bus", v: "van vase vest", w: "web worm watch", x: "box fox six", y: "yoyo yak yarn",
  z: "zip zebra zoo",
};
// У гласных и x ищем звук в любом месте слова, у других букв в начале.
export const SOUND_INSIDE = new Set([..."aeioux"]);

// Сложные звуки: id, как пишется, 3 слова, чем звучит. «A» значит имя буквы: в cake звук как в названии A.
export const DIGRAPHS = [
  ["sh", "sh", "ship fish shell"], ["ch", "ch", "chick chair cheese"], ["th", "th", "bath moth three"],
  ["ng", "ng", "ring wing swing"], ["ck", "ck", "duck sock clock"], ["ee", "ee", "tree bee sheep"],
  ["oo", "oo", "moon zoo spoon"], ["oo2", "oo", "book hook wood"], ["ai", "ai", "rain snail train"],
  ["oa", "oa", "boat goat coat"], ["igh", "igh", "light night high"], ["ar", "ar", "car jar farm"],
  ["or", "or", "fork horn corn"], ["ur", "ur", "turtle purse burger"], ["ow", "ow", "cow owl crown"],
  ["oi", "oi", "coin oil soil"], ["a_e", "a_e", "cake gate snake"], ["i_e", "i_e", "bike kite five"],
  ["o_e", "o_e", "bone rose hole"], ["u_e", "u_e", "cube tube flute"],
].map(([id, g, w]) => ({ id, g, words: w.split(" ") }));

// Чем звучит звук: ключ записи. Двойные гласные звучат как имя буквы, ow и oi своим словом.
export const SOUND_OF = {
  ...Object.fromEntries(ABC.map((l) => [l, "sound:" + l])),
  sh: "sound:sh", ch: "sound:ch", th: "sound:th", ng: "sound:ng", ck: "sound:k",
  ee: "sound:ee", oo: "sound:oo", oo2: "sound:oo2", ar: "sound:ar", or: "sound:or", ur: "sound:ur",
  ai: "A", a_e: "A", igh: "I", i_e: "I", oa: "O", o_e: "O", u_e: "U", ow: "cow", oi: "coin",
};

// Есть ли звук (написание) в слове: a_e значит a, одна буква, e в конце.
export function hasGraph(word, g) {
  if (g.includes("_")) return new RegExp(`${g[0]}[^aeiou]e$`).test(word);
  return word.includes(g);
}

// Слоги: начало + конец = слово.
export const BLEND_LEVELS = [
  { name: "-at -an", w: "c+at h+at m+at r+at f+an v+an p+an m+an" },
  { name: "-it -in", w: "s+it h+it k+it p+it p+in b+in f+in t+in" },
  { name: "-ed -en", w: "b+ed r+ed f+ed l+ed t+en h+en p+en d+en" },
  { name: "-op -ot", w: "t+op h+op m+op p+op h+ot p+ot d+ot g+ot" },
  { name: "-ug -un", w: "b+ug h+ug m+ug r+ug j+ug s+un b+un r+un" },
  { name: "cat pig sun", w: "c+at p+ig s+un b+ed d+og c+up m+ap n+et" },
  { name: "fr cr dr fl", w: "fr+og cr+ab dr+um fl+ag sp+ot st+op pl+um sn+ap" },
  { name: "nd lk nt mp", w: "s+and m+ilk t+ent l+amp n+est d+esk b+elt j+ump" },
  { name: "sh ch th", w: "sh+ip ch+ip th+in sh+op f+ish d+uck r+ing ch+ick" },
  { name: "sun-set", w: "sun+set rab+bit pic+nic bas+ket pump+kin mag+net" },
].map((l) => ({ name: l.name, parts: l.w.split(" ").map((x) => x.split("+")) }));

// Частые слова: их читают целиком (Letters and Sounds, «трудные слова»).
export const SIGHT = [
  "I a the to and is it in my see", "we he she me be go no so do you",
  "was are all they said have like come some what", "here there where one two look who your of were",
].map((s) => s.split(" "));

// Предложения с живой записью (Tatoeba) и картинкой для «да или нет».
export const SENTENCES = [
  ["I see a bus.", "bus"], ["This is a pig.", "pig"], ["My dog is big.", "dog"], ["The sun is up.", "sun"],
  ["This is a hat.", "hat"], ["I see a tree.", "tree"], ["This is a fox.", "fox"], ["My cat is big.", "cat"],
  ["This is a ball.", "ball"], ["I like fish.", "fish"],
];
export const ORDER = ["I can go.", "I can run.", "Go to bed.", "I see a box.", "This is a pen.", "My dog is big.", "I like fish.", "The sun is up."];

// Маленькие истории: каждая фраза с живой записью Tatoeba. В конце вопрос: о ком история.
export const STORIES = [
  { name: "My cat", pic: "cat", text: ["I have a cat.", "The cat is black.", "The cat is on the mat.", "The cat is sleeping.", "I like cats."] },
  { name: "My dog", pic: "dog", text: ["I have a dog.", "The dog is big.", "Dogs can swim.", "I can swim.", "We are happy."] },
  { name: "Fish", pic: "fish", text: ["I like fish.", "Fish can swim.", "The sea is blue.", "I can swim.", "I am happy."] },
  { name: "The sun", pic: "sun", text: ["The sun is up.", "I like the sun.", "We can go.", "Let's go.", "Look at me."] },
  { name: "Rain", pic: "rain", text: ["It is raining.", "The dog is sleeping.", "The cat is sleeping.", "I am happy.", "This is fun."] },
];

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Гласные Коралл, согласные Синий (брендбук).
export function paint(word) {
  return [...word].map((ch) => /[a-z]/i.test(ch)
    ? `<span class="${VOWELS.includes(ch.toLowerCase()) ? "v" : "c"}">${ch}</span>` : esc(ch)).join("");
}

// Ключ записи: одна большая буква = название буквы, sound:x = звук, иначе текст без точки в конце.
export function clipKey(text) {
  const t = String(text).trim().replace(/[.!?]+$/, "");
  return /^[A-Z]$/.test(t) ? "letter:" + t.toLowerCase() : t.toLowerCase();
}
// Какие записи прозвучат для текста: целиком или по частям «A. apple».
export function partsOf(text, have) {
  if (!text) return [];
  const whole = clipKey(text);
  if (have(whole)) return [whole];
  return String(text).split(/[.!?]\s+|:\s+/).map(clipKey).filter(have);
}
// Слова предложения без знаков: для записей по одному слову.
export const wordsOf = (s) => s.replace(/[.!?,]/g, "").split(" ");

export function seeded(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

export function shuffle(arr, rnd) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
