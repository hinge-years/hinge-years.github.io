// 7 Reckoning: b-Reckoning, b-Phone-Reckoning; on ground glass since prompt 17: the ending's picture blurred behind the
// whole page, and everything below the picture on one sheet of misty white

import { esc, inSentence, shortPlace, runIn } from "../format.js?v=4dcdad1";
import { outcome, room } from "../engine.js?v=4dcdad1";
import { picture, pictureAlt } from "../catalogue.js?v=4dcdad1";
import { panel } from "../forces.js?v=4dcdad1";
import { p, afterWords } from "./parts.js?v=4dcdad1";
import { S, T, fill } from "../strings.js?v=4dcdad1";

export function reckoning({ s, st, run, phone }) {
  const out = outcome(s, run.values, run.picks), hist = s.outcomes.find((o) => o.hist), a = s.analysis;
  const r = room(run.log);
  const roomText = out.hist ? (r.percent < 40 ? S.roomTide : S.roomSame) : S.roomLeft;
  // a section with a small label above its heading, or a heading alone (prompt 20); the record and the room keep their labels
  const sec = (label, title, body, cls = "") => `<section${cls ? ` class="${cls}"` : ""}>${label ? `<div class="label">${label}</div>` : ""}${title ? `<h2>${esc(title)}</h2>` : ""}${body}</section>`;
  const fold = (title, body, open) => `<details${open ? " open" : ""}><summary><span class="h">${title}</span></summary>${body}</details>`;
  const drivers = `<div class="drivers">${a.drivers.map((d) => `<div><h3>${esc(d.h)}</h3>${p(d.t)}</div>`).join("")}</div>`;
  const alts = `<ol class="alts">${a.alt.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;   // numbered, at the author's request (the board has bullets)
  const record = out.hist ? "" : sec(S.record, hist.title, p(hist.txt));
  const fate = sec("", S.becamePeople, p(st.fate));
  const roomSec = sec(S.room, "", `<div class="roombar" role="img" aria-label="${fill(T.roomSpoken, { p: r.percent })}"><i style="width:${r.percent}%"></i></div>
      <div class="roomkey"><span>${fill(T.yours, { n: r.you, p: r.percent })}</span><span>${fill(phone ? T.beyondShort : T.beyond, { n: r.events })}</span></div>${p(roomText)}`, "room");
  const forces = panel(s, run.values, "reckoning");
  const ends = s.outcomes.map((o) => (phone ? `<div${o === out ? ' class="on"' : ""}>${runIn(esc(o.title), esc(o.how))}</div>` : `<div${o === out ? ' class="on"' : ""}><strong>${esc(o.title)}</strong><span>${esc(o.how)}</span></div>`)).join("");
  const go = `<div class="go"><a class="button" href="#/${s.id}/stance">${esc(fill(T.again, { place: shortPlace(s.place) }))}</a><a class="button plain" href="#/">${S.another}</a></div>${p(S.caution, "caution")}`;
  const verdict = `<header class="plate"><img src="${picture(s.id, `end-${out.k}`)}" alt="${esc(pictureAlt(s.id, `end-${out.k}`))}">
      <section class="card verdict"><div class="label">${esc(fill(T.asWho, { place: s.place, year: s.year, stance: inSentence(st.n) }))}</div><h1 tabindex="-1">${esc(out.title)}</h1><div class="stamp label">${out.hist ? S.closeToRecord : S.different}</div></section></header>`;
  const mist = `<div class="mist" aria-hidden="true"><img src="${picture(s.id, `end-${out.k}`)}" alt=""></div>`;
  if (phone) return `<main class="reckoning">${mist}${verdict}<div class="body">
      ${p(out.txt, "lead")}${record}${forces}${fate}${roomSec}
      <div class="folds">${fold(S.drove, drivers, true)}${fold(S.whyEnded, p(a.why))}${fold(S.differently, alts)}${fold(S.argue, p(a.debate))}${fold(afterWords(S.everyWay, "ending", "endings"), `<div class="ends">${ends}</div>`)}</div>
      ${go}</div></main>`;
  return `<main class="reckoning">${mist}${verdict}<div class="body">
      <div class="main">${p(out.txt, "lead")}${record}${fate}${roomSec}${sec("", S.drove, drivers, "causes")}${sec("", S.whyEnded, p(a.why))}${sec("", S.differently, alts, "alts")}${sec("", S.argue, p(a.debate))}</div>
      <aside>${forces}<section class="endings"><h2>${afterWords(S.everyWay, "ending", "endings")}</h2><div class="ends">${ends}</div></section>${go}</aside>
    </div></main>`;
}
