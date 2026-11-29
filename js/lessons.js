// 10 уроков по плану Фатимы (docs/Сведения.md). Лист собирается из шаблона и слов ребёнка.
import { personal, seeded } from "./words.js?v=7344af0d";
import { l1, l2, l3, l4, l5 } from "./lessons-a.js?v=7344af0d";
import { l6, l7, l8, l9, l10 } from "./lessons-b.js?v=7344af0d";

export const LESSONS = [
  ["Алфавит: большие и маленькие буквы", "The alphabet", l1],
  ["Буквы: названия и звуки", "Letter names and sounds", l2],
  ["Звуки букв в словах", "Sounds in words", l3],
  ["Буквосочетания: sh, ch, th, ee, oo", "Letter teams", l4],
  ["Сложные сочетания и исключения", "More letter teams", l5],
  ["Чтение слов", "Read the words", l6],
  ["Чтение предложений", "Read the sentences", l7],
  ["Текст о семье", "My family", l8],
  ["Чтение, письмо, произношение", "Read, write, say", l9],
  ["Итоговая проверка", "Final check", l10],
];

export function buildSheet(kid, n) {
  const [, en, fn] = LESSONS[n - 1];
  const p = personal(kid);
  const rnd = seeded(kid.id + ":" + n);
  return `<h3>Lesson ${n} · ${en}</h3>${fn(p, rnd)}`;
}
