// Живой голос: записи людей из audio/ (Wiktionary, Commons, Tatoeba), без синтеза речи.
// Плюс короткие тоны «верно» и «неверно». Звук идёт через Web Audio: на iPhone он не глохнет после паузы.
import { partsOf } from "./data.js?v=2c2adee7";

let ctx = null;
let clips = {};
const buffers = new Map();
let playing = [];
let token = 0;

const ac = () => (ctx = ctx || new (window.AudioContext || window.webkitAudioContext)());
// Первое касание включает звук (правило браузеров).
for (const ev of ["pointerdown", "keydown"]) {
  addEventListener(ev, () => { try { ac().resume(); } catch { /* без звука */ } }, { passive: true });
}

const ready = fetch("audio/index.json").then((r) => r.json()).then((j) => { clips = j.clips || {}; })
  .catch(() => { clips = {}; });

async function buffer(key) {
  if (!buffers.has(key)) {
    buffers.set(key, fetch("audio/" + clips[key].f).then((r) => r.arrayBuffer())
      .then((b) => new Promise((ok, no) => ac().decodeAudioData(b, ok, no))));
  }
  return buffers.get(key);
}

function stop() {
  token++;
  for (const s of playing) { try { s.stop(); } catch { /* уже стих */ } }
  playing = [];
}

export async function say(text) {
  stop();
  const my = token;
  await ready;
  const keys = partsOf(text, (k) => !!clips[k]);
  try {
    const bufs = await Promise.all(keys.map(buffer));
    if (my !== token) return;
    const a = ac();
    let t = a.currentTime + 0.03;
    for (const b of bufs) {
      const s = a.createBufferSource();
      s.buffer = b; s.connect(a.destination); s.start(t);
      playing.push(s);
      t += b.duration + 0.25;
    }
  } catch { /* звук не обязателен */ }
}

function tone(freqs, type = "sine", len = 0.12) {
  try {
    const a = ac();
    let t = a.currentTime;
    for (const f of freqs) {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(a.destination);
      o.start(t); o.stop(t + len);
      t += len * 0.8;
    }
  } catch { /* звук не обязателен */ }
}
export const ding = () => tone([660, 880, 1320], "triangle");
export const bonk = () => tone([220, 180], "sine", 0.15);
export const fanfare = () => tone([523, 659, 784, 1047, 1319], "triangle", 0.16);
