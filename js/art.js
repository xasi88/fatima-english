// Свои рисунки SVG: яблоко, замок, динамик, домик, галочка, крестик, карта островов.
export const apple = (on = true) => `<svg viewBox="0 0 40 40" aria-hidden="true">
  <path d="M20 12c-3-3-9-4-12 1-4 6 0 20 6 22 3 1 4-1 6-1s3 2 6 1c6-2 10-16 6-22-3-5-9-4-12-1z"
    fill="${on ? "#FF5A4E" : "#D9D6EA"}" stroke="#232046" stroke-width="2.5"/>
  <path d="M20 12c0-4 1-7 4-9" fill="none" stroke="#232046" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M22 8c3-3 8-3 10 0-3 3-7 3-10 0z" fill="${on ? "#62CC4A" : "#C9C6E0"}" stroke="#232046" stroke-width="2"/>
  <ellipse cx="13" cy="18" rx="2.5" ry="4" fill="#fff" opacity=".6"/></svg>`;

export const lock = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="6" y="14" width="20" height="14" rx="4" fill="#fff" stroke="#232046" stroke-width="2.5"/>
  <path d="M10 14v-4a6 6 0 0 1 12 0v4" fill="none" stroke="#232046" stroke-width="2.5"/><circle cx="16" cy="21" r="2.5" fill="#232046"/></svg>`;

export const speaker = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12h5l7-6v20l-7-6H5z" fill="#fff" stroke="#232046" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M21 11c2 2 2 8 0 10M25 7c4 4 4 14 0 18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

export const home = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 15 16 5l11 10v12H5z" fill="#fff" stroke="#232046" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="13" y="19" width="6" height="8" fill="#FFC93C" stroke="#232046" stroke-width="2"/></svg>`;

export const close = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 9l14 14M23 9 9 23" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`;

export const check = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 17l6 6 12-14" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const gear = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M7 9h18M7 16h18M7 23h18" stroke="#232046" stroke-width="3.5" stroke-linecap="round"/></svg>`;

// Острова на карте: точки центров (в единицах viewBox 400 x H).
export function islandPoints(n) {
  const xs = [120, 280, 300, 130, 100, 270, 290, 120, 140, 270];
  return Array.from({ length: n }, (_, i) => ({ x: xs[i % xs.length], y: 150 + i * 170 }));
}

const BLOBS = [
  "M-95 -10c5-40 60-55 100-50s85 20 88 55-40 55-95 55-98-20-93-60z",
  "M-90 0c-5-35 45-60 95-58s90 25 85 58-50 52-98 50-77-15-82-50z",
  "M-88 -5c10-45 70-52 108-45s70 30 66 60-55 48-100 46-82-26-74-61z",
];

function tree(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" rx="2" fill="#8B5A2B" stroke="#232046" stroke-width="2"/>
    <circle cx="0" cy="-6" r="13" fill="#3E9E2E" stroke="#232046" stroke-width="2.5"/><circle cx="-4" cy="-10" r="4" fill="#62CC4A"/></g>`;
}

export function mapSvg(n) {
  const pts = islandPoints(n);
  const H = pts[n - 1].y + 150;
  let path = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1], b = pts[i];
    path += ` C${a.x} ${a.y + 90}, ${b.x} ${b.y - 90}, ${b.x} ${b.y}`;
  }
  const isl = pts.map((p, i) => `<g transform="translate(${p.x} ${p.y + 8})">
      <path d="${BLOBS[i % 3]}" transform="translate(0 10)" fill="#1F8FD6" opacity=".5"/>
      <path d="${BLOBS[i % 3]}" fill="#FFE08A" stroke="#232046" stroke-width="3"/>
      <path d="${BLOBS[i % 3]}" transform="scale(.82) translate(0 -6)" fill="#62CC4A"/>
      ${tree(i % 2 ? -70 : 72, -28, 1)}${tree(i % 2 ? -48 : 52, 14, 0.75)}</g>`).join("");
  return {
    H, pts,
    svg: `<svg class="land" viewBox="0 0 400 ${H}" aria-hidden="true">
      <path d="${path}" fill="none" stroke="#FFE08A" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 22" opacity=".95"/>
      ${isl}</svg>`,
  };
}
