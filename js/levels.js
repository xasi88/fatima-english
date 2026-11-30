// 4 раздела по 5 уровней: буквы, звуки, слоги, слова. Уровень: список раундов-игр.
import { ABC, KEY, SAY, GROUPS, FAMILIES, SYL_LEVELS, CVC_A, CVC_EIOU, SIGHT_1, SIGHT_2, SENTENCES, ORDER, shuffle } from "./data.js?v=1207db80";
import { hasPic } from "./pics.js?v=1207db80";

const up = (l) => l.toUpperCase();
const sayW = (w) => SAY[w] || w;
const groupName = (g) => g.map(up).join(" ");

export const SECTIONS = [
  { id: "letters", ru: "Буквы", en: "Letters", color: "coral", sample: "Aa",
    names: GROUPS.map(groupName), about: "Большие и маленькие буквы, их имена" },
  { id: "sounds", ru: "Звуки", en: "Sounds", color: "blue", sample: "b", samplePic: "ball",
    names: GROUPS.map(groupName), about: "С какой буквы начинается слово" },
  { id: "syllables", ru: "Слоги", en: "Blend", color: "plum", sample: "c+at",
    names: SYL_LEVELS.map((p) => p.map((r) => "-" + r).join("  ")), about: "Склеиваем звуки в слово" },
  { id: "words", ru: "Слова", en: "Words", color: "grass", sample: "cat", samplePic: "cat",
    names: ["cat hat jam", "dog sun pig", "the and see", "can go yes", "I see a cat."], about: "Читаем слова и предложения" },
];
export const sectionById = (id) => SECTIONS.find((s) => s.id === id);

// Варианты ответа: верный и n-1 других, перемешаны.
function choose(rnd, answer, pool, n = 3) {
  const others = shuffle([...new Set(pool)].filter((x) => x !== answer), rnd).slice(0, n - 1);
  const opts = shuffle([answer, ...others], rnd);
  return { opts, answer: opts.indexOf(answer) };
}
const cycle = (arr, k) => arr[k % arr.length];

// Раунды
const meet = (items, ask, ru, speak) => ({ t: "meet", items, ask, ru, speak });
function pick(rnd, { answer, pool, n = 3, show = null, kind, label = (x) => x, say = (x) => x, picOf = null, ask, ru, speak }) {
  const c = choose(rnd, answer, pool, n);
  return { t: "pick", kind, show, ask, ru, speak, answer: c.answer,
    opts: c.opts.map((x) => ({ label: kind === "pic" ? "" : label(x), pic: picOf ? picOf(x) : "", say: say(x) })) };
}
const build = (word, rnd, pic = "") => ({ t: "build", word, pic, ask: "Build the word", ru: "Собери слово по буквам",
  speak: `Build the word: ${word}`, tiles: shuffle([...word].map((x, i) => ({ x, i })), rnd) });

function letters(g, rnd) {
  const s = shuffle(g, rnd);
  const findBig = (l) => pick(rnd, { answer: up(l), pool: [...g.map(up), ...shuffle(ABC, rnd).slice(0, 4).map(up)], n: 4, kind: "letter",
    say: (x) => x, ask: `Find ${up(l)}`, ru: "Найди большую букву", speak: `Find the letter ${up(l)}` });
  const findSmall = (l) => pick(rnd, { answer: l, pool: [...g, ...shuffle(ABC, rnd).slice(0, 4)], n: 4, kind: "letter",
    say: up, ask: `Find ${l}`, ru: "Найди маленькую букву", speak: `Find the small letter ${up(l)}` });
  const match = (l) => pick(rnd, { answer: l, pool: [...g, ...ABC], kind: "letter", say: up, show: { label: up(l), say: up(l) },
    ask: "Big and small", ru: "Найди маленькую пару", speak: `${up(l)}. Find the small letter.` });
  return [
    meet(g.map((l) => ({ label: up(l) + l, say: up(l) })), "Meet the letters", "Нажми на каждую букву", "Tap each letter"),
    findBig(s[0]), findBig(s[1]),
    { t: "pair", letters: shuffle(g, rnd).slice(0, 4), ask: "Big and small", ru: "Нажми большую букву, потом её маленькую", speak: "Match big and small letters" },
    match(s[2]), match(cycle(s, 3)), findSmall(cycle(s, 4)), findSmall(s[0]),
  ];
}

function sounds(g, rnd) {
  const gs = g.filter((l) => l !== "x"); // x стоит в конце слова box
  const s = shuffle(gs, rnd);
  const picPool = ABC.filter((l) => l !== "x");
  const first = (l) => pick(rnd, { answer: l, pool: gs, kind: "letter", say: (x) => `${up(x)}. ${sayW(KEY[x])}`,
    show: { pic: KEY[l], say: sayW(KEY[l]) }, ask: "First letter?", ru: "Какая буква первая в слове?", speak: `${sayW(KEY[l])}. What is the first letter?` });
  const findPic = (l) => pick(rnd, { answer: l, pool: picPool, kind: "pic", picOf: (x) => KEY[x], say: (x) => sayW(KEY[x]),
    show: { label: up(l) + l, say: up(l) }, ask: `${up(l)} is for...`, ru: "Какая картинка на эту букву?", speak: `Which picture starts with ${up(l)}?` });
  return [
    meet(g.map((l) => ({ label: up(l) + l, pic: KEY[l], say: `${up(l)}. ${sayW(KEY[l])}` })), "Letters and words", "Нажми: буква скажет своё слово", "Tap each picture"),
    first(s[0]), findPic(s[1]), first(s[2]), findPic(s[3]), first(cycle(s, 4)), findPic(s[0]), first(s[1]),
  ];
}

function syllables([r1, r2], rnd) {
  const w1 = FAMILIES[r1].split(" "), w2 = FAMILIES[r2].split(" ");
  const on = (w, r) => w.slice(0, w.length - r.length);
  const glue = (w, r) => ({ t: "glue", on: on(w, r), rime: r, word: w, pic: hasPic(w) ? w : "",
    ask: "Blend", ru: "Нажми на стрелку: звуки склеятся в слово", speak: "Blend the sounds" });
  const make = (w, r, ws) => pick(rnd, { answer: on(w, r), pool: ws.map((x) => on(x, r)), kind: "letter", say: (x) => x + r,
    show: { label: "_" + r, pic: hasPic(w) ? w : "", say: w }, ask: "Make the word", ru: "Послушай слово и выбери первую букву", speak: `Make the word: ${w}` });
  const hear = (w, ws) => pick(rnd, { answer: w, pool: ws, kind: "word", ask: "Listen and find", ru: "Послушай и найди слово", speak: w });
  const pw = (ws) => shuffle(ws.filter(hasPic), rnd)[0] || ws[0];
  const a = shuffle(w1, rnd), b = shuffle(w2, rnd);
  return [
    glue(pw(w1), r1), glue(pw(w2), r2),
    make(a[0], r1, w1), make(b[0], r2, w2), hear(a[1], w1), hear(b[1], w2), make(a[2], r1, w1),
    pick(rnd, { answer: r1, pool: [r2], n: 2, kind: "word", label: (x) => "-" + x, say: () => "",
      show: { label: a[3], say: a[3] }, ask: "Which ending?", ru: "Какой конец у этого слова?", speak: `${a[3]}. Which ending?` }),
  ];
}

function cvc(words, rnd) {
  const s = shuffle(words, rnd);
  const all = [...CVC_A, ...CVC_EIOU];
  const readPic = (w) => pick(rnd, { answer: w, pool: all, kind: "pic", picOf: (x) => x, show: { label: w, say: w },
    ask: "Read and find", ru: "Прочитай слово и найди картинку", speak: "Read the word. Find the picture." });
  const hear = (w) => pick(rnd, { answer: w, pool: words, kind: "word", ask: "Listen and find", ru: "Послушай и найди слово", speak: w });
  return [readPic(s[0]), readPic(s[1]), build(s[2], rnd, s[2]), hear(s[3]), readPic(s[4]), build(s[5], rnd, s[5]), hear(s[0]), build(s[1], rnd, s[1])];
}

function sight(words, rnd) {
  const s = shuffle(words, rnd);
  const hear = (w) => pick(rnd, { answer: w, pool: words, n: 4, kind: "word", ask: "Listen and find", ru: "Послушай и найди слово", speak: w });
  const b = words.filter((w) => w.length === 3);
  return [
    meet(words.slice(0, 6).map((w) => ({ label: w, say: w })), "New words", "Нажми на каждое слово и послушай", "Tap each word"),
    hear(s[0]), hear(s[1]), hear(s[2]), build(shuffle(b, rnd)[0], rnd), hear(s[3]), hear(s[4]), hear(s[5]),
  ];
}

function sentences(rnd) {
  const s = shuffle(SENTENCES, rnd);
  const yn = ([text, p], k) => {
    const yes = k % 2 === 0;
    const other = shuffle(SENTENCES.map((x) => x[1]).filter((x) => x !== p), rnd)[0];
    return { t: "yn", text, pic: yes ? p : other, answer: yes, ask: "Yes or no?", ru: "Прочитай. Картинка подходит?", speak: "Read. Yes or no?" };
  };
  const order = (text) => {
    const words = text.replace(/\.$/, "").split(" ");
    return { t: "order", words, tiles: shuffle(words.map((x, i) => ({ x, i })), rnd), ask: "Make the sentence", ru: "Собери предложение", speak: text };
  };
  const o = shuffle(ORDER, rnd);
  return [yn(s[0], 0), yn(s[1], 1), order(o[0]), yn(s[2], 2), yn(s[3], 3), order(o[1]), yn(s[4], 4), order(o[2])];
}

export function buildLevel(sec, n, rnd = Math.random) {
  if (sec === "letters") return letters(GROUPS[n - 1], rnd);
  if (sec === "sounds") return sounds(GROUPS[n - 1], rnd);
  if (sec === "syllables") return syllables(SYL_LEVELS[n - 1], rnd);
  if (sec === "words") return n === 1 ? cvc(CVC_A, rnd) : n === 2 ? cvc(CVC_EIOU, rnd) : n === 3 ? sight(SIGHT_1, rnd) : n === 4 ? sight(SIGHT_2, rnd) : sentences(rnd);
  return [];
}
