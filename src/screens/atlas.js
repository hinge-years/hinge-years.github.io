// 1 Atlas: b-Atlas, b-Phone-Atlas; the language control at the top right of the header (prompt 16, frames e-atlas, h-atlas)

import { esc, nativeName } from "../format.js?v=02b6df1";
import { settings } from "../content.js?v=02b6df1";
import { scene } from "../catalogue.js?v=02b6df1";
import { S } from "../strings.js?v=02b6df1";
import { BUILT } from "../looks.js?v=02b6df1";
import { languageControl } from "./runbar.js?v=02b6df1";

export function atlas({ phone }) {
  const tiles = settings().map((s) => {
    const open = BUILT.includes(s.id);
    const art = scene(s.id, "cover");
    return `<li><a class="tile"${open ? ` href="#/${s.id}"` : ' aria-disabled="true"'} data-tile="${s.id}">
      <span class="frame">${art.files.map((f) => `<img src="${f}" alt="">`).join("")}</span>
      <span class="when"><span class="year">${s.year}</span><span class="place">${esc(s.place)}</span></span>
      ${phone ? "" : `<span class="event">${s.native ? `${nativeName(s.native, s.id)} · ` : ""}${esc(s.event)}</span>`}
    </a></li>`;
  }).join("");
  return `<main class="atlas">
    <header><div class="head"><h1 tabindex="-1">${S.wordmark}</h1><span class="label tagline">${S.tagline}</span></div>${phone ? languageControl("lang-open", true) : `<div class="side">${languageControl("lang-open", false)}<span class="label span">${S.span}</span></div>`}</header>
    <ul class="tiles">${tiles}</ul>
  </main>`;
}
