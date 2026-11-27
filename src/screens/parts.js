// Pieces that several screens share.

import { esc } from "../format.js?v=e2c7e49";
import { LEVERAGE, S } from "../strings.js?v=e2c7e49";
import { marks } from "../engine.js?v=e2c7e49";

export const leverageWord = (st) => LEVERAGE[marks(st.w) - 1];
export const diamonds = (st) => `<span class="diamonds" aria-hidden="true">${[1, 2, 3, 4].map((i) => `<i${i <= marks(st.w) ? ' class="on"' : ""}></i>`).join("")}</span>`;
export const letter = (i) => `<span class="letter" aria-hidden="true">${"ABC"[i]}</span>`;
export const home = () => `<a class="home" href="#/">${S.wordmark}</a>`;
export const p = (text, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${esc(text)}</p>`;
