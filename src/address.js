// Screen addresses. A run is its stance and its choices, so each screen can be reached, reloaded and left with Back.
//   #/                              atlas
//   #/paris1789                     cover
//   #/paris1789/stance/b            stance
//   #/paris1789/b/0/chapter         chapter 1, no choices yet
//   #/paris1789/b/a/meanwhile       after choice A
//   #/paris1789/b/aab/reckoning     the end
//   #/paris1789/b/0/chapter/b       chapter 1 reopened, with B marked as the earlier choice (prompt 16, section 2)
//   #/paris1789/b/a/chapter/c       chapter 2 reopened after A, then C
// Without a fifth part an address behaves as before prompt 16.

import { setting, stance } from "./content.js?v=02b6df1";
import { play } from "./engine.js?v=02b6df1";
import { BUILT } from "./looks.js?v=02b6df1";
import { S, T, fill } from "./strings.js?v=02b6df1";

const letters = (picks) => picks.map((i) => "abc"[i]).join("") || "0";

export function where(hash) {
  const [id, a, b, view, was] = hash.replace(/^#\/?/, "").split("/");
  const s = id && BUILT.includes(id) && setting(id);
  if (!s) return { view: "atlas" };
  if (!a) return { view: "cover", s };
  if (a === "stance") return { view: "stance", s, st: stance(s, b) || s.ids[0] };
  const st = stance(s, a);
  if (!st || !/^(0|[abc]{1,3})$/.test(b || "")) return { view: "cover", s };
  const picks = b === "0" ? [] : [...b].map((c) => "abc".indexOf(c));
  const run = play(s, st, picks);
  if (view === "chapter" && picks.length < s.chapters.length) return { view, s, st, picks, run, ch: picks.length, was: /^[abc]$/.test(was || "") ? "abc".indexOf(was) : null };
  if (view === "meanwhile" && picks.length) return { view, s, st, picks, run };
  if (view === "reckoning" && picks.length === s.chapters.length) return { view, s, st, picks, run };
  return { view: "cover", s };
}

// where Back in the run bar leads, and the words beside it (prompt 16, section 1). Back sets the address of the step
// before; it never asks the browser to go back, so a reader who arrives by a link can use it.
export function back(ctx) {
  const { view, s, st, picks } = ctx;
  if (view === "cover") return { href: "#/", to: S.toAllSettings };
  if (view === "stance") return { href: `#/${s.id}`, to: fill(T.placeYear, { place: s.place, year: s.year }) };
  if (view === "chapter" && !picks.length) return { href: `#/${s.id}/stance/${st.k}`, to: S.toStances };
  if (view === "meanwhile") return { href: `#/${s.id}/${st.k}/${letters(picks.slice(0, -1))}/chapter/${"abc"[picks[picks.length - 1]]}`, to: S.toReopen };
  if (view === "chapter" || view === "reckoning") return { href: `#/${s.id}/${st.k}/${letters(picks)}/meanwhile`, to: S.toMeanwhile };
  return null;
}

// Leave this run: the cover of the setting, from chapter, Meanwhile and reckoning
export const leave = (ctx) => (["chapter", "meanwhile", "reckoning"].includes(ctx.view) ? `#/${ctx.s.id}` : null);

// confirming a course: the run continues from this chapter, so later chapters start again from there
export const confirmed = (ctx, i) => `#/${ctx.s.id}/${ctx.st.k}/${letters([...ctx.picks, i])}/meanwhile`;
