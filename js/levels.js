// 10 островов = 10 уроков Фатимы. Каждый остров: список раундов-игр из слов ребёнка.
import { ABC, VOWELS, LETTER, CVC, BASIC, HARD, MAGIC_E, TRICKY, TOP, personal, seeded, shuffle } from "./words.js?v=aed412bb";

export const ISLANDS = [
  ["Остров букв", "Big and small letters"],
  ["Остров имён букв", "Letter names and sounds"],
  ["Остров звуков", "Sounds in words"],
  ["Остров пар", "Two letters, one sound"],
  ["Остров команд", "Letter teams"],
  ["Остров слов", "Read the words"],
  ["Остров фраз", "Read the sentences"],
  ["Остров семьи", "My family story"],
  ["Остров мастера", "Read, build, say"],
  ["Большой остров", "Final check"],
];

const lettersOf = (w) => [...new Set(w.toLowerCase().replace(/[^a-z]/g, ""))];
const simple = (w) => /^[a-z]{2,7}$/i.test(w);

function pick(rnd, answer, pool, n = 3) {
  const others = shuffle(pool.filter((x) => x.toLowerCase() !== answer.toLowerCase()), rnd).slice(0, n - 1);
  const opts = shuffle([answer, ...others], rnd);
  return { opts, answer: opts.indexOf(answer) };
}

const R = {
  tap: (letters, ask, ru) => ({ t: "tap", letters, ask, ru, speak: ask }),
  letter: (rnd, ch, how) => {
    const p = pick(rnd, ch, ABC, 4);
    const speak = how === "sound" ? `Which letter says ${ch}, as in ${LETTER[ch][2]}?` : `Find the letter ${ch.toUpperCase()}`;
    return { t: "pick", ask: how === "sound" ? `Which letter? “${LETTER[ch][2]}”` : `Find ${ch.toUpperCase()}`,
      ru: how === "sound" ? "Послушай звук и найди букву" : "Найди букву", speak, opts: p.opts, answer: p.answer, mode: "letter" };
  },
  pair: (rnd, letters) => ({ t: "pair", letters: letters.slice(0, 4), ask: "Big and small", ru: "Соедини большую и маленькую букву", speak: "Find the big and the small letter" }),
  first: (rnd, word) => {
    const ch = word[0].toLowerCase();
    const p = pick(rnd, ch, ABC.filter((x) => x !== ch), 3);
    return { t: "pick", ask: `${word}: first sound?`, ru: "Какой первый звук?", speak: `${word}. What is the first sound?`, opts: p.opts, answer: p.answer, mode: "letter", show: word };
  },
  build: (word, rnd, teams = []) => {
    const parts = [];
    for (let i = 0; i < word.length;) {
      const tm = teams.find((x) => word.toLowerCase().startsWith(x, i));
      parts.push(tm ? word.slice(i, i + tm.length) : word[i]); i += tm ? tm.length : 1;
    }
    return { t: "build", word, parts, tiles: shuffle(parts.map((x, i) => ({ x, i })), rnd), ask: "Build the word", ru: "Собери слово по буквам", speak: `Build the word: ${word}` };
  },
  team: (rnd, word, team, pool) => {
    const p = pick(rnd, team, pool, 3);
    return { t: "pick", ask: `${word}`, ru: "Какая пара букв в слове?", speak: `${word}. Which letter team?`, opts: p.opts, answer: p.answer, mode: "team", show: word, hide: team };
  },
  hear: (rnd, word, pool) => {
    const p = pick(rnd, word, pool, 3);
    return { t: "pick", ask: "Listen and find", ru: "Послушай и найди слово", speak: word, opts: p.opts, answer: p.answer, mode: "word" };
  },
  order: (sentence, rnd) => {
    const words = sentence.replace(/\.$/, "").split(" ");
    return { t: "order", words, tiles: shuffle(words.map((x, i) => ({ x, i })), rnd), ask: "Make the sentence", ru: "Собери предложение", speak: sentence };
  },
  read: (text, ru = "Нажимай на слова и читай") => ({ t: "read", text, ask: "Read", ru, speak: text }),
  yn: (statement, yes) => ({ t: "yn", text: statement, answer: yes, ask: "Yes or no?", ru: "Да или нет?", speak: statement }),
  who: (rnd, q, answer, pool) => {
    const p = pick(rnd, answer, pool, 3);
    return { t: "pick", ask: q, ru: "Выбери ответ", speak: q, opts: p.opts, answer: p.answer, mode: "word" };
  },
};

function fam(p) {
  return p.family.filter((f) => f.role !== "Teacher" && f.role !== "Friend");
}
function famSentence(f) { return f.role === "Friend" ? `${f.name} is my friend.` : `My ${f.role.toLowerCase()} is ${f.name}.`; }

const BUILD = {
  1: (p, r) => {
    const name = lettersOf(p.name).length > 1 ? lettersOf(p.name) : ["a", "b", "c"];
    const rest = shuffle(ABC.filter((x) => !name.includes(x)), r).slice(0, 4);
    return [
      R.tap(name, `Hello, ${p.name}! Tap your letters`, "Нажимай на буквы своего имени"),
      R.pair(r, shuffle(name, r)), R.letter(r, name[0]), R.letter(r, rest[0]),
      R.pair(r, rest), R.tap([...VOWELS], "Vowels: A E I O U", "Это гласные. Нажми на каждую"),
      R.letter(r, name[name.length - 1]), R.build(p.name, r),
    ];
  },
  2: (p, r) => {
    const ls = [...new Set([...shuffle(lettersOf(p.all.join("")), r), "m", "s", "t", "b", "d", "p"])].slice(0, 6);
    return [
      R.tap(ls.slice(0, 4), "Letter names and sounds", "Нажми: буква скажет имя и звук"),
      R.letter(r, ls[0], "sound"), R.letter(r, ls[1]), R.letter(r, ls[2], "sound"),
      R.letter(r, ls[3]), R.letter(r, ls[4], "sound"), R.letter(r, ls[5], "sound"),
    ];
  },
  3: (p, r) => {
    const cvc = shuffle(CVC, r);
    const mine = p.all.filter(simple);
    return [R.first(r, mine[0] || cvc[5]), R.build(cvc[0], r), R.first(r, cvc[1]), R.build(cvc[2], r),
      R.first(r, mine[1] || cvc[6]), R.hear(r, cvc[3], cvc.slice(4, 9)), R.build(mine[1] || cvc[4], r)];
  },
  4: (p, r) => {
    const teams = Object.keys(BASIC);
    const out = [R.tap(["sh", "ch", "th", "ee", "oo"], "Two letters, one sound", "Две буквы дают один звук")];
    for (const tm of shuffle(teams, r).slice(0, 4)) out.push(R.team(r, shuffle(BASIC[tm].split(" "), r)[0], tm, teams));
    const nameTeam = p.all.find((w) => /sh|ch/i.test(w));
    out.push(R.build(nameTeam || "ship", r, teams), R.build("moon", r, teams));
    return out;
  },
  5: (p, r) => {
    const teams = Object.keys(HARD);
    const out = [];
    for (const tm of shuffle(teams, r).slice(0, 4)) out.push(R.team(r, HARD[tm].split(" ")[0], tm, teams));
    out.push(R.hear(r, shuffle(MAGIC_E, r)[0], MAGIC_E), R.hear(r, "said", TRICKY), R.hear(r, "the", TRICKY), R.build("rain", r, teams));
    return out;
  },
  6: (p, r) => {
    const words = [...p.all.filter(simple).slice(0, 4), ...shuffle(TOP, r).slice(0, 4)];
    return [
      R.read(words.join(" "), "Нажми на каждое слово и прочитай"),
      ...words.slice(0, 5).map((w) => R.hear(r, w, [...words, ...TOP].filter(simple))),
      R.build(words[0], r),
    ];
  },
  7: (p, r) => {
    const f = fam(p);
    const s = [`My name is ${p.name}.`, ...p.family.slice(0, 3).map(famSentence), "This is my home.", "I can see a cat."].slice(0, 5);
    const out = [R.read(s.join(" "))];
    for (const x of s.slice(0, 3)) out.push(R.order(x, r));
    if (f[0]) out.push(R.who(r, `Who is your ${f[0].role.toLowerCase()}?`, f[0].name, [...p.names, "Sam", "Lily", "Tom"]));
    out.push(R.order("I can run and jump.", r));
    return out;
  },
  8: (p, r) => {
    const f = fam(p);
    const story = [`My name is ${p.name}.`, `I am a ${p.boy ? "boy" : "girl"}.`,
      ...f.slice(0, 3).map((x) => `${x.name} is my ${x.role.toLowerCase()}.`),
      p.likes[0] ? `I like my ${p.likes[0]}.` : "I like my book.", "We play at home.", "It is a good day!"].join(" ");
    const out = [R.read(story, "Прочитай историю о своей семье")];
    out.push(R.yn(`I am a ${p.boy ? "boy" : "girl"}.`, true), R.yn("We play at school.", false));
    if (f[0]) out.push(R.who(r, `Who is ${f[0].name}?`, `my ${f[0].role.toLowerCase()}`, ["my mom", "my dad", "my sister", "my brother", "my aunt", "my uncle"]));
    if (f[1]) out.push(R.yn(`${f[1].name} is my ${f[1].role.toLowerCase()}.`, true));
    out.push(R.yn("It is a bad day.", false), R.yn("A dog can sing a song.", false));
    return out;
  },
  9: (p, r) => {
    const all = [...Object.keys(BASIC), ...Object.keys(HARD)];
    return shuffle([
      R.letter(r, lettersOf(p.name)[0], "sound"), R.team(r, "night", "igh", all), R.team(r, "fish", "sh", all),
      R.build(p.name, r), R.hear(r, "they", TRICKY), R.order(`My name is ${p.name}.`, r),
      R.build("green", r, all), R.yn("A cat can read a book.", false),
    ], r);
  },
  10: (p) => {
    const h = p.boy ? ["Sam", "He", "his"] : ["Lily", "She", "her"];
    const story = `This is ${h[0]}. ${h[1]} has a dog. The dog is black and white. In the morning, ${h[1].toLowerCase()} and the dog go to the park. They play with a red ball. Then they sit under a green tree. At night, ${h[0]} reads a book with ${h[2]} mom.`;
    return [R.read(story, "Новая история. Прочитай сам"),
      R.yn(`${h[0]} has a cat.`, false), R.yn("The ball is red.", true), R.yn("They sit under a tree.", true),
      R.yn(`${h[0]} reads with ${h[2]} dad.`, false), R.yn("The dog is black and white.", true)];
  },
};

export function buildIsland(kid, n) {
  const p = personal(kid);
  const r = seeded(kid.id + ":game:" + n);
  return BUILD[n](p, r).filter(Boolean);
}
