// The balance of forces: the panel that stays on screen during chapters.

import { esc, isChinese, listed } from "./format.js?v=ddff05e";
import { picture } from "./catalogue.js?v=ddff05e";
import { S, T, fill } from "./strings.js?v=ddff05e";
import { LOOKS } from "./looks.js?v=ddff05e";
import { book } from "./screens/parts.js?v=ddff05e";

// ▲ and ▼ are drawn as shapes, since no embedded face holds them; a hidden sign says the same to a screen reader
export const mark = (d) => `<i class="tri ${d > 0 ? "up" : "down"}" aria-hidden="true"></i><span class="vh">${d > 0 ? "+" : "−"}</span>`;
// a move as the Code's board writes it: a triangle and its size, "▲2", or "0" where nothing moved (prompt 21; on Meanwhile
// since prompt 22)
export const tri = (x) => (x ? `${mark(x)}${Math.abs(x)}` : "0");

const bar = (s, j, v) => `<span class="track" role="img" aria-label="${esc(fill(T.gauge, { name: s.meters[j].n, v, s: s.start[j] }))}"><span class="fill" style="width:${v}%"></span><span class="tick" style="left:${s.start[j]}%"></span></span>`;

// mode: "chapter" shows the starting values, "meanwhile" the chapter's two moves, "reckoning" starting values without
// icons. A starting value stands after the small start mark, "| 60", so that it does not read as a second value; the
// word "start" stands once, in the key at the head, the legend of the mark (prompt 20, the author's answer of 28
// November). On Meanwhile each gauge has two figures in order, the decision's move and then the events', "▲2 ▼6", as the
// Code's board has them, and a line under the gauges names them in that order (prompt 22, item 4.3 as the notes change
// it). step is the chapter played, with its effect and drift.
// After the name at the head stands the book that opens the Code at Values (prompt 21). On a phone a chapter and
// Meanwhile hide the head, so there the book stands at the end of the line under the gauges (prompt 22, the notes' new
// item: a book on the phone's gauges card)
export function panel(s, values, mode, step = null, phone = false) {
  const rows = s.meters.map((m, j) => {
    const side = mode === "meanwhile" ? `<span class="vh">${esc(S.yourDecision)} </span>${tri(step.effect[j])} <span class="vh">${esc(S.codeEvents)} </span>${tri(step.drift[j])}` : `<span class="tickmark"></span>${s.start[j]}`;
    return `<li class="force">
      <span class="icon"><img src="${picture(s.id, `force-${j + 1}`)}" alt=""></span>
      <span class="mid"><span class="name">${esc(m.n)}</span>${bar(s, j, values[j])}<span class="side">${side}</span></span>
      <span class="value">${values[j]}</span>
    </li>`;
  }).join("");
  const low = phone && mode !== "reckoning", door = low ? book("values", "forces") : "";
  const legend = mode === "chapter" ? `<p class="legend"><span class="tickmark"></span>${LOOKS[s.id].redMark ? fill(T.redMark, { list: listed(s.start, isChinese(T.redMark)) }) : fill(T.startAt, { n: listed(s.start, isChinese(T.startAt)) })}${door}</p>`
    : mode === "meanwhile" ? `<p class="legend"><span>${esc(S.yourDecision)}</span><span aria-hidden="true">·</span><span>${esc(S.codeEvents)}</span>${door}</p>` : "";
  return `<section class="forces f-${mode}" aria-label="${S.forces}">
    <header><span class="label">${S.forces}</span>${low ? "" : book("values", "forces")}<span class="key"><span class="tickmark"></span>${S.start}</span></header>
    <ul>${rows}</ul>
    ${legend}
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
