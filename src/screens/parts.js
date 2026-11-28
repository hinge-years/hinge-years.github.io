// Pieces that several screens share.

import { esc, isChinese, times } from "../format.js?v=ca3e15e";
import { LEVERAGE, S, T, fill } from "../strings.js?v=ca3e15e";
import { marks } from "../engine.js?v=ca3e15e";

export const leverageWord = (st) => LEVERAGE[marks(st.w) - 1];
export const diamonds = (st) => `<span class="diamonds" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= marks(st.w) ? ' class="on"' : ""}></i>`).join("")}</span>`;
// the leverage of a stance as one line (prompt 20): the word, the diamonds, the multiplier, "Leverage ◆◆◇◇ ×0.9". The word of
// LEVERAGE is in its spoken name alone, "Leverage: limited, ×0.9", joined with the comma of the language
export const leverageLine = (st) => {
  const name = fill(T.leverage, { word: leverageWord(st) });
  return `<span class="lev" role="img" aria-label="${esc(`${name}${isChinese(name) ? "，" : ", "}${times(st.w)}`)}"><span>${esc(S.leverageName)}</span>${diamonds(st)}<span class="times">${times(st.w)}</span></span>`;
};
// The Code (prompt 21): its six parts, in order, and their names
export const CODE_PARTS = ["values", "leverage", "course", "events", "ending", "positions"];
export const codePart = (part) => ({ values: S.codeValues, leverage: S.leverageName, course: S.codeCourse, events: S.codeEvents, ending: S.codeEnding, positions: S.codePositions })[part];
// the book beside a group of numbers: a button that opens the Code at the part that explains them, spoken as "Code: Values".
// The drawing is reference/prompt21/reference/book-small.svg, in the colour of the words beside it. key tells two books of one
// screen apart (the stance card's and its dossier's), so that focus can return to the one that was touched
const BOOK = '<svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M13 4.6C10.400 2.700 6.300 2.300 2.600 3.500V15.600C6.300 14.400 10.400 14.800 13 16.700 15.600 14.800 19.700 14.400 23.400 15.600V3.500C19.700 2.300 15.600 2.700 13 4.600Z"/><path d="M13 4.600V16.700"/><path d="M2.600 15.600 1.800 17.400C5.800 16.300 10.300 16.700 13 18.700 15.700 16.700 20.200 16.300 24.200 17.400L23.400 15.600"/><path d="M5.200 6.900C6.900 6.500 8.800 6.600 10.500 7.300M5.200 9.500C6.900 9.100 8.800 9.200 10.500 9.900M5.200 12.100C6.900 11.700 8.800 11.800 10.500 12.500M15.500 7.300C17.200 6.600 19.100 6.500 20.800 6.900M15.500 9.900C17.200 9.200 19.100 9.100 20.800 9.500M15.500 12.500C17.200 11.800 19.100 11.700 20.800 12.100" stroke-width="0.9"/><path d="M13 18.700V21.300L11.900 20.300"/></svg>';
export const book = (part, key) => `<button type="button" class="code-book" data-act="code" data-part="${part}" data-key="book-${key}" aria-label="${esc(fill(T.codeDoor, { code: S.code, part: codePart(part) }))}">${BOOK}</button>`;
// a book after words, bound to their last word (in Chinese their last character), so that at the end of a line the two
// move on together and the book never stands alone
export const afterWords = (words, part, key) => {
  const at = isChinese(words) ? words.length - 1 : words.lastIndexOf(" ") + 1;
  return `${esc(words.slice(0, at))}<span class="code-last">${esc(words.slice(at))}${book(part, key)}</span>`;
};
export const letter = (i) => `<span class="letter" aria-hidden="true">${"ABC"[i]}</span>`;
export const p = (text, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${esc(text)}</p>`;
