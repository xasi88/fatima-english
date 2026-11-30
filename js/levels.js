// 5 разделов по программе (docs/Программа.md). Уровень: список раундов-игр.
import { ABC, KEY, SAY, SOUND_WORDS, SOUND_INSIDE, DIGRAPHS, SOUND_OF, hasGraph, BLEND_LEVELS, SIGHT, SENTENCES, ORDER, STORIES, wordsOf, shuffle } from "./data.js?v=2c2adee7";
import { hasPic } from "./pics.js?v=2c2adee7";

const up = (l) => l.toUpperCase();
const sayW = (w) => SAY[w] || w;
const pic0 = (w) => (hasPic(w) ? w : "");

export const SECTIONS = [
  { id: "letters", ru: "Буквы", en: "Letters", color: "coral", sample: "Aa", about: "Все буквы от A до Z: большая, маленькая, имя буквы",
    names: ABC.map((l) => up(l) + l), short: ABC.map(up) },
  { id: "sounds", ru: "Звуки", en: "Sounds", color: "blue", sample: "b", samplePic: "ball", about: "Как звучит каждая буква, от A до Z",
    names: ABC.map((l) => `${l}: ${SOUND_WORDS[l].split(" ")[0]}`), short: ABC },
  { id: "digraphs", ru: "Сложные звуки", en: "Tricky sounds", color: "sun", sample: "sh", about: "Две-три буквы дают один звук: sh, ee, igh, a_e",
    names: DIGRAPHS.map((d) => `${d.g}: ${d.words[0]}`), short: DIGRAPHS.map((d) => d.g.replace("_", "-")) },
  { id: "syllables", ru: "Слоги", en: "Blend", color: "plum", sample: "c+at", about: "Склеиваем звуки и слоги в слово",
    names: BLEND_LEVELS.map((l) => l.name), short: BLEND_LEVELS.map((_, k) => String(k + 1)) },
  { id: "words", ru: "Слова", en: "Words", color: "grass", sample: "cat", samplePic: "cat", about: "Частые слова, предложения, маленькие истории",
    names: [...SIGHT.map((s) => s.slice(0, 4).join(" ")), "I see a bus.", "I can go.", ...STORIES.map((s) => s.name), "Итоговая проверка"],
    short: [...SIGHT.map((_, k) => String(k + 1)), "5", "6", ...STORIES.map((_, k) => String(k + 7)), "★"] },
];
export const sectionById = (id) => SECTIONS.find((s) => s.id === id);
export const levelCount = (id) => sectionById(id)?.names.length || 0;

// Варианты ответа: верный и n-1 других, перемешаны.
function choose(rnd, answer, pool, n = 3) {
  const others = shuffle([...new Set(pool)].filter((x) => x !== answer), rnd).slice(0, n - 1);
  const opts = shuffle([answer, ...others], rnd);
  return { opts, answer: opts.indexOf(answer) };
}
const cyc = (arr, k) => arr[k % arr.length];

const meet = (items, ask, ru) => ({ t: "meet", items, ask, ru, speak: "" });
function pick(rnd, { answer, pool, n = 3, show = null, kind, label = (x) => x, say = (x) => x, picOf = null, ask, ru, speak = "" }) {
  const c = choose(rnd, answer, pool, n);
  return { t: "pick", kind, show, ask, ru, speak, answer: c.answer,
    opts: c.opts.map((x) => ({ label: label(x), pic: picOf ? picOf(x) : "", say: say(x) })) };
}
// Собрать слово из частей: буквы или звуки (sh, ee одной плиткой).
function build(word, rnd, parts = [...word]) {
  return { t: "build", word, parts, pic: pic0(word), ask: "Build the word", ru: "Послушай и собери слово",
    speak: sayW(word), tiles: shuffle(parts.map((x, i) => ({ x, i })), rnd) };
}
const wopt = (w) => ({ label: w, pic: pic0(w), say: sayW(w) });
// Слово для показа: картинка, а без картинки кнопка-динамик (слово только слышно).
const hearWord = (w) => ({ label: "", pic: pic0(w), say: sayW(w) });
const hearFind = (rnd, w, pool, n = 3) => pick(rnd, { answer: w, pool, n, kind: "word", say: sayW,
  ask: "Listen and find", ru: "Послушай и найди слово", speak: sayW(w) });

// Буквы рядом по алфавиту: путают их чаще, заодно повтор прошлых.
function near(list, k, width = 4) {
  return list.slice(Math.max(0, k - width), k).concat(list.slice(k + 1, k + 1 + width));
}

// 1. Буквы: одна буква на уровень, A→Z.
function letters(n, rnd) {
  const l = ABC[n - 1], L = up(l), pool = near(ABC, n - 1);
  const find = (big, listen) => pick(rnd, { answer: big ? L : l, pool: pool.map(big ? up : (x) => x), n: 4, kind: "letter", say: up,
    ask: listen ? "Listen and find" : `Find ${big ? L : l}`, ru: listen ? "Послушай и найди букву" : big ? "Найди большую букву" : "Найди маленькую букву", speak: L });
  const match = (fromBig) => pick(rnd, { answer: fromBig ? l : L, pool: pool.map(fromBig ? (x) => x : up), kind: "letter", say: up,
    show: { label: fromBig ? L : l, say: L }, ask: "Big and small", ru: fromBig ? "Найди маленькую пару" : "Найди большую пару", speak: L });
  return [
    meet([{ label: L, say: L }, { label: l, say: L }, wopt(KEY[l])], "Meet the letter", "Нажми на каждую карточку"),
    find(true, false), find(false, false), match(true), match(false),
    { t: "pair", letters: [l, ...shuffle(pool, rnd).slice(0, 3)], ask: "Big and small", ru: "Нажми большую букву, потом её маленькую", speak: "" },
    find(true, true), find(false, true),
  ];
}

// 2. Звуки: звук буквы, A→Z. Слова со звуком в начале (у гласных и x в любом месте).
const SAME = ["ckq"];
const sameSound = (a, b) => a === b || SAME.some((g) => g.includes(a) && g.includes(b));
const ALLW = [...new Set(Object.values(SOUND_WORDS).flatMap((s) => s.split(" ")))];
const fits = (w, l) => (SOUND_INSIDE.has(l) ? w.includes(l) : w[0] === l || (sameSound(w[0], l) && l !== "x"));

function sounds(n, rnd) {
  const l = ABC[n - 1], snd = SOUND_OF[l], words = shuffle(SOUND_WORDS[l].split(" "), rnd);
  const inside = SOUND_INSIDE.has(l);
  const lpool = near(ABC, n - 1, 5).filter((x) => !sameSound(x, l));
  const wpool = ALLW.filter((w) => !fits(w, l));
  const which = () => pick(rnd, { answer: l, pool: lpool, kind: "letter", say: (x) => SOUND_OF[x], speak: snd,
    ask: "Which letter?", ru: "Послушай звук и найди букву" });
  const inWord = (w) => pick(rnd, { answer: l, pool: lpool.filter((x) => !w.includes(x)), kind: "letter", say: (x) => SOUND_OF[x],
    show: hearWord(w), speak: sayW(w), ask: inside ? "Which sound?" : "First sound?", ru: inside ? "Какой звук есть в слове?" : "Какой первый звук в слове?" });
  const findWord = (w) => pick(rnd, { answer: w, pool: wpool, kind: "word", picOf: pic0, say: sayW, show: { label: l, say: snd }, speak: snd,
    ask: "Find the sound", ru: inside ? "Найди слово с этим звуком" : "Найди слово, которое начинается с этого звука" });
  const short = [...words].sort((a, b) => a.length - b.length)[0];
  return [
    meet([{ label: up(l) + l, say: snd }, ...words.map(wopt)], "Letters and sounds", "Нажми: буква скажет свой звук"),
    which(), inWord(words[0]), findWord(words[1]), inWord(words[2]), which(), findWord(words[0]), build(short, rnd),
  ];
}

// 3. Сложные звуки: sh, ch, th, ee... Звук идёт одной плиткой.
function split(word, g) {
  if (g.includes("_") || !word.includes(g)) return [...word];
  const k = word.indexOf(g);
  return [...word.slice(0, k), g, ...word.slice(k + g.length)];
}
function digraphs(n, rnd) {
  const d = DIGRAPHS[n - 1], snd = SOUND_OF[d.id], words = shuffle(d.words, rnd);
  const others = near(DIGRAPHS, n - 1, 5).filter((x) => x.g !== d.g && SOUND_OF[x.id] !== snd);
  const which = () => pick(rnd, { answer: d.g, pool: others.map((x) => x.g), kind: "word", speak: snd,
    say: (g) => SOUND_OF[DIGRAPHS.find((x) => x.g === g).id], ask: "Which sound?", ru: "Послушай звук и найди, как он пишется" });
  const inWord = (w) => pick(rnd, { answer: d.g, pool: others.map((x) => x.g).filter((g) => !hasGraph(w, g)), kind: "word",
    say: (g) => SOUND_OF[DIGRAPHS.find((x) => x.g === g).id], show: wopt(w), speak: sayW(w),
    ask: "Find the sound", ru: "Прочитай слово. Какой звук в нём есть?" });
  const otherWords = others.flatMap((x) => x.words).filter((w) => !hasGraph(w, d.g));
  const findWord = (w) => pick(rnd, { answer: w, pool: otherWords, kind: "word", picOf: pic0, say: sayW, show: { label: d.g, say: snd },
    speak: snd, ask: "Find the word", ru: "Найди слово с этим звуком" });
  return [
    meet([{ label: d.g, say: snd }, ...words.map(wopt)], "New sound", "Нажми на каждую карточку и послушай"),
    which(), inWord(words[0]), findWord(words[1]), build(words[0], rnd, split(words[0], d.g)),
    hearFind(rnd, words[2], [...words, ...otherWords]), inWord(words[2]), build(words[1], rnd, split(words[1], d.g)),
  ];
}

// 4. Слоги: начало + конец = слово.
function syllables(n, rnd) {
  const lv = BLEND_LEVELS[n - 1], ps = shuffle(lv.parts, rnd), all = lv.parts.map((p) => p.join(""));
  const glue = ([on, rime]) => ({ t: "glue", on, rime, word: on + rime, pic: pic0(on + rime),
    ask: "Blend", ru: "Нажми на стрелку: звуки склеятся в слово", speak: "" });
  const make = ([on, rime]) => pick(rnd, { answer: on, pool: lv.parts.map((p) => p[0]), kind: "letter", say: (x) => (all.includes(x + rime) ? x + rime : ""),
    show: { label: "_" + rime, pic: pic0(on + rime), say: on + rime }, ask: "Make the word", ru: "Послушай слово и выбери начало", speak: on + rime });
  const read = (w) => (hasPic(w) && all.filter(hasPic).length >= 3
    ? pick(rnd, { answer: w, pool: all.filter(hasPic), kind: "pic", label: () => "", picOf: (x) => x, say: sayW, show: { label: w, say: w },
      ask: "Read and find", ru: "Прочитай слово и найди картинку" })
    : hearFind(rnd, w, all));
  const w = (k) => cyc(ps, k).join("");
  const longer = n >= 7;
  return [
    glue(ps[0]), glue(ps[1]), longer ? hearFind(rnd, w(2), all) : make(ps[2]), hearFind(rnd, w(3), all),
    build(w(4), rnd, longer ? cyc(ps, 4) : undefined), read(w(5)), glue(cyc(ps, 6)), build(w(1), rnd, longer ? ps[1] : undefined),
  ];
}

// 5. Слова: частые слова, предложения, истории, итог.
function sight(words, rnd) {
  const s = shuffle(words, rnd);
  const hear = (w) => hearFind(rnd, w, words, 4);
  const b = words.filter((w) => w.length === 3 || w.length === 4);
  return [
    meet(words.slice(0, 5).map((w) => ({ label: w, say: w })), "New words", "Нажми на каждое слово и послушай"),
    meet(words.slice(5).map((w) => ({ label: w, say: w })), "New words", "Нажми на каждое слово и послушай"),
    hear(s[0]), hear(s[1]), hear(s[2]), build(shuffle(b, rnd)[0], rnd), hear(s[3]), hear(s[4]),
  ];
}
function yn([text, p], yes, rnd) {
  const other = shuffle(SENTENCES.map((x) => x[1]).filter((x) => x !== p), rnd)[0];
  return { t: "yn", text, pic: yes ? p : other, answer: yes, ask: "Yes or no?", ru: "Прочитай. Картинка подходит?", speak: "" };
}
function order(text, rnd) {
  const words = wordsOf(text);
  return { t: "order", words, tiles: shuffle(words.map((x, i) => ({ x, i })), rnd), ask: "Make the sentence", ru: "Собери предложение", speak: text };
}
const read = (text) => ({ t: "read", text, words: wordsOf(text), ask: "Read", ru: "Нажми на каждое слово по порядку и прочитай", speak: "" });

function story(st, rnd) {
  const pics = STORIES.map((x) => x.pic);
  return [
    ...st.text.map(read), order(st.text[1], rnd), order(st.text[3], rnd),
    pick(rnd, { answer: st.pic, pool: pics, kind: "word", picOf: pic0, say: sayW, ask: "Who is it?", ru: "О ком эта история?", speak: "" }),
  ];
}

function final(rnd) {
  const r = (n) => Math.floor(rnd() * n);
  return [
    letters(1 + r(26), rnd)[1], sounds(1 + r(26), rnd)[1], digraphs(1 + r(DIGRAPHS.length), rnd)[2],
    syllables(1 + r(BLEND_LEVELS.length), rnd)[0], hearFind(rnd, cyc(SIGHT[2], r(10)), SIGHT[2], 4),
    yn(cyc(SENTENCES, r(10)), rnd() < 0.5, rnd), order(cyc(ORDER, r(8)), rnd), read(cyc(STORIES, r(5)).text[r(5)]),
  ];
}

export function buildLevel(sec, n, rnd = Math.random) {
  if (sec === "letters") return letters(n, rnd);
  if (sec === "sounds") return sounds(n, rnd);
  if (sec === "digraphs") return digraphs(n, rnd);
  if (sec === "syllables") return syllables(n, rnd);
  if (sec === "words") {
    if (n <= 4) return sight(SIGHT[n - 1], rnd);
    if (n === 5) return shuffle(SENTENCES, rnd).slice(0, 8).map((s, k) => yn(s, k % 2 === 0, rnd));
    if (n === 6) { const o = shuffle(ORDER, rnd), s = shuffle(SENTENCES, rnd); return [order(o[0], rnd), yn(s[0], true, rnd), order(o[1], rnd), yn(s[1], false, rnd), order(o[2], rnd), order(o[3], rnd), yn(s[2], true, rnd), order(o[4], rnd)]; }
    if (n <= 6 + STORIES.length) return story(STORIES[n - 7], rnd);
    return final(rnd);
  }
  return [];
}
