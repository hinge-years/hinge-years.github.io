// 4 Chapter: b-Main with the narration in a row as on b-Wuchang-Chapter, b-Phone-Chapter

import { esc, cards, inSentence, speakerName } from "../format.js?v=d36d576";
import { speakerFor, chinesePage } from "../content.js?v=d36d576";
import { picture, pictureAlt } from "../catalogue.js?v=d36d576";
import { stage } from "../scene.js?v=d36d576";
import { panel } from "../forces.js?v=d36d576";
import { line, isPicture } from "../speech.js?v=d36d576";
import { letter } from "./parts.js?v=d36d576";
import { S, T, fill } from "../strings.js?v=d36d576";
import { LOOKS } from "../looks.js?v=d36d576";

// was: on a chapter reopened from its Meanwhile, the course confirmed before (prompt 16, section 2)
export function chapter({ s, st, run, ch, phone, was = null }) {
  const c = s.chapters[ch];
  const text = cards(c.txt);
  const ask = fill(T.what, { stance: inSentence(st.n) });
  const title = `<section class="card chapter-title"><div class="label">${esc(c.date)}</div><h1 tabindex="-1">${esc(c.h)}</h1>${phone ? "" : `<div class="ask">${esc(ask)}</div>`}</section>`;
  const choices = c.opts.map((o, i) => {
    const who = speakerFor(s.id, ch, i);
    const vignette = `<img class="vignette" src="${picture(s.id, `choice-${ch + 1}${"abc"[i]}`)}" alt="">`;
    const pic = isPicture(s.id, who) ? " pictured" : "";
    const words = `<span class="option">${esc(o.t)}</span><span class="label speaker">${speakerName(who.speaker.name, chinesePage())}</span>`;
    const id = `data-act="codex-choice" data-i="${i}" data-key="choice-${i}"`;
    const had = was === i ? " had" : "", band = was === i ? `<span class="was">${esc(S.earlierChoice)}</span>` : "";
    if (phone) return `<li><button type="button" class="card choice${had}" ${id}>${band}
        <span class="bust"><img src="${picture(s.id, `npc-${who.n}-urging`)}" alt="" style="object-position:${LOOKS[s.id].busts[who.n - 1]}">${letter(i)}</span>
        <span class="words">${words}<span class="line${pic}">${line(s.id, who, "phone")}</span></span>
        ${vignette}</button></li>`;
    return `<li class="speaker-place" style="--turn:${i}">
        <span class="npc"><img class="neutral" src="${picture(s.id, `npc-${who.n}`)}" alt=""><img class="urging" src="${picture(s.id, `npc-${who.n}-urging`)}" alt="${esc(pictureAlt(s.id, `npc-${who.n}-urging`))}"></span>
        <button type="button" class="card choice${had}" ${id}>${band}
          <span class="top">${letter(i)}${vignette}</span>${words}<span class="line${pic}">${line(s.id, who, "card")}</span>
        </button></li>`;
  }).join("");
  if (phone) return `<main class="screen chapter">${stage(s.id, `scene-${ch + 1}`)}<div class="ui">
      ${title}
      ${panel(s, run.values, "chapter")}
      <button type="button" class="card pager" data-act="page" data-key="pager" data-at="0">
        ${text.map((t, i) => `<span class="page"${i ? " hidden" : ""}>${esc(t)}</span>`).join("")}
        <span class="turn"><span class="dots" aria-hidden="true">${text.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</span><span class="count">${fill(T.pager, { i: 1, n: text.length })}</span></span>
      </button>
      <div class="card ask">${esc(ask)}</div>
      <ul class="choices">${choices}</ul>
    </div></main>`;
  // the note at the foot stands in the first chapter of a run alone (prompt 20); later chapters keep its room empty
  return `<main class="screen chapter">${stage(s.id, `scene-${ch + 1}`)}<div class="ui${ch ? " footless" : ""}">
      <div class="top"><div class="captions">${title}${text.map((t, i) => `<p class="card caption" style="--turn:${i}">${esc(t)}</p>`).join("")}</div>${panel(s, run.values, "chapter")}</div>
      <ul class="choices">${choices}</ul>
      ${ch ? "" : `<p class="foot">${S.footNote}</p>`}
    </div></main>`;
}
