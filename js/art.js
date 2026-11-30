// Свои значки SVG: яблоко, замок, динамик, крестик, стрелки.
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

export const close = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 9l14 14M23 9 9 23" stroke="#232046" stroke-width="4" stroke-linecap="round"/></svg>`;

export const back = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M19 7 10 16l9 9" fill="none" stroke="#232046" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const arrow = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 16h20M17 8l8 8-8 8" fill="none" stroke="#232046" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
