// Голос телефона (английский) и короткие тоны верно и неверно.
import { LETTER } from "./words.js?v=aed412bb";

let voice = null;
function pickVoice() {
  const all = speechSynthesis.getVoices();
  const en = all.filter((v) => /^en[-_]/i.test(v.lang));
  voice = en.find((v) => /en[-_](US|GB)/i.test(v.lang) && /female|samantha|google|zira|aria|jenny/i.test(v.name))
    || en.find((v) => /en[-_](US|GB)/i.test(v.lang)) || en[0] || null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  speechSynthesis.addEventListener?.("voiceschanged", pickVoice);
}

export function say(text, rate = 0.8) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice ? voice.lang : "en-US";
  if (voice) u.voice = voice;
  u.rate = rate; u.pitch = 1.1;
  speechSynthesis.speak(u);
}

// Буква: имя и звук через слово. «B. b, ball»
export function sayLetter(ch) {
  const l = ch.toLowerCase();
  const info = LETTER[l];
  say(info ? `${l.toUpperCase()}. ${l}, ${info[2]}` : l);
}

let ctx = null;
function tone(freqs, type = "sine", len = 0.12) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    let t = ctx.currentTime;
    for (const f of freqs) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + len);
      t += len * 0.8;
    }
  } catch { /* звук не обязателен */ }
}
export const ding = () => tone([660, 880, 1320], "triangle");
export const bonk = () => tone([220, 180], "sine", 0.15);
export const fanfare = () => tone([523, 659, 784, 1047, 1319], "triangle", 0.16);
