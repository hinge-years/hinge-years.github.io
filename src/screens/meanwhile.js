// 6 Meanwhile: b-Meanwhile, b-Phone-Meanwhile. Under the news, the chapter's events in parts (prompt 14, section 4).

import { esc } from "../format.js?v=ddff05e";
import { stage } from "../scene.js?v=ddff05e";
import { panel, mark } from "../forces.js?v=ddff05e";
import { letter, book, afterWords } from "./parts.js?v=ddff05e";
import { S, T, fill } from "../strings.js?v=ddff05e";

// the gauges that move, "Government authority ▼ 4 · Soviet radicalism ▲ 2" (prompt 20); a weakened part's figures are
// rounded to whole points. No event and no decision moves nothing, in any run (the author's count, 28 November, and a
// test), so a line is never empty and no "steady" stands here
const figures = (s, d) => s.meters.map((m, j) => [m, Math.round(d[j])]).filter(([, x]) => x)
  .map(([m, x]) => `<span class="one">${esc(m.n)} ${mark(x)} ${Math.abs(x)}</span>`).join(" · ");

// why a part is weaker; a part weakened both ways carries both notes, and a part as in the record none (prompt 20)
export const notes = (s, part) => part.why.map((w) => (w.by === "course" ? fill(T.eventWeakenedByCourse, { course: s.chapters[w.chapter].opts[w.option].t }) : S.eventWeakenedCarried));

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
        <section class="card decision"><div class="label">${afterWords(S.yourDecision, "course", "decision")}</div><div class="what">${letter(last.option)}<h1 tabindex="-1">${esc(o.t)}</h1></div>${phone ? "" : `<div class="change">${figures(s, last.effect)}</div>`}</section>
        ${panel(s, run.values, "meanwhile", last, phone)}
      </div>
      <div class="low">
        <section class="slip-news"><h2>${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}${S.meanwhile}${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}${book("events", "slip")}</h2><p>${esc(c.tide)}</p>${events(s, last.parts)}</section>
        <a class="button go" href="${href}">${end ? S.seeEnd : esc(fill(T.next, { title: s.chapters[ch + 1].h }))}</a>
      </div>
    </div>
  </main>`;
}
