// A spoken line, shown the way the canvas shows it. Five forms: letters, clusters, words, picture, spoken.

import { esc } from "./format.js?v=e2c7e49";
import { handsOf, picture } from "./catalogue.js?v=e2c7e49";
import { S } from "./strings.js?v=e2c7e49";
import { LOOKS } from "./looks.js?v=e2c7e49";

const n2 = (x) => (x === undefined ? 0 : x);

function ink(h, floor) {
  if (h.kind === "letters") return h.words.map((w) => `<span class="w">${w.map((c) => (c.length === 1 ? esc(c[0])
    : `<span style="transform:translateY(${n2(c[1])}px) rotate(${n2(c[2])}deg) scale(${c[3] ?? 1});opacity:${Math.max(floor, c[4] ?? 1)}">${esc(c[0])}</span>`)).join("")}</span>`).join(" ");
  if (h.kind === "clusters") return h.words.map((w) => `<span class="w" style="margin-right:${n2(w[0])}px;transform:rotate(${n2(w[1])}deg);opacity:${Math.max(floor, w[2] ?? 1)}">${w[3].map((c) => (c.length === 1 ? esc(c[0])
    : `<span style="transform-origin:${h.origin};transform:scale(${c[1]},${c[2]})">${esc(c[0])}</span>`)).join("")}</span>`).join(" ");
  return h.words.map((w) => `<span class="w" style="transform:translateY(${n2(w[1])}px) rotate(${n2(w[2])}deg);opacity:${Math.max(floor, w[3] ?? 1)}">${esc(w[0])}</span>`).join(" ");
}

export const isPicture = (id, who) => handsOf(id)[`npc${who.n}-ch${who.line.chapter}`]?.kind === "picture";

// where: "card" (chapter, wide), "phone" (chapter, phone) or "codex"
export function line(id, who, where) {
  const { n, line: l } = who;
  const key = `npc${n}-ch${l.chapter}`;
  const h = handsOf(id)[key];
  const own = l.native && l.native !== l.en;             // the speaker's language is shown, English beneath
  const text = l.native ?? l.en;
  const under = own ? `<span class="english">${esc(l.en)}</span>` : "";
  if (h?.kind === "picture") return `<img class="line-picture" src="${picture(id, `line-${key}`)}" lang="${LOOKS[id].lineLang}" alt="${esc(l.native)}">${under}`;
  if (!h || h.kind === "spoken") return `<span class="spoken-label">${S.spoken}</span><span class="spoken">${esc(l.en)}</span>`;
  const style = `font-family:'${h.family}',cursive;font-weight:${h.weight};font-size:max(15px, ${h.size}px * var(--hand,1));font-size:max(15px, round(${h.size}px * var(--hand,1), 1px));line-height:${h.lineHeight}`;
  const hand = `<span class="hand" role="img" aria-label="${esc(text)}"${h.lang ? ` lang="${h.lang}"` : ""}${h.dir ? ` dir="${h.dir}"` : ""} style="${style}">${ink(h, where === "codex" ? LOOKS[id].codexInk || 0 : 0)}</span>`;
  return (h.card ? `<span class="slip" style="background:${h.card.background};color:${h.color || h.card.color}">${hand}</span>` : hand) + under;
}
