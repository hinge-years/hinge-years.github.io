// 1 Atlas: b-Atlas, b-Phone-Atlas

import { esc, nativeName } from "../format.js";
import { settings } from "../content.js";
import { scene } from "../catalogue.js";
import { S } from "../strings.js";
import { BUILT } from "../looks.js";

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
    <header><div class="head"><h1 tabindex="-1">${S.wordmark}</h1><span class="label tagline">${S.tagline}</span></div>${phone ? "" : `<span class="label span">${S.span}</span>`}</header>
    <ul class="tiles">${tiles}</ul>
  </main>`;
}
