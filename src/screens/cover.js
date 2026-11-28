// 2 Setting cover: b-Cover, b-Phone-Cover

import { esc, shortPlace, nativeName } from "../format.js?v=02b6df1";
import { stage } from "../scene.js?v=02b6df1";
import { S, T, fill } from "../strings.js?v=02b6df1";
import { LOOKS } from "../looks.js?v=02b6df1";

const title = (s) => (LOOKS[s.id].nativeTitle
  ? `<div class="title native"><span class="own">${nativeName(s.native, s.id)}</span><span class="latin"><span class="year">${s.year}</span><h1 tabindex="-1">${esc(s.place)}</h1></span></div>`
  : `<div class="title${s.place.includes(" ") ? " run" : ""}"><h1 tabindex="-1">${esc(s.place)}</h1> <span class="year">${s.year}</span></div>`);

export function cover({ s, phone }) {
  return `<main class="screen cover ${LOOKS[s.id].cover}${LOOKS[s.id].nativeTitle ? " own-name" : ""}">
    ${stage(s.id, "cover", { y: 70 })}
    <div class="ui">
      <section class="card cover-card">
        <div class="label">${esc(s.event)}</div>
        ${title(s)}
        <p class="intro">${esc(s.intro)}</p>
        ${phone ? "" : `<div class="tags">${s.tags.map(esc).join(" · ")}</div>`}
        <div class="buttons"><a class="button" href="#/${s.id}/stance">${esc(fill(T.enter, { place: shortPlace(s.place), year: s.year }))}</a><button type="button" class="button plain" data-act="codex-setting">${S.codex}</button></div>
      </section>
    </div>
  </main>`;
}
