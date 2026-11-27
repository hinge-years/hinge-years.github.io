// 6 Meanwhile: b-Meanwhile, b-Phone-Meanwhile

import { esc } from "../format.js";
import { stage } from "../scene.js";
import { panel, mark } from "../forces.js";
import { letter } from "./parts.js";
import { S, T, fill } from "../strings.js";

export function meanwhile({ s, st, run, picks, phone }) {
  const ch = picks.length - 1, c = s.chapters[ch], last = run.log[ch], o = c.opts[last.option];
  const end = ch === s.chapters.length - 1;
  const href = `#/${s.id}/${st.k}/${picks.map((i) => "abc"[i]).join("")}/${end ? "reckoning" : "chapter"}`;
  const change = s.meters.map((m, j) => `<span class="one">${esc(m.n)} ${last.effect[j] ? `${mark(last.effect[j])} ${Math.abs(last.effect[j])}` : `<span>${S.steady}</span>`}</span>`).join(" · ");
  return `<main class="screen meanwhile">
    ${stage(s.id, `scene-${ch + 1}`, { cls: "day", hidden: true })}
    ${stage(s.id, `scene-${ch + 1}-after`, { cls: "after" })}
    <div class="ui">
      <div class="top">
        <section class="card decision"><div class="label">${S.yourDecision}</div><div class="what">${letter(last.option)}<h1 tabindex="-1">${esc(o.t)}</h1></div>${phone ? "" : `<div class="change">${change}</div>`}</section>
        ${panel(s, run.values, "meanwhile", last.drift)}
      </div>
      <div class="low">
        <section class="slip-news"><h2>${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}${S.meanwhile}${phone ? "" : '<i class="dia" aria-hidden="true"></i>'}</h2><p>${esc(c.tide)}</p></section>
        <a class="button go" href="${href}">${end ? S.seeEnd : esc(fill(T.next, { title: s.chapters[ch + 1].h }))}</a>
      </div>
    </div>
  </main>`;
}
