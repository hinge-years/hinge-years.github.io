// A spoken line, shown the way the canvas shows it. Five forms: letters, clusters, words, picture, spoken.

import { esc } from "./format.js?v=ddff05e";
import { handsOf, picture } from "./catalogue.js?v=ddff05e";
import { chinesePage } from "./content.js?v=ddff05e";
import { S } from "./strings.js?v=ddff05e";
import { LOOKS } from "./looks.js?v=ddff05e";

const n2 = (x) => (x === undefined ? 0 : x);

function ink(h, floor) {
  if (h.kind === "letters") return h.words.map((w) => `<span class="w">${w.map((c) => (c.length === 1 ? esc(c[0])
    : `<span style="transform:translateY(${n2(c[1])}px) rotate(${n2(c[2])}deg) scale(${c[3] ?? 1});opacity:${Math.max(floor, c[4] ?? 1)}">${esc(c[0])}</span>`)).join("")}</span>`).join(" ");
  if (h.kind === "clusters") return h.words.map((w) => `<span class="w" style="margin-right:${n2(w[0])}px;transform:rotate(${n2(w[1])}deg);opacity:${Math.max(floor, w[2] ?? 1)}">${w[3].map((c) => (c.length === 1 ? esc(c[0])
    : `<span style="transform-origin:${h.origin};transform:scale(${c[1]},${c[2]})">${esc(c[0])}</span>`)).join("")}</span>`).join(" ");
  return h.words.map((w) => `<span class="w" style="transform:translateY(${n2(w[1])}px) rotate(${n2(w[2])}deg);opacity:${Math.max(floor, w[3] ?? 1)}">${esc(w[0])}</span>`).join(" ");
}

export const isPicture = (id, who) => handsOf(id)[`npc${who.n}-ch${who.line.chapter}`]?.kind === "picture";

/* where: "card" (chapter, wide), "phone" (chapter, phone) or "codex".
   The hand writes the speaker's own words (native, or the English where those are English); the reader's language
   stands beneath wherever it differs from them: in English the English under a native line, in Chinese the Chinese
   under every line (prompt 16, section 4). On a Chinese page an English hand or spoken line is marked as English. */
export function line(id, who, where) {
  const { n, line: l } = who;
  const key = `npc${n}-ch${l.chapter}`;
  const h = handsOf(id)[key];
  const text = l.native ?? l.en, reader = l.reader ?? l.en;
  const under = reader !== text ? `<span class="reader">${esc(reader)}</span>` : "";
  const en = chinesePage() ? ' lang="en"' : "";
  if (h?.kind === "picture") return `<img class="line-picture" src="${picture(id, `line-${key}`)}" lang="${LOOKS[id].lineLang}" alt="${esc(l.native)}">${under}`;
  if (!h || h.kind === "spoken") return `<span class="spoken-label">${S.spoken}</span><span class="spoken"${en}>${esc(l.en)}</span>${under}`;
  // a hand that writes English (the speaker's own language, or the English the canvas shows for now) is set once in the
  // body face on a phone's card and in the dossier, where a hand is hardest to read; the wide card keeps the hand
  // (prompt 22, item 4.6 as the notes change it; upright, since the game has no italics, PROMPT.md rule 5)
  if (!h.lang && (where === "phone" || where === "codex")) {
    const print = `<span class="print"${en}>${esc(text)}</span>`;
    return (h.card ? `<span class="slip" style="background:${h.card.background};color:${h.color || h.card.color}">${print}</span>` : print) + under;
  }
  const style = `font-family:'${h.family}',cursive;font-weight:${h.weight};font-size:max(15px, ${h.size}px * var(--hand,1));font-size:max(15px, round(${h.size}px * var(--hand,1), 1px));line-height:${h.lineHeight}`;
  const hand = `<span class="hand" role="img" aria-label="${esc(text)}"${h.lang ? ` lang="${h.lang}"` : en}${h.dir ? ` dir="${h.dir}"` : ""} style="${style}">${ink(h, where === "codex" ? LOOKS[id].codexInk || 0 : 0)}</span>`;
  return (h.card ? `<span class="slip" style="background:${h.card.background};color:${h.color || h.card.color}">${hand}</span>` : hand) + under;
}
