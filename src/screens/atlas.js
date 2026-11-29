// 1 Atlas: b-Atlas, b-Phone-Atlas; the language control at the top right of the header (prompt 16, frames e-atlas, h-atlas)

import { esc, nativeName } from "../format.js?v=ddff05e";
import { settings } from "../content.js?v=ddff05e";
import { scene } from "../catalogue.js?v=ddff05e";
import { S, T, fill } from "../strings.js?v=ddff05e";
import { BUILT } from "../looks.js?v=ddff05e";
import { languageControl } from "./runbar.js?v=ddff05e";

// found: the endings reached in this browser, { settingId: [ending keys] } (main.js keeps them). Under a setting with one or
// more, "Finished · 2 of 3 endings found" (prompt 22, item 4.5)
export function atlas({ phone, found = {} }) {
  const tiles = settings().map((s) => {
    const open = BUILT.includes(s.id);
    const art = scene(s.id, "cover");
    const n = s.outcomes.filter((o) => (found[s.id] || []).includes(o.k)).length;
    const done = n ? `<span class="found">${esc(fill(T.found, { n, m: s.outcomes.length }))}</span>` : "";
    return `<li><a class="tile"${open ? ` href="#/${s.id}"` : ' aria-disabled="true"'} data-tile="${s.id}">
      <span class="frame">${art.files.map((f) => `<img src="${f}" alt="">`).join("")}</span>
      <span class="when"><span class="year">${s.year}</span><span class="place">${esc(s.place)}</span></span>
      ${phone ? "" : `<span class="event">${s.native ? `${nativeName(s.native, s.id)} · ` : ""}${esc(s.event)}</span>`}${done}
    </a></li>`;
  }).join("");
  return `<main class="atlas">
    <header><div class="head"><h1 tabindex="-1">${S.wordmark}</h1><span class="label tagline">${S.tagline}</span></div>${phone ? languageControl("lang-open", true) : `<div class="side">${languageControl("lang-open", false)}</div>`}</header>
    <ul class="tiles">${tiles}</ul>
  </main>`;
}
