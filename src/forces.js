// The balance of forces: the panel that stays on screen during chapters.

import { esc, isChinese, listed } from "./format.js?v=4dcdad1";
import { picture } from "./catalogue.js?v=4dcdad1";
import { S, T, fill } from "./strings.js?v=4dcdad1";
import { LOOKS } from "./looks.js?v=4dcdad1";
import { book } from "./screens/parts.js?v=4dcdad1";

// ▲ and ▼ are drawn as shapes, since no embedded face holds them; a hidden sign says the same to a screen reader
export const mark = (d) => `<i class="tri ${d > 0 ? "up" : "down"}" aria-hidden="true"></i><span class="vh">${d > 0 ? "+" : "−"}</span>`;

const bar = (s, j, v) => `<span class="track" role="img" aria-label="${esc(fill(T.gauge, { name: s.meters[j].n, v, s: s.start[j] }))}"><span class="fill" style="width:${v}%"></span><span class="tick" style="left:${s.start[j]}%"></span></span>`;

// mode: "chapter" shows the starting values, "meanwhile" the chapter's drift, "reckoning" starting values without icons.
// A starting value stands after the small start mark, "| 60", so that it does not read as a second value; the word
// "start" stands once, in the key at the head, the legend of the mark (prompt 20, the author's answer of 28 November).
// After the name at the head stands the book that opens the Code at Values (prompt 21); on a phone a chapter and
// Meanwhile hide the head, and the book with it
export function panel(s, values, mode, drift) {
  const rows = s.meters.map((m, j) => {
    const side = mode === "meanwhile" ? (drift[j] ? `${mark(drift[j])} ${Math.abs(drift[j])}` : S.steady) : `<span class="tickmark"></span>${s.start[j]}`;
    return `<li class="force">
      <span class="icon"><img src="${picture(s.id, `force-${j + 1}`)}" alt=""></span>
      <span class="mid"><span class="name">${esc(m.n)}</span>${bar(s, j, values[j])}<span class="side">${side}</span></span>
      <span class="value">${values[j]}</span>
    </li>`;
  }).join("");
  return `<section class="forces f-${mode}" aria-label="${S.forces}">
    <header><span class="label">${S.forces}</span>${book("values", "forces")}<span class="key"><span class="tickmark"></span>${S.start}</span></header>
    <ul>${rows}</ul>
    ${mode === "chapter" ? `<p class="legend"><span class="tickmark"></span>${LOOKS[s.id].redMark ? fill(T.redMark, { list: listed(s.start, isChinese(T.redMark)) }) : fill(T.startAt, { n: listed(s.start, isChinese(T.startAt)) })}</p>` : ""}
  </section>`;
}

// the codex preview: what the choice would move
export function previewBars(s, values, p) {
  return `<div class="preview">${s.meters.map((m, j) => {
    const a = values[j], b = p.after[j], d = p.change[j];
    const change = d > 0 ? `<span class="gain" style="left:${a}%;width:${d}%"></span>` : d < 0 ? `<span class="lost" style="left:${b}%;width:${-d}%"></span>` : "";
    return `<span class="name">${esc(m.n)}</span>
      <span class="track"><span class="fill" style="width:${Math.min(a, b)}%"></span>${change}</span>
      <span class="num">${d ? `<strong>${mark(d)} ${Math.abs(d)}</strong><span class="to"> ${fill(T.toValue, { v: b })}</span>` : `<strong>${S.steady}</strong>`}</span>`;
  }).join("")}</div>
  <p class="keys"><span><i class="gain"></i>${S.gain}</span><span><i class="lost"></i>${S.loss}</span></p>`;
}
