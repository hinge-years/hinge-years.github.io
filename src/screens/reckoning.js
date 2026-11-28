// 7 Reckoning: b-Reckoning, b-Phone-Reckoning; on ground glass since prompt 17: the ending's picture blurred behind the
// whole page, and everything below the picture on one sheet of misty white

import { esc, inSentence, shortPlace } from "../format.js?v=02b6df1";
import { outcome, room } from "../engine.js?v=02b6df1";
import { picture, pictureAlt } from "../catalogue.js?v=02b6df1";
import { panel } from "../forces.js?v=02b6df1";
import { p } from "./parts.js?v=02b6df1";
import { S, T, fill } from "../strings.js?v=02b6df1";

export function reckoning({ s, st, run, phone }) {
  const out = outcome(s, run.values, run.picks), hist = s.outcomes.find((o) => o.hist), a = s.analysis;
  const r = room(run.log);
  const roomText = out.hist ? (r.percent < 40 ? S.roomTide : S.roomSame) : S.roomLeft;
  const sec = (label, title, body, cls = "") => `<section${cls ? ` class="${cls}"` : ""}><div class="label">${label}</div>${title ? `<h2>${esc(title)}</h2>` : ""}${body}</section>`;
  const fold = (label, title, body, open) => `<details${open ? " open" : ""}><summary><span class="label">${label}</span><span class="h">${title}</span></summary>${body}</details>`;
  const drivers = `<div class="drivers">${a.drivers.map((d) => `<div><h3>${esc(d.h)}</h3>${p(d.t)}</div>`).join("")}</div>`;
  const alts = `<ol class="alts">${a.alt.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;   // numbered, at the author's request (the board has bullets)
  const record = out.hist ? "" : sec(S.record, hist.title, p(hist.txt));
  const fate = sec(S.people, S.became, p(st.fate));
  const roomSec = sec(S.room, "", `<div class="roombar" role="img" aria-label="${fill(T.roomSpoken, { p: r.percent })}"><i style="width:${r.percent}%"></i></div>
      <div class="roomkey"><span>${fill(T.yours, { n: r.you, p: r.percent })}</span><span>${fill(phone ? T.beyondShort : T.beyond, { n: r.events })}</span></div>${p(roomText)}`, "room");
  const forces = panel(s, run.values, "reckoning");
  const ends = s.outcomes.map((o) => (phone ? `<div${o === out ? ' class="on"' : ""}><strong>${esc(o.title)}.</strong> ${esc(o.how)}</div>` : `<div${o === out ? ' class="on"' : ""}><strong>${esc(o.title)}</strong><span>${esc(o.how)}</span></div>`)).join("");
  const go = `<div class="go"><a class="button" href="#/${s.id}/stance">${esc(fill(T.again, { place: shortPlace(s.place) }))}</a><a class="button plain" href="#/">${S.another}</a></div>${p(S.caution, "caution")}`;
  const verdict = `<header class="plate"><img src="${picture(s.id, `end-${out.k}`)}" alt="${esc(pictureAlt(s.id, `end-${out.k}`))}">
      <section class="card verdict"><div class="label">${esc(fill(T.asWho, { place: s.place, year: s.year, stance: inSentence(st.n) }))}</div><h1 tabindex="-1">${esc(out.title)}</h1><div class="stamp label">${out.hist ? S.closeToRecord : S.different}</div></section></header>`;
  const mist = `<div class="mist" aria-hidden="true"><img src="${picture(s.id, `end-${out.k}`)}" alt=""></div>`;
  if (phone) return `<main class="reckoning">${mist}${verdict}<div class="body">
      ${p(out.txt, "lead")}${record}${forces}${fate}${roomSec}
      <div class="folds">${fold(S.causes, S.drove, drivers, true)}${fold(S.outcome, S.whyEnded, p(a.why))}${fold(S.counterfactuals, S.differently, alts)}${fold(S.historiography, S.argue, p(a.debate))}${fold(S.endings, S.everyWay, `<div class="ends">${ends}</div>`)}</div>
      ${go}</div></main>`;
  return `<main class="reckoning">${mist}${verdict}<div class="body">
      <div class="main">${p(out.txt, "lead")}${record}${fate}${roomSec}${sec(S.causes, S.drove, drivers, "causes")}${sec(S.outcome, S.whyEnded, p(a.why))}${sec(S.counterfactuals, S.differently, alts, "alts")}${sec(S.historiography, S.argue, p(a.debate))}</div>
      <aside>${forces}<section class="endings"><div class="label">${S.endings}</div><h2>${S.everyWay}</h2><div class="ends">${ends}</div></section>${go}</aside>
    </div></main>`;
}
