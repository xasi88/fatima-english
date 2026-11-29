// Слова, буквы, звуки и раскраска букв для листов уроков.
import { ROLES, latin } from "./store.js?v=7344af0d";

export const VOWELS = "aeiou";
export const ABC = "abcdefghijklmnopqrstuvwxyz".split("");

export const LETTER = {
  a: ["ay", "/æ/", "apple"], b: ["bee", "/b/", "ball"], c: ["see", "/k/", "cat"], d: ["dee", "/d/", "dog"],
  e: ["ee", "/e/", "egg"], f: ["ef", "/f/", "fish"], g: ["jee", "/g/", "go"], h: ["aitch", "/h/", "home"],
  i: ["eye", "/ɪ/", "it"], j: ["jay", "/dʒ/", "jump"], k: ["kay", "/k/", "kid"], l: ["el", "/l/", "look"],
  m: ["em", "/m/", "milk"], n: ["en", "/n/", "no"], o: ["oh", "/ɒ/", "on"], p: ["pee", "/p/", "pen"],
  q: ["cue", "/kw/", "queen"], r: ["ar", "/r/", "red"], s: ["es", "/s/", "sun"], t: ["tee", "/t/", "ten"],
  u: ["you", "/ʌ/", "up"], v: ["vee", "/v/", "van"], w: ["double-you", "/w/", "water"], x: ["ex", "/ks/", "box"],
  y: ["why", "/j/", "yes"], z: ["zed", "/z/", "zoo"],
};

// Частые слова: ребёнок встречает их сейчас и постоянно.
export const TOP = (
  "I a the and is my you see can go to we it in on at he she me no yes look like big little red " +
  "up here this that what who are was said have one two come play run mom dad cat dog sun bed " +
  "fish home book ball milk apple good day"
).split(" ");

// Простые слова для звуков по буквам (урок 3).
export const CVC = "cat dog sun bed pen big red hat pig box cup ten bus mum dad map sit hot leg fun jam".split(" ");

export const BASIC = {
  sh: "she shop fish ship wash", ch: "chip chat much lunch chin", th: "this that the thin bath",
  ck: "duck back sock kick black", ng: "sing king long ring song", ee: "see tree green sheep feet",
  oo: "moon food look book zoo", wh: "what when white who where",
};
export const HARD = {
  ai: "rain mail paint", ay: "day play say", ea: "tea read eat", oa: "boat coat road",
  ow: "snow cow show", ou: "out house mouse", ar: "car star park", or: "for short horse",
  er: "her sister teacher", ir: "girl bird first", ur: "fur turn nurse", igh: "high light night",
};
export const MAGIC_E = "cake name like time home nose cute tube".split(" ");
export const TRICKY = "the said was one two you they are come some do of".split(" ");

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Раскраска: гласные Томат, согласные Океан, сочетания на Солнце.
export function paint(word, patterns = []) {
  const pats = [...patterns].sort((a, b) => b.length - a.length);
  let out = "", i = 0;
  const low = word.toLowerCase();
  while (i < word.length) {
    const p = pats.find((x) => low.startsWith(x, i));
    if (p) { out += `<span class="dg">${letters(word.slice(i, i + p.length))}</span>`; i += p.length; }
    else { out += letters(word[i]); i += 1; }
  }
  return out;
}
function letters(s) {
  return [...s].map((ch) => {
    if (!/[a-z]/i.test(ch)) return esc(ch);
    return `<span class="${VOWELS.includes(ch.toLowerCase()) ? "v" : "c"}">${ch}</span>`;
  }).join("");
}

const cap = (s) => s.trim().split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

// Личные слова ребёнка: имя, семья, любимые слова. Всё латиницей.
export function personal(kid) {
  const name = cap(latin(kid.name || "")) || "Child";
  const surname = cap(latin(kid.surname || ""));
  const family = (kid.family || [])
    .filter((f) => f.name && f.name.trim())
    .map((f) => {
      const r = ROLES.find((x) => x[0] === f.role) || ROLES[0];
      return { role: r[2], ru: r[1], name: cap(latin(f.name)) };
    });
  const likes = (kid.likes || "").split(/[,;\n]/).map((s) => latin(s.trim())).filter(Boolean);
  const names = [name, surname, ...family.map((f) => f.name)].filter(Boolean);
  const en = [...new Set([...family.map((f) => f.role), ...likes])];
  const all = [...names, ...en];
  return { name, surname, family, likes, names, en, all: [...new Set(all)], he: kid.boy ? "he" : "she", He: kid.boy ? "He" : "She", boy: !!kid.boy };
}

// Одинаковый порядок для одного ребёнка и урока: лист не меняется сам.
export function seeded(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}
export function shuffle(arr, rnd) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Имена читаются не по английским правилам (Murad, Zarema): в них выделяем только sh и ch.
export const NAME_PATS = ["sh", "ch"];
export function paintW(w, pats, names = []) {
  const bare = w.replace(/[^a-z]/gi, "");
  return paint(w, names.includes(bare) ? pats.filter((x) => NAME_PATS.includes(x)) : pats);
}
export const paintText = (s, pats, names) => s.split(" ").map((w) => paintW(w, pats, names)).join(" ");

export function withPattern(words, p) { return words.filter((w) => w.toLowerCase().includes(p)); }
