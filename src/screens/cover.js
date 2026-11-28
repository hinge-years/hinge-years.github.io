// 2 Setting cover: b-Cover, b-Phone-Cover

import { esc, nativeName } from "../format.js?v=d36d576";
import { stage } from "../scene.js?v=d36d576";
import { S, T } from "../strings.js?v=d36d576";
import { LOOKS } from "../looks.js?v=d36d576";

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
        ${phone ? "" : `<div class="tags">${s.tags.slice(0, 2).map(esc).join(" · ")}</div>`}
        <div class="buttons"><a class="button" href="#/${s.id}/stance">${esc(T.enter)}</a><button type="button" class="button plain" data-act="codex-setting">${S.codex}</button></div>
      </section>
    </div>
  </main>`;
}
