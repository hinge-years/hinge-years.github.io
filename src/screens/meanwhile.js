// 6 Meanwhile: b-Meanwhile, b-Phone-Meanwhile. Under the news, the chapter's events in parts (prompt 14, section 4).

import { esc } from "../format.js?v=f02656f";
import { stage } from "../scene.js?v=f02656f";
import { panel, mark } from "../forces.js?v=f02656f";
import { letter } from "./parts.js?v=f02656f";
import { S, T, fill } from "../strings.js?v=f02656f";

// "Government authority ▼ 4 · Soviet radicalism ▲ 2 · War strain steady"; a weakened part's figures are rounded to whole points
const figures = (s, d) => s.meters.map((m, j) => {
  const x = Math.round(d[j]);
  return `<span class="one">${esc(m.n)} ${x ? `${mark(x)} ${Math.abs(x)}` : `<span>${S.steady}</span>`}</span>`;
}).join(" · ");

// as in the record, or why the part is weaker; a part weakened both ways carries both notes
const notes = (s, part) => (part.why.length ? part.why.map((w) => (w.by === "course" ? fill(T.eventWeakenedByCourse, { course: s.chapters[w.chapter].opts[w.option].t }) : S.eventWeakenedCarried)) : [S.eventAsRecorded]);

const events = (s, parts) => `<ul class="parts">${parts.map((e) => `<li${e.why.length ? ' class="weak"' : ""}>
      <span class="name">${esc(e.name)}</span><span class="figs">${figures(s, e.d)}</span>${notes(s, e).map((n) => `<span class="note">${esc(n)}</span>`).join("")}
    </li>`).join("")}</ul>`;

export function meanwhile({ s, st, run, picks, phone }) {
  const ch = picks.length - 1, c = s.chapters[ch], last = run.log[ch], o = c.opts[last.option];
  const end = ch === s.chapters.length - 1;
  const href = `#/${s.id}/${st.k}/${picks.map((i) => "abc"[i]).join("")}/${end ? "reckoning" : "chapter"}`;
  return `<main class="screen meanwhile">
    ${stage(s.id, `scene-${ch + 1}`, { cls: "day", hidden: true })}
    ${stage(s.id, `scene-${ch + 1}-after`, { cls: "after" })}
    <div class="ui">
      <div class="top">
        <section class="card decision"><div class="label">${S.yourDecision}</div><div class="what">${letter(last.option)}<h1 tabindex="-1">${esc(o.t)}</h1></div>${phone ? "" : `<div class="change">${figures(s, last.effect)}</div>`}</section>
        ${panel(s, run.values, "meanwhile", last.drift)}
      </div>
      <div class="low">
        <section class="slip-news"><h2>${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}${S.meanwhile}${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}</h2><p>${esc(c.tide)}</p>${events(s, last.parts)}</section>
        <a class="button go" href="${href}">${end ? S.seeEnd : esc(fill(T.next, { title: s.chapters[ch + 1].h }))}</a>
      </div>
    </div>
  </main>`;
}
