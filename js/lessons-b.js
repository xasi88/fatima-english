// Уроки 6-10: слова, предложения, тексты, проверка.
import { TOP, BASIC, HARD, TRICKY, paint, paintW, paintText, esc, shuffle } from "./words.js?v=7344af0d";

const PATS = [...Object.keys(BASIC), ...Object.keys(HARD)];
const task = (t) => `<p class="task">${t}</p>`;
const lines = (n) => `<div class="line"></div>`.repeat(n);
const sent = (s, p) => `<p class="sent">${paintText(s, PATS, p.names)}</p>`;

function familySentences(p) {
  const out = [];
  for (const f of p.family) {
    if (f.role === "Friend") out.push(`${f.name} is my friend.`);
    else if (f.role === "Teacher") out.push(`My teacher is ${f.name}.`);
    else out.push(`My ${f.role.toLowerCase()} is ${f.name}.`);
  }
  return out;
}

export function l6(p, rnd) {
  const mine = p.all.slice(0, 8);
  const pat = shuffle(PATS.flatMap((x) => (BASIC[x] || HARD[x]).split(" ").slice(0, 1)), rnd).slice(0, 8);
  const top = shuffle(TOP, rnd).slice(0, 8);
  const rows = [...mine, ...pat, ...top].map((w) => `<tr><td class="w">${paintW(w, PATS, p.names)}</td><td style="width:40px"><span class="box"></span></td></tr>`).join("");
  return `
    ${task("Read the word. Tick the box")}
    <table class="tbl"><tr><th>Word</th><th>✓</th></tr>${rows}</table>`;
}

export function l7(p, rnd) {
  const s = [
    `My name is ${p.name}.`,
    ...(p.surname ? [`My surname is ${p.surname}.`] : []),
    ...familySentences(p),
    ...p.likes.slice(0, 2).map((x) => `I like my ${x}.`),
    ...shuffle(["I can see a cat.", "This is my book.", "I can run and jump.", "The sun is big.", "I have a red ball."], rnd).slice(0, 3),
  ];
  return `
    ${task("Read the sentences")}
    ${s.map((x) => sent(x, p)).join("")}
    ${task("Find the names. Draw a circle")}
    ${task("Read one sentence to your mom or dad")}`;
}

export function l8(p) {
  const fam = p.family.filter((f) => f.role !== "Teacher");
  const parts = [`My name is ${p.name}${p.surname ? " " + p.surname : ""}.`, `I am a ${p.boy ? "boy" : "girl"}.`];
  if (fam[0]) parts.push(`I live with my ${fam[0].role.toLowerCase()}${fam[1] ? " and my " + fam[1].role.toLowerCase() : ""}.`);
  for (const f of fam.slice(0, 4)) parts.push(`${f.name} is my ${f.role.toLowerCase()}.`);
  if (p.likes[0]) parts.push(`I like my ${p.likes[0]}${p.likes[1] ? " and my " + p.likes[1] : ""}.`);
  parts.push("We play at home.", "It is a good day!");
  const qs = [
    "What is your name?",
    ...(fam[0] ? [`Who is ${fam[0].name}?`] : []),
    ...(p.likes[0] ? ["What do you like?"] : ["Where do you play?"]),
  ];
  return `
    <p class="title">${paint("My family", PATS)}</p>
    <p class="story">${parts.map((x) => paintText(x, PATS, p.names)).join(" ")}</p>
    ${task("Read the text two times")}
    ${task("Answer the questions")}
    ${qs.map((q) => `<p class="q">${esc(q)}</p>${lines(1)}`).join("")}`;
}

export function l9(p, rnd) {
  const fam = p.family.slice(0, 3);
  const gaps = fam.map((f) => `<p class="sent">My ______ is ${paint(f.name)}.</p>`).join("");
  return `
    ${task("Read and copy")}
    ${sent(`My name is ${p.name}.`, p)}${lines(1)}
    ${sent(fam[0] ? `I love my ${fam[0].role.toLowerCase()}.` : "I love my home.", p)}${lines(1)}
    ${gaps ? task("Write the word: mom, dad, sister...") + gaps : ""}
    ${task("Say it right")}
    <p class="words sm">${shuffle(TRICKY, rnd).slice(0, 6).map((w) => `<span>${paint(w)}</span>`).join("")}</p>
    ${task("Read fast")}
    <p class="words sm">${shuffle(["ship", "chip", "this", "rain", "boat", "star", "girl", "night", "green", "moon"], rnd).slice(0, 8).map((w) => `<span>${paint(w, PATS)}</span>`).join("")}</p>
    ${task("Write about your family")}${lines(3)}`;
}

export function l10(p) {
  const hero = p.boy ? ["Sam", "He", "his"] : ["Lily", "She", "her"];
  const text = [
    `This is ${hero[0]}.`, `${hero[1]} has a dog.`, `The dog is black and white.`,
    `In the morning, ${hero[1].toLowerCase()} and the dog go to the park.`,
    `They play with a red ball.`, `Then they sit under a green tree.`,
    `At night, ${hero[0]} reads a book with ${hero[2]} mom.`,
  ];
  const qs = [[`${hero[0]} has a cat.`], ["The ball is red."], ["They sit under a tree."], [`${hero[0]} reads with ${hero[2]} dad.`]];
  const checks = ["Big and small letters", "Letter sounds", "sh, ch, th, ee, oo", "ai, ay, ar, igh, magic e", "Tricky words", "Sentences", "A new text"];
  return `
    <p class="title">${paint(`${hero[0]} and the dog`, PATS)}</p>
    <p class="story">${text.map((x) => x.split(" ").map((w) => paint(w, PATS)).join(" ")).join(" ")}</p>
    ${task("Read the new text alone")}
    ${task("Yes or no?")}
    <table class="tbl">${qs.map((q) => `<tr><td>${esc(q[0])}</td><td style="width:110px">yes &nbsp; no</td></tr>`).join("")}</table>
    ${task("Draw the dog")}<div style="height:120px"></div>
    <div class="noprint">
      <p class="task">Для учителя: что ребёнок умеет</p>
      <table class="tbl">${checks.map((c) => `<tr><td>${c}</td><td style="width:40px"><span class="box"></span></td></tr>`).join("")}</table>
    </div>`;
}
