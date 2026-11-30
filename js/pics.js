// Свои рисунки слов, SVG 64×64. Контур Ночь, цвета брендбука. Людей и звёзд нет.
const N = "#232046", CO = "#FF5A4E", SU = "#FFC93C", GR = "#62CC4A", BL = "#2F6DF6", PL = "#8A4DF0",
  SA = "#FFE08A", BR = "#C98A4B", DB = "#8B5A2B", PK = "#FF9DB0", OR = "#FF9A1F", GY = "#C9C6E0", W = "#fff";
const eye = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${N}" stroke="none"/>`;
const wheel = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${N}"/><circle cx="${x}" cy="${y}" r="2" fill="${GY}" stroke="none"/>`;

const P = {
  apple: `<path d="M32 20c-5-5-15-6-20 2-6 10 0 32 10 35 5 1 7-1 10-1s5 2 10 1c10-3 16-25 10-35-5-8-15-7-20-2z" fill="${CO}"/>
    <path d="M32 20c0-6 2-11 6-14" fill="none"/><path d="M35 13c5-5 12-5 15 0-5 5-11 5-15 0z" fill="${GR}"/>
    <ellipse cx="20" cy="30" rx="3" ry="6" fill="${W}" stroke="none" opacity=".6"/>`,
  ball: `<circle cx="32" cy="32" r="24" fill="${W}"/><path d="M32 8c-12 4-12 44 0 48-14-2-24-12-24-24S18 10 32 8z" fill="${CO}"/>
    <path d="M32 8c12 4 12 44 0 48 14-2 24-12 24-24S46 10 32 8z" fill="${BL}"/>`,
  cat: `<path d="M14 28 15 9l11 9h12l11-9 1 19c3 14-6 28-18 28S11 42 14 28z" fill="${SU}"/>
    ${eye(25, 34)}${eye(39, 34)}<path d="M30 40h4l-2 3z" fill="${CO}"/>
    <path d="M32 43v3M18 41h-8M18 45l-7 2M46 41h8M46 45l7 2" fill="none" stroke-width="2"/>`,
  dog: `<ellipse cx="32" cy="35" rx="17" ry="17" fill="${BR}"/>
    <path d="M17 22c-8 0-10 16-6 22 4 1 7-6 8-12zM47 22c8 0 10 16 6 22-4 1-7-6-8-12z" fill="${DB}"/>
    ${eye(26, 32)}${eye(38, 32)}<ellipse cx="32" cy="41" rx="4" ry="3" fill="${N}"/><path d="M27 47c3 3 7 3 10 0" fill="none"/>`,
  egg: `<path d="M32 7c11 0 19 19 19 31a19 19 0 0 1-38 0C13 26 21 7 32 7z" fill="${W}"/>
    <ellipse cx="25" cy="28" rx="3" ry="6" fill="${SA}" stroke="none"/>`,
  fish: `<path d="M44 32 58 20v24z" fill="${OR}"/><ellipse cx="28" cy="32" rx="19" ry="13" fill="${BL}"/>
    ${eye(19, 29, 3)}<path d="M30 22c4 6 4 14 0 20" fill="none"/>`,
  gift: `<rect x="12" y="28" width="40" height="28" rx="3" fill="${CO}"/><rect x="9" y="20" width="46" height="10" rx="3" fill="${CO}"/>
    <path d="M28 20h8v36h-8z" fill="${SU}"/><path d="M32 20c-8-12-18-6-12 0zM32 20c8-12 18-6 12 0z" fill="${SU}"/>`,
  hat: `<path d="M18 46V24c0-7 28-7 28 0v22" fill="${PL}"/><ellipse cx="32" cy="47" rx="27" ry="7" fill="${PL}"/>
    <path d="M18 38h28v6H18z" fill="${SU}"/>`,
  ink: `<path d="M18 28h28v26a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4z" fill="${BL}"/><rect x="26" y="17" width="12" height="11" fill="${W}"/>
    <rect x="24" y="9" width="16" height="8" rx="2" fill="${N}"/><rect x="23" y="36" width="18" height="12" rx="2" fill="${W}"/>`,
  jam: `<rect x="15" y="23" width="34" height="34" rx="7" fill="${CO}"/><rect x="13" y="13" width="38" height="11" rx="3" fill="${SU}"/>
    <rect x="22" y="33" width="20" height="13" rx="3" fill="${W}"/>`,
  kite: `<path d="M32 50c-6 4 6 6 0 10" fill="none"/><path d="M32 5 50 27 32 50 14 27z" fill="${CO}"/>
    <path d="M32 5v45M14 27h36" fill="none"/><path d="M32 5 50 27H32z" fill="${SU}"/>`,
  leaf: `<path d="M10 54C10 26 28 10 54 10c0 26-16 44-44 44z" fill="${GR}"/><path d="M10 54 42 22M24 40h10M30 34v-9" fill="none"/>`,
  moon: `<path d="M40 7a25 25 0 1 0 17 37A20 20 0 1 1 40 7z" fill="${SU}"/>`,
  nut: `<path d="M18 28h28c0 15-6 26-14 28-8-2-14-13-14-28z" fill="${BR}"/>
    <path d="M12 29c0-10 9-17 20-17s20 7 20 17z" fill="${DB}"/><path d="M32 12V6" fill="none"/>`,
  orange: `<circle cx="32" cy="36" r="22" fill="${OR}"/><path d="M32 14c0-5 2-8 5-10M34 13c4-5 11-5 14 0-4 5-10 5-14 0z" fill="${GR}"/>
    <circle cx="24" cy="30" r="1.6" fill="${N}" stroke="none"/><circle cx="40" cy="40" r="1.6" fill="${N}" stroke="none"/>`,
  pig: `<path d="M14 22 12 8l13 8zM50 22l2-14-13 8z" fill="${PK}"/><circle cx="32" cy="34" r="22" fill="${PK}"/>
    ${eye(24, 28)}${eye(40, 28)}<ellipse cx="32" cy="40" rx="10" ry="7" fill="#FF7A94"/>${eye(28.5, 40, 2)}${eye(35.5, 40, 2)}`,
  queen: `<path d="M10 46 13 18l11 14 8-20 8 20 11-14 3 28z" fill="${SU}"/><rect x="10" y="46" width="44" height="9" rx="2" fill="${SU}"/>
    <circle cx="32" cy="38" r="4" fill="${CO}"/><circle cx="21" cy="40" r="3" fill="${BL}"/><circle cx="43" cy="40" r="3" fill="${BL}"/>`,
  rain: `<path d="M18 38a10 10 0 0 1 2-20 13 13 0 0 1 25-2 11 11 0 0 1 2 22z" fill="${W}"/>
    <path d="M22 46c-2 4-2 6 0 7s3-3 0-7zM34 46c-2 4-2 6 0 7s3-3 0-7zM46 46c-2 4-2 6 0 7s3-3 0-7z" fill="${BL}"/>`,
  sun: `<path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6" fill="none" stroke-width="3.5"/>
    <circle cx="32" cy="32" r="15" fill="${SU}"/>`,
  tree: `<rect x="27" y="38" width="10" height="20" rx="2" fill="${DB}"/><circle cx="32" cy="26" r="20" fill="${GR}"/>
    <circle cx="25" cy="20" r="5" fill="#8BE070" stroke="none"/>`,
  umbrella: `<path d="M32 32v18a5 5 0 0 1-10 0" fill="none" stroke-width="3"/>
    <path d="M7 32a25 25 0 0 1 50 0c-4-4-8-4-12 0-4-4-9-4-13 0-4-4-9-4-13 0-4-4-8-4-12 0z" fill="${PL}"/><path d="M32 7v-3" fill="none"/>`,
  van: `<path d="M5 18h36l14 12v16H5z" fill="${BL}"/><path d="M42 21h4l8 8H42z" fill="${W}"/>
    <rect x="10" y="22" width="12" height="8" rx="2" fill="${W}"/><rect x="25" y="22" width="12" height="8" rx="2" fill="${W}"/>${wheel(17, 47)}${wheel(43, 47)}`,
  web: `<g fill="none" stroke-width="2"><path d="M32 4v56M4 32h56M12 12l40 40M52 12 12 52"/>
    <circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="16"/><circle cx="32" cy="32" r="25"/></g>`,
  box: `<path d="M8 24 18 14h28l10 10z" fill="#E7B378"/><rect x="8" y="24" width="48" height="32" rx="2" fill="${BR}"/>
    <path d="M26 24h12v10H26z" fill="${SA}"/>`,
  yoyo: `<path d="M32 4v22" fill="none"/><circle cx="32" cy="40" r="20" fill="${CO}"/><circle cx="32" cy="40" r="7" fill="${W}"/>
    <path d="M18 34a16 16 0 0 1 8-8" fill="none" stroke="${W}" stroke-width="3"/>`,
  zip: `<rect x="20" y="4" width="24" height="56" rx="3" fill="${BL}"/>
    <path d="M32 4v56M27 12h10M27 18h10M27 24h10M27 46h10M27 52h10" fill="none" stroke-width="2"/>
    <rect x="25" y="28" width="14" height="12" rx="3" fill="${GY}"/><rect x="28" y="40" width="8" height="12" rx="4" fill="${GY}"/>`,
  bag: `<path d="M22 26c0-14 20-14 20 0" fill="none" stroke-width="3.5"/><path d="M10 24h44l-5 34H15z" fill="${GR}"/>
    <path d="M24 36h16" fill="none"/>`,
  map: `<path d="M6 14l17-6 18 6 17-6v42l-17 6-18-6-17 6z" fill="${SA}"/><path d="M23 8v42M41 14v42" fill="none"/>
    <path d="M12 40c6-2 8-12 16-10s8-8 14-10 6 4 10 2" fill="none" stroke="${CO}" stroke-width="3" stroke-dasharray="3 4"/>`,
  bed: `<rect x="6" y="16" width="8" height="40" rx="2" fill="${DB}"/><rect x="6" y="36" width="52" height="12" rx="2" fill="${PL}"/>
    <rect x="16" y="28" width="14" height="9" rx="4" fill="${W}"/><path d="M30 36c0-8 28-8 28 0z" fill="${BL}"/><path d="M54 48v8M10 48v8" fill="none" stroke-width="3"/>`,
  pen: `<g transform="rotate(35 32 32)"><rect x="25" y="2" width="14" height="42" rx="4" fill="${BL}"/>
    <path d="M25 44h14l-7 16z" fill="${SA}"/><path d="M30 55h4l-2 5z" fill="${N}"/><rect x="25" y="12" width="14" height="5" fill="${W}"/></g>`,
  hen: `<path d="M38 14c0-6 4-8 6-4 2-4 6-2 6 2 3 0 4 4 1 6z" fill="${CO}"/><path d="M54 24l8 3-8 3z" fill="${SU}"/>
    <path d="M10 30c4 4 10 2 16 2 2-10 6-16 14-16s14 6 14 14c0 14-10 24-24 24S8 44 10 30z" fill="${W}"/>
    ${eye(44, 24)}<path d="M24 56v5M34 56v5" fill="none"/><path d="M18 38c4 6 12 6 16 0" fill="none"/>`,
  fox: `<path d="M10 10l12 12h20l12-12-2 26-20 20-20-20z" fill="${OR}"/><path d="M16 36l16 20 16-20c-6 4-12 2-16-4-4 6-10 8-16 4z" fill="${W}"/>
    ${eye(24, 30)}${eye(40, 30)}<ellipse cx="32" cy="50" rx="4" ry="3" fill="${N}"/>`,
  pot: `<path d="M8 30h-4M56 30h4" fill="none" stroke-width="4"/><path d="M10 28h44v22a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" fill="${GY}"/>
    <path d="M8 28c0-6 48-6 48 0z" fill="${BL}"/><rect x="28" y="15" width="8" height="6" rx="2" fill="${N}"/>`,
  bus: `<rect x="5" y="12" width="54" height="36" rx="7" fill="${SU}"/>
    <rect x="10" y="18" width="12" height="11" rx="2" fill="${W}"/><rect x="26" y="18" width="12" height="11" rx="2" fill="${W}"/><rect x="42" y="18" width="12" height="11" rx="2" fill="${W}"/>
    <path d="M5 36h54" fill="none"/>${wheel(18, 49)}${wheel(46, 49)}`,
  cup: `<path d="M44 28c10-2 12 12 0 14" fill="none" stroke-width="3.5"/><path d="M12 22h34v18a13 13 0 0 1-13 13h-8a13 13 0 0 1-13-13z" fill="${CO}"/>
    <path d="M22 8c-3 4 3 6 0 10M32 8c-3 4 3 6 0 10" fill="none" stroke="${GY}" stroke-width="3"/><path d="M10 56h40" fill="none" stroke-width="3"/>`,
  bug: `<path d="M24 24l-6-10M40 24l6-10" fill="none"/><path d="M20 28a12 12 0 0 1 24 0z" fill="${N}"/>
    <circle cx="32" cy="40" r="19" fill="${CO}"/><path d="M32 21v38" fill="none"/>
    <circle cx="23" cy="36" r="3.5" fill="${N}" stroke="none"/><circle cx="41" cy="36" r="3.5" fill="${N}" stroke="none"/><circle cx="25" cy="48" r="3" fill="${N}" stroke="none"/><circle cx="39" cy="48" r="3" fill="${N}" stroke="none"/>`,
};

export const hasPic = (w) => Object.hasOwn(P, w);
export const pic = (w) => hasPic(w)
  ? `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true"><g stroke="${N}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">${P[w]}</g></svg>` : "";
export const PIC_WORDS = Object.keys(P);
