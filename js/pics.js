// Рисунки слов: картинки в img/, нарисованы Codex по образцу (брендбук 3, tools/risunki/). Людей и звёзд нет.
export const PIC_WORDS = ("apple ball cat dog egg fish gift hat ink jam kite leaf moon nut orange pig queen rain sun tree "
  + "umbrella van web box yoyo zip bag map bed pen hen fox pot bus cup bug "
  + "ant cap duck goat gum horse jug jet kettle key lion lamp mug net nest quilt rat rabbit sock tent vase vest worm watch yak yarn zebra ship shell chick chair cheese bath moth ring wing swing clock bee sheep spoon book hook wood snail train boat coat light night car jar farm fork horn corn turtle purse burger cow owl crown coin cake gate snake bike bone rose cube tube flute mat pan pin bin tin top mop bun rug frog crab drum flag plum milk desk belt chip sand sunset picnic basket pumpkin magnet").split(" ");
const SET = new Set(PIC_WORDS);
export const hasPic = (w) => SET.has(w);
export const pic = (w) => hasPic(w) ? `<img class="pic" src="img/${w}.webp" alt="" draggable="false" decoding="async">` : "";
