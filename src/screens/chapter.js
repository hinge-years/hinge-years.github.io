// 4 Chapter: b-Main with the narration in a row as on b-Wuchang-Chapter, b-Phone-Chapter

import { esc, cards, inSentence, speakerName } from "../format.js?v=ddff05e";
import { speakerFor, chinesePage } from "../content.js?v=ddff05e";
import { picture, pictureAlt } from "../catalogue.js?v=ddff05e";
import { stage } from "../scene.js?v=ddff05e";
import { panel } from "../forces.js?v=ddff05e";
import { line, isPicture } from "../speech.js?v=ddff05e";
import { letter } from "./parts.js?v=ddff05e";
import { S, T, fill } from "../strings.js?v=ddff05e";
import { grain } from "../engine.js?v=ddff05e";
import { LOOKS } from "../looks.js?v=ddff05e";

// the grain of a course for the position in hand, in words, on its card (prompt 22, item 4.1 as the notes change it:
// words only, since the gauges move by leverage times grain and the bare factor is not the one at work); a course
// neither with nor against the grain shows nothing
const grainWords = (st, o) => ({ f: S.withGrain, v: S.againstGrain })[grain(st, o)];

// was: on a chapter reopened from its Meanwhile, the course confirmed before (prompt 16, section 2)
export function chapter({ s, st, run, ch, phone, was = null }) {
  const c = s.chapters[ch];
  const text = cards(c.txt);
  const ask = fill(T.what, { stance: inSentence(st.n) });
  // where the run stands, "Chapter 1 of 3" (prompt 22, item 4.2): under the title, in the date line's style, where the run
  // bar does not show it (a phone, and any window up to 1080 px; screens.css)
  const step = `<div class="label run-at">${esc(fill(T.chapterOf, { n: ch + 1, m: s.chapters.length }))}</div>`;
  const title = `<section class="card chapter-title"><div class="label">${esc(c.date)}</div><h1 tabindex="-1">${esc(c.h)}</h1>${step}${phone ? "" : `<div class="ask">${esc(ask)}</div>`}</section>`;
  const choices = c.opts.map((o, i) => {
    const who = speakerFor(s.id, ch, i);
    const vignette = `<img class="vignette" src="${picture(s.id, `choice-${ch + 1}${"abc"[i]}`)}" alt="">`;
    const pic = isPicture(s.id, who) ? " pictured" : "";
    const g = grainWords(st, o);
    const words = `<span class="option">${esc(o.t)}</span><span class="label speaker">${speakerName(who.speaker.name, chinesePage())}</span>${g ? `<span class="label grain">${esc(g)}</span>` : ""}`;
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
      ${panel(s, run.values, "chapter", null, true)}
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
