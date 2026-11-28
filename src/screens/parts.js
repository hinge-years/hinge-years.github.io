// Pieces that several screens share.

import { esc } from "../format.js?v=f02656f";
import { LEVERAGE } from "../strings.js?v=f02656f";
import { marks } from "../engine.js?v=f02656f";

export const leverageWord = (st) => LEVERAGE[marks(st.w) - 1];
export const diamonds = (st) => `<span class="diamonds" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= marks(st.w) ? ' class="on"' : ""}></i>`).join("")}</span>`;
export const letter = (i) => `<span class="letter" aria-hidden="true">${"ABC"[i]}</span>`;
export const p = (text, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${esc(text)}</p>`;
