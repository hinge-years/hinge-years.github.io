// 5 Codex: b-Codex, b-Phone-Codex. Three kinds: a decision, a setting, a stance. Readers see it as the dossier (prompt 15).

import { esc, inSentence, speakerName, runIn } from "../format.js?v=ddff05e";
import { grain, preview } from "../engine.js?v=ddff05e";
import { speakerFor, chinesePage } from "../content.js?v=ddff05e";
import { picture } from "../catalogue.js?v=ddff05e";
import { previewBars } from "../forces.js?v=ddff05e";
import { line, isPicture } from "../speech.js?v=ddff05e";
import { leverageLine, letter, p, book, afterWords } from "./parts.js?v=ddff05e";
import { S, T, fill } from "../strings.js?v=ddff05e";
import { LOOKS } from "../looks.js?v=ddff05e";

// a part of an entry; code, the part of the Code whose book stands at the end of its heading (prompt 21)
const part = (h, body, code = null) => `<section><h2 class="label">${code ? afterWords(h, code, "dossier") : esc(h)}</h2>${body}</section>`;
const frame = (kind, body, go, big = "") => `<div class="veil" data-act="close-veil">${big}
  <div class="codex" role="dialog" aria-modal="true" aria-labelledby="codex-title">
    <div class="spine"></div>
    <div class="sheet">
      <div class="band label"><span>${S.codex}</span><span>${kind}</span></div>
      <div class="scroll">${body}</div>
      <div class="buttons">${go}<button type="button" class="button plain" data-act="close">${S.back}</button></div>
    </div>
  </div></div>`;

export function decision({ s, st, run, ch, phone }, i) {
  const o = s.chapters[ch].opts[i], who = speakerFor(s.id, ch, i), g = grain(st, o);
  const bust = (pos) => `<img src="${picture(s.id, `npc-${who.n}-urging`)}" alt="" style="object-position:${pos}">`;
  const title = `<h1 id="codex-title" tabindex="-1">${esc(o.t)}</h1>`;
  const head = phone
    ? `<div class="head"><span class="bust">${bust(LOOKS[s.id].busts[who.n - 1])}${letter(i)}</span>${title}</div>`
    : `<div class="head">${letter(i)}${title}</div>
       <div class="said">${bust("50% 4%")}<div><span class="label name">${speakerName(who.speaker.name, chinesePage())}</span>${isPicture(s.id, who) ? `<span class="pictured">${line(s.id, who, "codex")}</span>` : line(s.id, who, "codex")}</div><img class="vignette" src="${picture(s.id, `choice-${ch + 1}${"abc"[i]}`)}" alt=""></div>`;
  const note = g === "n" ? p(S.neitherNote) : `<p>${runIn(g === "f" ? S.withGrain : S.againstGrain, g === "f" ? S.withNote : S.againstNote)}</p>`;
  const body = head + part(S.background, p(o.bg)) + part(S.choiceMatters, p(o.m))
    + part(fill(T.forYou, { stance: inSentence(st.n) }), note + previewBars(s, run.values, preview(run.values, st, o)), "course");
  return frame(S.decision, body, `<button type="button" class="button" data-act="confirm" data-i="${i}">${S.choose}</button>`,
    phone ? "" : `<img class="big" src="${picture(s.id, `npc-${who.n}-urging`)}" alt="">`);
}

export function settingEntry({ s }) {
  const body = `<div class="head"><h1 id="codex-title" tabindex="-1">${esc(fill(T.placeYear, { place: s.place, year: s.year }))}</h1></div>`
    + part(S.background, p(s.intro)) + part(S.whyMatters, p(s.why))
    + part(S.watch, `<ul class="watch">${s.meters.map((m, j) => `<li><span class="icon"><img src="${picture(s.id, `force-${j + 1}`)}" alt=""></span><span>${runIn(esc(m.n), esc(m.d))}</span></li>`).join("")}</ul>`);
  return frame(S.setting, body, `<a class="button" href="#/${s.id}/stance">${esc(T.enter)}</a>`);
}

// on phones the stance screen hides its introduction, so the sentence that a stance is a shared position opens
// "Who you are" here instead, as a paragraph like the leverage note (prompt 15); wide screens show it on the stance screen
export function stanceEntry({ s, phone }, k) {
  const st = s.ids.find((x) => x.k === k);
  const body = `<div class="head"><h1 id="codex-title" tabindex="-1">${esc(st.n)}</h1></div>`
    + part(S.whoYouAre, (phone ? p(S.stanceIsAPosition) : "") + p(st.d)) + part(S.positionMatters, p(st.pos))
    + `<section><h2 class="label">${leverageLine(st)}${book("leverage", "dossier")}</h2>${p(S.leverageText)}</section>`
    + part(S.became, p(st.fate));
  return frame(S.stance, body, `<a class="button" href="#/${s.id}/${st.k}/0/chapter">${S.takeStance}</a>`,
    `<img class="big" src="${picture(s.id, `stance-${k}`)}" alt="">`);
}
