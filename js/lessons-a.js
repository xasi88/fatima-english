// Уроки 1-5: буквы, звуки, буквосочетания.
import { ABC, LETTER, CVC, BASIC, HARD, MAGIC_E, TRICKY, VOWELS, NAME_PATS, paint, paintW, esc, shuffle, withPattern } from "./words.js?v=7344af0d";

const task = (t) => `<p class="task">${t}</p>`;
const lines = (n) => `<div class="line"></div>`.repeat(n);
const wordRow = (ws, pats, sm, names) => `<div class="words${sm ? " sm" : ""}">${ws.map((w) => `<span>${paintW(w, pats || [], names)}</span>`).join("")}</div>`;

function nameLetters(p) {
  return [...new Set(p.all.join("").toLowerCase().replace(/[^a-z]/g, ""))];
}

export function l1(p, rnd) {
  const mine = new Set(p.name.toLowerCase());
  const abc = ABC.map((ch) => `<span class="${mine.has(ch) ? "mine " : ""}${VOWELS.includes(ch) ? "v" : "c"}">${ch.toUpperCase()}${ch}</span>`).join("");
  const pick = shuffle(nameLetters(p), rnd).slice(0, 6);
  const right = shuffle(pick, rnd);
  const match = pick.map((ch, i) => `<div>${paint(ch.toUpperCase())}</div><div>${paint(right[i])}</div>`).join("");
  return `
    <p class="big"><span class="me">${paint(p.name)}</span></p>
    <p class="sub">My name is ${esc(p.name)}.</p>
    ${task("Find the letters of your name")}
    <div class="abc">${abc}</div>
    ${task("Match the big and the small letter")}
    <div class="match">${match}</div>
    ${task("Vowels and consonants")}
    <p class="words"><span>${paint("A E I O U")}</span></p>
    <p class="sub">Vowels are red. Consonants are blue.</p>
    ${task("Write your name")}${lines(2)}`;
}

export function l2(p) {
  const letters = nameLetters(p).filter((ch) => LETTER[ch]).slice(0, 10);
  const rows = letters.map((ch) => {
    const word = p.all.find((w) => w.toLowerCase().startsWith(ch)) || LETTER[ch][2];
    return `<tr><td class="L">${paint(ch.toUpperCase() + ch)}</td><td>${LETTER[ch][0]}</td><td>${LETTER[ch][1]}</td><td class="w">${paint(word)}</td></tr>`;
  }).join("");
  return `
    ${task("Say the name of the letter, then the sound")}
    <table class="tbl"><tr><th>Letter</th><th>Name</th><th>Sound</th><th>Word</th></tr>${rows}</table>
    ${task("Name or sound? Say both")}
    <p class="words">${["b", "d", "p", "m", "s", "t"].map((c) => `<span>${paint(c)}</span>`).join("")}</p>
    <p class="note">The name of the letter is not its sound: “bee” and /b/.</p>`;
}

export function l3(p, rnd) {
  const short = p.all.filter((w) => /^[a-z]{2,6}$/i.test(w)).slice(0, 4);
  const cvc = shuffle(CVC, rnd).slice(0, 8);
  const split = [...short, ...cvc.slice(0, 4)].map((w) => `<p class="split">${[...w].map((ch) => paint(ch)).join(" ")}</p>`).join("");
  return `
    ${task("Say each sound, then read the word")}
    ${split}
    ${task("Read the words")}
    ${wordRow(cvc)}
    ${task("What is the first sound?")}
    ${wordRow(shuffle([...short, ...cvc], rnd).slice(0, 6), [], true)}`;
}

export function l4(p, rnd) {
  const pats = Object.keys(BASIC);
  const src = (x) => (NAME_PATS.includes(x) ? p.all : p.en);
  const mine = [...new Set(pats.flatMap((x) => withPattern(src(x), x)))];
  const blocks = pats.map((x) => {
    const ws = [...new Set([...withPattern(src(x), x), ...BASIC[x].split(" ")])].slice(0, 5);
    return `<p class="sent"><span class="dg">${x}</span> &nbsp; ${ws.map((w) => paint(w, [x])).join(" · ")}</p>`;
  }).join("");
  return `
    ${task("Two letters, one sound")}
    ${blocks}
    ${mine.length ? task("Your words") + wordRow(mine, pats, false, p.names) : ""}
    ${task("Find sh, ch, th")}
    ${wordRow(shuffle([...BASIC.sh.split(" "), ...BASIC.ch.split(" "), ...BASIC.th.split(" ")], rnd).slice(0, 8), [], true)}`;
}

export function l5(p, rnd) {
  const pats = Object.keys(HARD);
  const blocks = pats.map((x) => {
    const ws = [...new Set([...withPattern(p.en, x), ...HARD[x].split(" ")])].slice(0, 4);
    return `<p class="sent"><span class="dg">${x}</span> &nbsp; ${ws.map((w) => paint(w, [x])).join(" · ")}</p>`;
  }).join("");
  const magic = MAGIC_E.map((w) => `<span>${paint(w)}</span>`).join("");
  return `
    ${task("Read the letter teams")}
    ${blocks}
    ${task("Magic e: the vowel says its name")}
    <p class="words sm">${magic}</p>
    <p class="note">cap → cape, kit → kite, hop → hope</p>
    ${task("Tricky words: learn them by heart")}
    ${wordRow(shuffle(TRICKY, rnd), [], true)}`;
}
