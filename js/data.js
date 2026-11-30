// Буквы, слова-картинки, семьи слогов, частые слова и общие помощники.

export const ABC = "abcdefghijklmnopqrstuvwxyz".split("");
export const VOWELS = "aeiou";

// Каждой букве слово с картинкой (рисунок в pics.js). x стоит в конце слова: box.
export const KEY = {
  a: "apple", b: "ball", c: "cat", d: "dog", e: "egg", f: "fish", g: "gift", h: "hat",
  i: "ink", j: "jam", k: "kite", l: "leaf", m: "moon", n: "nut", o: "orange", p: "pig",
  q: "queen", r: "rain", s: "sun", t: "tree", u: "umbrella", v: "van", w: "web", x: "box",
  y: "yoyo", z: "zip",
};
// Как голос читает слово (у yoyo своя запись).
export const SAY = { yoyo: "yo-yo" };

// 5 групп букв: 5 уровней в разделах «Буквы» и «Звуки».
export const GROUPS = ["abcde", "fghij", "klmno", "pqrst", "uvwxyz"].map((g) => g.split(""));

// Семьи слогов: начало + конец = слово. Два конца на уровень.
export const FAMILIES = {
  at: "cat hat bat mat rat sat", an: "can fan pan van ran man",
  it: "sit hit bit fit kit pit", in: "pin bin fin tin win",
  ed: "bed red fed led", en: "ten hen pen den",
  op: "top hop mop pop", ot: "hot pot dot not got",
  ug: "bug hug mug rug jug", un: "sun bun fun run",
};
export const SYL_LEVELS = [["at", "an"], ["it", "in"], ["ed", "en"], ["op", "ot"], ["ug", "un"]];

// Слова из трёх букв с картинками.
export const CVC_A = "cat hat jam van bag map".split(" ");
export const CVC_EIOU = "bed pen hen web pig zip dog box fox pot sun bus cup nut bug".split(" ");

// Частые слова: их читают целиком.
export const SIGHT_1 = "I a the is and see my it".split(" ");
export const SIGHT_2 = "can we go to in on no yes up".split(" ");

// Предложения с картинкой для «да или нет».
export const SENTENCES = [
  ["I see a cat.", "cat"], ["It is a dog.", "dog"], ["I see the sun.", "sun"],
  ["It is a big bus.", "bus"], ["My hat is red.", "hat"], ["I see a fish.", "fish"],
  ["It is a pig.", "pig"], ["I see a cup.", "cup"],
];
export const ORDER = ["I see a cat.", "It is my dog.", "I can go.", "We see the sun.", "My cup is red."];

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// Гласные Коралл, согласные Синий (брендбук).
export function paint(word) {
  return [...word].map((ch) => /[a-z]/i.test(ch)
    ? `<span class="${VOWELS.includes(ch.toLowerCase()) ? "v" : "c"}">${ch}</span>` : esc(ch)).join("");
}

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
