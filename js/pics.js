// Рисунки слов: картинки в img/, нарисованы Codex по образцу (брендбук 3, tools/risunki/). Людей и звёзд нет.
export const PIC_WORDS = ("apple ball cat dog egg fish gift hat ink jam kite leaf moon nut orange pig queen rain sun tree "
  + "umbrella van web box yoyo zip bag map bed pen hen fox pot bus cup bug").split(" ");
const SET = new Set(PIC_WORDS);
export const hasPic = (w) => SET.has(w);
export const pic = (w) => hasPic(w) ? `<img class="pic" src="img/${w}.webp" alt="" draggable="false" decoding="async">` : "";
