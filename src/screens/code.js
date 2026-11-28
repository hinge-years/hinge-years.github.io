// 9 The Code (prompt 21): a sheet that covers the screen and explains the numbers of the game with the player's own
// figures, opened from a book beside each group of numbers (parts.js) at the part that explains them. The author's
// prototype, reference/prompt21/reference/code-prototype.js, is the reference for what it shows and how; every number
// here comes from the game's own rules (engine.js).
//
// "The position in hand" is the player's position in a run and the position in view on the stance screen; a cover has
// none. "Played" is the number of chapters already decided.

import { esc, inSentence, isChinese, runIn, times } from "../format.js?v=ca3e15e";
import { clamp, effects, grain, outcome } from "../engine.js?v=ca3e15e";
import { picture } from "../catalogue.js?v=ca3e15e";
import { mark } from "../forces.js?v=ca3e15e";
import { notes } from "./meanwhile.js?v=ca3e15e";
import { CODE_PARTS, codePart, diamonds } from "./parts.js?v=ca3e15e";
import { S, T, fill } from "../strings.js?v=ca3e15e";

const GRAIN = { f: 1.3, n: 1, v: 0.6 };
const grainWords = (g) => ({ f: S.codeWith, n: S.codeNeither, v: S.codeAgainst })[g];
// figures: a figure as written, "+4", "−4", "0"; a move as a triangle and its size, "▲2"; a share kept, "×0.46"
const sign = (x) => (x > 0 ? `+${x}` : x < 0 ? `−${-x}` : "0");
const tenth = (x) => Math.round(x * 10) / 10;
const tri = (x) => (x ? `${mark(x)}${Math.abs(x)}` : "0");
const share = (k) => `×${Math.round(k * 100) / 100}`;
const icon = (s, j) => `<span class="icon"><img src="${picture(s.id, `force-${j + 1}`)}" alt=""></span>`;

// where each gauge would stand had the events of the chapters played come as written, with every part in full and no
// course taken, kept within 0 and 100 after each chapter (reference/prompt21/record.json holds it for every setting)
export const record = (s, played) => {
  let r = s.start.slice();
  for (let i = 0; i < played; i++) r = r.map((x, j) => clamp(x + s.chapters[i].parts.reduce((t, p) => t + p.d[j], 0)));
  return r;
};

// an ending's conditions, read from the script: its test, "(a, b, c) => c >= 55 && a >= 35", and its path condition,
// "chapter 3 course is not A" (reference/prompt21/conditions.json holds them for all 25 endings)
export function conditions(o) {
  const src = String(o.t).split("=>")[1].trim();
  const test = src === "true" ? [] : src.split("&&").map((x) => {
    const m = /^([abc]) (>=|<=) (\d+)$/.exec(x.trim());
    if (!m) throw new Error(`a test the Code cannot read: ${src}`);
    return { gauge: "abc".indexOf(m[1]), op: m[2], n: +m[3] };
  });
  const path = o.path ? o.path.split(" or ").map((x) => {
    const m = /^chapter ([1-9]) course is (not )?([ABC])$/.exec(x);
    if (!m) throw new Error(`a path condition the Code cannot read: ${o.path}`);
    return { chapter: +m[1], course: m[3], not: Boolean(m[2]) };
  }) : [];
  return { test, path };
}
// the same in words: "Common ground at 55 or more, and Royal authority at 35 or more; and any course but A in chapter 3"
export function conditionWords(s, o) {
  if (o.hist) return S.codeNoCondition;
  const c = conditions(o);
  const test = c.test.map((x) => fill(x.op === ">=" ? T.codeAtLeast : T.codeAtMost, { gauge: s.meters[x.gauge].n, n: x.n })).join(S.codeAnd);
  const path = c.path.map((x) => fill(x.not ? T.codeCourseNot : T.codeCourseIn, { c: x.course, n: x.chapter })).join(S.codeOr);
  return path ? test + S.codeAndPath + path : test;
}

// 1 · Values: the gauges card of the setting, enlarged, on paper in the setting's own colours. With nothing played, each
// gauge at its start; after a chapter, that chapter's figures, the bar at Now with the start mark and the record's mark
function values(s, played, step) {
  const rec = record(s, played);
  const head = `<header><span class="label">${esc(S.forces)}${played ? ` · ${esc(fill(T.codeChapter, { n: played }))}` : ""}</span><span class="key"><span class="tickmark"></span>${esc(S.start)}${played ? `<span class="recmark"></span>${esc(S.codeRecordKey)}` : ""}</span></header>`;
  const cols = played ? `<th>${esc(S.codeBefore)}</th><th><span class="wide">${esc(S.yourDecision)}</span><span class="only-phone">${esc(S.codeYou)}</span></th><th>${esc(S.codeEvents)}</th><th>${esc(S.codeNow)}</th><th class="rec">${esc(S.codeRecord)}</th>` : "<th></th>";
  const rows = s.meters.map((m, j) => {
    const at = played ? step.after[j] : s.start[j];
    const bar = `<td class="barcol" aria-hidden="true"><span class="track"><span class="fill" style="width:${at}%"></span><span class="tick" style="left:${s.start[j]}%"></span>${played ? `<span class="recm" style="left:${rec[j]}%"></span>` : ""}</span></td>`;
    const figs = played ? `<td>${step.before[j]}</td><td>${tri(step.effect[j])}</td><td>${tri(step.drift[j])}</td><td class="res">${step.after[j]}</td><td class="rec">${rec[j]}</td>` : `<td class="res">${s.start[j]}</td>`;
    return `<tr><th scope="row"><span class="rowh">${icon(s, j)}<span><b>${esc(m.n)}</b><small>${esc(m.d)}</small></span></span></th>${bar}${figs}</tr>`;
  }).join("");
  return `<div class="code-board" data-setting="${s.id}">${head}<table class="code-values"><thead><tr><th></th><th class="barcol" aria-hidden="true"><span class="ends"><span>0</span><span>100</span></span></th>${cols}</tr></thead><tbody>${rows}</tbody></table></div><p>${esc(S.codeValuesLine)}</p>`;
}

// 2 · Leverage: the five positions, each with its bar out of ×1.3, a hairline at ×1; the position in hand marked
function leverage(s, st) {
  const one = `${100 / 1.3}%`;
  const rows = s.ids.map((x) => {
    const you = st && x.k === st.k;
    return `<tr${you ? ' class="you"' : ""}><th scope="row">${esc(x.n)}${you ? `<span class="tag">${esc(S.codeYou)}</span>` : ""}</th><td class="d">${diamonds(x)}</td><td class="barcol" aria-hidden="true"><span class="track"><span class="fill" style="width:${(x.w / 1.3) * 100}%"></span><span class="one" style="left:${one}"></span></span></td><td class="x">${times(x.w)}</td></tr>`;
  }).join("");
  return `<p>${esc(S.codeLeverageLine)}</p><table class="code-lev"><thead><tr><th></th><th></th><th class="barcol"><span class="scale"><span style="left:${one}">${times(1)} ${esc(S.codeAsWritten)}</span></span></th><th></th></tr></thead><tbody>${rows}</tbody></table>`
    + (st ? `<p class="why">${runIn(`${esc(st.n)} ${times(st.w)}`, esc(st.pos))}</p>` : "");
}

// 3 · Course: on a chapter not yet decided its three courses for the position in hand; after a decision the course taken
// in the last chapter played, as a sum; on a cover or the stance screen neither. Then the three grains, always
function course(s, st, played, step, deciding) {
  const grains = (g) => `<ul class="code-grains">${["f", "n", "v"].map((x) => `<li${x === g ? ' class="on"' : ""}><b>${times(GRAIN[x])}</b><span>${x === "n" ? esc(S.neitherNote) : runIn(esc(x === "f" ? S.withGrain : S.againstGrain), esc(x === "f" ? S.withNote : S.againstNote))}</span></li>`).join("")}</ul>`;
  const named = `<th></th>${s.meters.map((m, j) => `<th>${icon(s, j)}<span class="nm">${esc(m.n)}</span></th>`).join("")}`;
  let fig = "", g = "";
  if (deciding) {
    const rows = s.chapters[played].opts.map((o, i) => {
      const x = grain(st, o), e = effects(st, o);
      return `<tr><th scope="row"><span class="rowh"><span class="code-letter" aria-hidden="true">${"ABC"[i]}</span><span>${esc(o.t)}</span></span></th><td class="g">${esc(grainWords(x))} ${times(GRAIN[x])}</td>${o.e.map((w, j) => `<td><span class="w">${sign(w)}</span><b>${tri(e[j])}</b></td>`).join("")}</tr>`;
    }).join("");
    fig = `<div class="code-fig"><div class="cap">${esc(fill(T.codeChapter, { n: played + 1 }))} · ${esc(S.codeYourLeverage)} ${times(st.w)}</div>
      <table class="code-three"><thead><tr><th></th>${named}</tr></thead><tbody>${rows}</tbody></table>
      <div class="cap keyline"><span class="w">+4</span> ${esc(S.codeWritten)} <b>${mark(1)}2</b> ${esc(S.codeMoves)}</div></div>`;
  } else if (played) {
    const o = s.chapters[played - 1].opts[step.option], e = effects(st, o);
    g = grain(st, o);
    const by = `${esc(grainWords(g))} ${times(GRAIN[g])}`, lev = `${esc(S.codeYourLeverage)} ${times(st.w)}`;
    const rows = s.meters.map((m, j) => `<tr><th scope="row"><span class="rowh">${icon(s, j)}${esc(m.n)}</span></th><td>${sign(o.e[j])}</td><td>${sign(tenth(o.e[j] * st.w))}</td><td>${sign(tenth(o.e[j] * st.w * GRAIN[g]))}</td><td class="res">${tri(e[j])}</td></tr>`).join("");
    fig = `<div class="code-fig"><div class="cap">${esc(fill(T.codeChapter, { n: played }))} · ${"ABC"[step.option]} · ${esc(o.t)}</div><div class="cap only-phone">${lev} · ${by}</div>
      <table class="code-sum"><thead><tr><th></th><th>${esc(S.codeWritten)}</th><th>${lev}</th><th>${by}</th><th>${esc(S.codeMoves)}</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  return `<p>${esc(S.codeCourseLine)}</p>${fig}${grains(g)}`;
}

// 4 · Events: the events of the last chapter played, as written and as they arrived; nothing of a chapter still ahead
function events(s, played, step) {
  if (!played) return `<p>${esc(S.codeEventsLine)}</p>`;
  const c = s.chapters[played - 1];
  const rows = step.parts.map((pt, i) => {
    const weak = pt.why.length > 0, said = notes(s, pt).join(isChinese(S.codeEventsLine) ? "" : " ");
    const figs = c.parts[i].d.map((x, j) => `<td>${!x ? "" : weak ? `<s>${sign(x)}</s> ${sign(tenth(pt.d[j]))}` : sign(x)}</td>`).join("");
    return `<tr${weak ? ' class="weak"' : ""}><th scope="row">${esc(pt.name)}${weak ? `<span class="note">${esc(said)} ${share(pt.keep)}</span>` : ""}</th>${figs}</tr>`;
  }).join("");
  const total = `<tr class="total"><th scope="row">${esc(S.codeEvents)}</th>${step.events.map((x) => `<td>${tri(x)}</td>`).join("")}</tr>`;
  return `<p>${esc(S.codeEventsLine)}</p><div class="code-fig"><table class="code-parts"><thead><tr><th>${esc(fill(T.codeChapter, { n: played }))}</th>${s.meters.map((m, j) => `<th>${icon(s, j)}<span class="nm">${esc(m.n)}</span></th>`).join("")}</tr></thead><tbody>${rows}${total}</tbody></table></div>`;
}

// 5 · Ending: the endings in the order the game tests them; their conditions once the run in hand is finished or a run of
// this setting has been finished in this browser before, their titles alone until then; the ending reached marked
function ending(s, done, reached) {
  const list = s.outcomes.map((o) => `<li${o === reached ? ' class="on"' : ""}><strong>${esc(o.title)}</strong>${done ? `<span class="cond">${esc(conditionWords(s, o))}</span>` : ""}</li>`).join("");
  return `<p>${esc(S.codeEndingLine)}</p><ol class="code-ends">${list}</ol>${done ? "" : `<p class="small">${esc(S.codeLater)}</p>`}`;
}

// 6 · Positions
const positions = () => `<p>${esc(S.codePositionsLine)}</p><ul class="code-list">${[S.codePosition1, S.codePosition2, S.codePosition3].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;

// the drawing at the head, reference/prompt21/reference/book-emblem.svg
const EMBLEM = '<svg class="emblem" width="96" height="70" viewBox="0 0 96 70" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g stroke-width="1.6"><path d="M48 13C40 6.500 22 5 9 10V48C22 43.500 40 45 48 52 56 45 74 43.500 87 48V10C74 5 56 6.500 48 13Z"/><path d="M48 13V52"/><path d="M9 48 6.500 52.500C21 48.500 39 50 48 57 57 50 75 48.500 89.500 52.500L87 48"/><path d="M6.500 52.500 5 56C20 52.500 39 54 48 60.500 57 54 76 52.500 91 56L89.500 52.500"/><path d="M4 14V57.500M92 14V57.500M4 14 9 11M92 14 87 11"/><path d="M5 56 4 57.500M91 56 92 57.500"/></g><g stroke-width="0.9"><path d="M14 15.500C22 13.300 34 13.800 43 18M14 20C22 17.800 34 18.300 43 22.500M14 24.500C22 22.300 30 22.500 37 25M14 29C22 26.800 34 27.300 43 31.500M14 33.500C22 31.300 34 31.800 43 36M14 38C22 35.800 31 36 39 39M14 42.500C22 40.300 34 40.800 43 45"/><path d="M53 18C62 13.800 74 13.300 82 15.500M53 22.500C62 18.300 74 17.800 82 20M59 25C66 22.500 74 22.300 82 24.500M53 31.500C62 27.300 74 26.800 82 29M53 36C62 31.800 74 31.300 82 33.500M53 40.500C60 37 70 36 82 38M53 45C62 40.800 74 40.300 82 42.500"/></g><g stroke-width="1.5"><path d="M46.500 59.500V67.500L44 65M50 60.500V66"/><path d="M33 54.500C32.500 58 33 62 31 65.500L28.500 63.500C30 60.500 29.800 57.500 30 54"/></g></svg>';

// The sheet. finished: a run of this setting has been finished in this browser before (main.js keeps the list).
// It carries the homepage's palette (the atlas block of settings.css); the board inside carries its setting's.
export function codeSheet(ctx, { finished = false } = {}) {
  const { view, s } = ctx, st = view === "cover" ? null : ctx.st, inRun = ["chapter", "meanwhile", "reckoning"].includes(view);
  const played = inRun ? ctx.picks.length : 0, step = played ? ctx.run.log[played - 1] : null;
  const done = view === "reckoning" || finished;
  const reached = view === "reckoning" ? outcome(s, ctx.run.values, ctx.run.picks) : null;
  const label = inRun ? fill(T.asWho, { place: s.place, year: s.year, stance: inSentence(st.n) }) : fill(T.placeYear, { place: s.place, year: s.year });
  const bodies = [values(s, played, step), leverage(s, st), course(s, st, played, step, view === "chapter"), events(s, played, step), ending(s, done, reached), positions()];
  const sections = CODE_PARTS.map((part, i) => `<section id="code-${i + 1}" aria-labelledby="code-h${i + 1}"><h2 id="code-h${i + 1}"><span class="no">${i + 1}</span>${esc(codePart(part))}</h2>${bodies[i]}</section>`).join("");
  return `<div class="code-veil" id="code">
  <div class="code" data-setting="atlas" role="dialog" aria-modal="true" aria-labelledby="code-title">
    <button type="button" class="code-close button plain" data-act="code-close">${esc(S.back)}</button>
    <div class="code-page">
      <header class="code-head"><div class="head">${EMBLEM}<h1 id="code-title" tabindex="-1">${esc(S.code)}</h1><span class="label">${esc(label)}</span></div></header>
      <nav class="code-nav" aria-label="${esc(S.code)}">${CODE_PARTS.map((part, i) => `<button type="button" data-act="code-to" data-at="${i + 1}"><span class="no">${i + 1}</span>${esc(codePart(part))}</button>`).join("")}</nav>
      <div class="code-main">${sections}</div>
    </div>
  </div></div>`;
}
