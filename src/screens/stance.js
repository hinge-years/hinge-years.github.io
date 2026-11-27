// 3 Stance: b-Stance, b-Phone-Stance

import { esc } from "../format.js?v=e2c7e49";
import { stage } from "../scene.js?v=e2c7e49";
import { picture } from "../catalogue.js?v=e2c7e49";
import { diamonds, leverageWord } from "./parts.js?v=e2c7e49";
import { S, T, fill } from "../strings.js?v=e2c7e49";
import { LOOKS } from "../looks.js?v=e2c7e49";

const card = (s, st) => `<section class="paper stance-card" aria-live="polite">
    <div class="label row"><span>${S.stance}</span><span class="lev">${fill(T.leverage, { word: leverageWord(st) })}${diamonds(st)}</span></div>
    <h2>${esc(st.n)}</h2>
    <p class="who">${esc(st.d)}</p>
    <div class="buttons"><a class="button" href="#/${s.id}/${st.k}/0/chapter">${S.takeStance}</a><button type="button" class="button plain" data-act="codex-stance" data-k="${st.k}">${S.codex}</button></div>
  </section>`;

export function stanceScreen({ s, st, phone }) {
  const at = s.ids.indexOf(st), near = (d) => s.ids[(at + d + s.ids.length) % s.ids.length];
  const fig = (i, cls) => `<img class="figure ${cls}" src="${picture(s.id, `stance-${i.k}`)}" alt="">`;
  const head = `<section class="card stance-head"><div class="title"><span class="year">${s.year}</span><h1 tabindex="-1">${esc(fill(T.who, { place: s.place }))}</h1></div>${phone ? "" : `<p>${S.stanceIntro}</p><p>${S.stanceIsAPosition}</p>`}</section>`;
  const back = stage(s.id, LOOKS[s.id].backdrop);
  if (phone) {
    const arrow = (d, label, path) => `<button type="button" class="step" aria-label="${label}" data-act="stance" data-k="${near(d).k}" data-key="step${d}"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
    return `<main class="screen stance">${back}<div class="ui">
      ${head}
      <div class="figures">${fig(near(-1), "prev")}${fig(near(1), "next")}${fig(st, "here")}</div>
      <div class="bottom"><div class="steps">${arrow(-1, S.previousStance, "M11 3 L5 9 L11 15")}<span class="count">${fill(T.of, { i: at + 1, n: s.ids.length })}</span>${arrow(1, S.nextStance, "M7 3 L13 9 L7 15")}</div>${card(s, st)}</div>
    </div></main>`;
  }
  return `<main class="screen stance">${back}<div class="ui">
    <div class="top">${head}${card(s, st)}</div>
    <div class="figures">${s.ids.map((i) => `<div class="one${i === st ? " on" : ""}">${fig(i, "").replace("<img ", `<img data-act="stance" data-k="${i.k}" `)}<button type="button" class="pick" aria-pressed="${i === st}" data-act="stance" data-k="${i.k}" data-key="pick-${i.k}">${esc(i.n)}${diamonds(i)}</button></div>`).join("")}</div>
  </div></main>`;
}
