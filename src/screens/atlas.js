// 1 Atlas: b-Atlas, b-Phone-Atlas; the language control at the top right of the header (prompt 16, frames e-atlas, h-atlas)

import { esc, nativeName } from "../format.js?v=ca3e15e";
import { settings } from "../content.js?v=ca3e15e";
import { scene } from "../catalogue.js?v=ca3e15e";
import { S } from "../strings.js?v=ca3e15e";
import { BUILT } from "../looks.js?v=ca3e15e";
import { languageControl } from "./runbar.js?v=ca3e15e";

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
    <header><div class="head"><h1 tabindex="-1">${S.wordmark}</h1><span class="label tagline">${S.tagline}</span></div>${phone ? languageControl("lang-open", true) : `<div class="side">${languageControl("lang-open", false)}</div>`}</header>
    <ul class="tiles">${tiles}</ul>
  </main>`;
}
