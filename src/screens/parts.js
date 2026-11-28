// Pieces that several screens share.

import { esc, isChinese, times } from "../format.js?v=d36d576";
import { LEVERAGE, S, T, fill } from "../strings.js?v=d36d576";
import { marks } from "../engine.js?v=d36d576";

export const leverageWord = (st) => LEVERAGE[marks(st.w) - 1];
export const diamonds = (st) => `<span class="diamonds" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= marks(st.w) ? ' class="on"' : ""}></i>`).join("")}</span>`;
// the leverage of a stance as one line (prompt 20): the word, the diamonds, the multiplier, "Leverage ◆◆◇◇ ×0.9". The word of
// LEVERAGE is in its spoken name alone, "Leverage: limited, ×0.9", joined with the comma of the language
export const leverageLine = (st) => {
  const name = fill(T.leverage, { word: leverageWord(st) });
  return `<span class="lev" role="img" aria-label="${esc(`${name}${isChinese(name) ? "，" : ", "}${times(st.w)}`)}"><span>${esc(S.leverageName)}</span>${diamonds(st)}<span class="times">${times(st.w)}</span></span>`;
};
export const letter = (i) => `<span class="letter" aria-hidden="true">${"ABC"[i]}</span>`;
export const p = (text, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${esc(text)}</p>`;
