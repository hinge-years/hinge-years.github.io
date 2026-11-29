// The run bar (prompt 16, section 1): at the top of every screen inside a setting, frames e-cover to e-rk, bars-e,
// bars-h and their phone frames. It replaces the wordmark button that stood alone on the cover.

import { esc } from "../format.js?v=ddff05e";
import { back, leave } from "../address.js?v=ddff05e";
import { language } from "../content.js?v=ddff05e";
import { NAMES, SHORT, DIALOG } from "../language.js?v=ddff05e";
import { S, T, fill } from "../strings.js?v=ddff05e";

const chevron = '<svg width="8" height="14" viewBox="0 0 8 14" aria-hidden="true"><path d="M7 1 1 7l6 6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';

// the name of the window in its three languages, each marked for a screen reader
export const dialogName = () => DIALOG.split(" · ").map((w, i) => `<span lang="${["en", "zh-Hant-HK", "zh-Hans"][i]}">${w}</span>`).join(" · ");

// the language control: a globe and the name of the current language (its short name on a phone). Its spoken name
// begins with the window's name, and holds the words it shows.
export function languageControl(cls, phone) {
  const l = language();
  return `<button type="button" class="${cls}" data-act="language" data-key="language" aria-haspopup="dialog"><i class="globe" aria-hidden="true"></i><span class="vh">${dialogName()} </span><span lang="${l}">${phone ? SHORT[l] : NAMES[l]}</span></button>`;
}

// the place and year beside the wordmark stand on a chapter and on Meanwhile alone (prompt 20); the cover, the stance
// screen and the ending page name the place themselves. After them, where the run stands: "Chapter 1 of 3" on a
// chapter, "After chapter 1" on Meanwhile (prompt 22, item 4.2)
export function runbar(ctx) {
  const { s, phone, view } = ctx, b = back(ctx), out = leave(ctx), where = !phone && (view === "chapter" || view === "meanwhile");
  const step = view === "chapter" ? fill(T.chapterOf, { n: ctx.ch + 1, m: s.chapters.length }) : view === "meanwhile" ? fill(T.afterChapter, { n: ctx.picks.length }) : "";
  return `<nav class="runbar" aria-label="${esc(S.whereYouAre)}">
    <a class="rb-back" href="${b.href}" data-key="back">${chevron}<span>${esc(S.barBack)}</span>${phone ? "" : `<span class="rb-to">${esc(b.to)}</span>`}</a>
    ${phone ? "" : '<span class="rb-rule" aria-hidden="true"></span>'}<a class="rb-home" href="#/">${esc(S.wordmark)}</a>${where ? `<span class="rb-where">${esc(fill(T.placeYear, { place: s.place, year: s.year }))}</span><span class="rb-step">${esc(step)}</span>` : ""}
    <span class="rb-gap"></span>${out ? `<a class="rb-leave" href="${out}">${esc(phone ? S.leaveShort : S.leaveRun)}</a>` : ""}${languageControl("rb-lang", phone)}
  </nav>`;
}
