// Start, screen addresses, and everything a player can press.

import { useContent, setting, stance } from "./content.js?v=e2c7e49";
import { useCatalogue, useHands, openSetting } from "./catalogue.js?v=e2c7e49";
import { play } from "./engine.js?v=e2c7e49";
import { parallax, weather } from "./scene.js?v=e2c7e49";
import { atlas } from "./screens/atlas.js?v=e2c7e49";
import { cover } from "./screens/cover.js?v=e2c7e49";
import { stanceScreen } from "./screens/stance.js?v=e2c7e49";
import { chapter } from "./screens/chapter.js?v=e2c7e49";
import { meanwhile } from "./screens/meanwhile.js?v=e2c7e49";
import { reckoning } from "./screens/reckoning.js?v=e2c7e49";
import { decision, settingEntry, stanceEntry } from "./screens/codex.js?v=e2c7e49";
import { T, S, fill } from "./strings.js?v=e2c7e49";
import { BUILT } from "./looks.js?v=e2c7e49";
import { at } from "./release.js?v=e2c7e49";

const app = document.getElementById("app");
const narrow = matchMedia("(max-width: 700px)");
let ctx = { view: "atlas" };
let codexFrom = null;            // data-key of the control that opened the codex

/* Addresses. A run is its stance and its choices, so each screen can be reached, reloaded and left with Back.
   #/                              atlas
   #/paris1789                     cover
   #/paris1789/stance/b            stance
   #/paris1789/b/0/chapter         chapter 1, no choices yet
   #/paris1789/b/a/meanwhile       after choice A
   #/paris1789/b/aab/reckoning     the end */
function read(hash) {
  const [id, a, b, view] = hash.replace(/^#\/?/, "").split("/");
  const s = id && BUILT.includes(id) && setting(id);
  if (!s) return { view: "atlas" };
  if (!a) return { view: "cover", s };
  if (a === "stance") return { view: "stance", s, st: stance(s, b) || s.ids[0] };
  const st = stance(s, a);
  if (!st || !/^(0|[abc]{1,3})$/.test(b || "")) return { view: "cover", s };
  const picks = b === "0" ? [] : [...b].map((c) => "abc".indexOf(c));
  const run = play(s, st, picks);
  if (view === "chapter" && picks.length < s.chapters.length) return { view, s, st, picks, run, ch: picks.length };
  if (view === "meanwhile" && picks.length) return { view, s, st, picks, run };
  if (view === "reckoning" && picks.length === s.chapters.length) return { view, s, st, picks, run };
  return { view: "cover", s };
}
const SCREENS = { atlas, cover, stance: stanceScreen, chapter, meanwhile, reckoning };

async function loadSetting(id) {
  openSetting(id);
  const res = await fetch(at(`assets/${id}/hands.json`));
  useHands(id, await res.json());
}
const loaded = new Map();
const ready = (id) => { if (!loaded.has(id)) loaded.set(id, loadSetting(id)); return loaded.get(id); };

async function show({ keep = false } = {}) {
  ctx = read(location.hash);
  if (ctx.s) await ready(ctx.s.id);
  ctx.phone = narrow.matches;
  codexFrom = null;
  const key = keep ? document.activeElement?.dataset?.key : null;
  document.documentElement.dataset.setting = ctx.s ? ctx.s.id : "atlas";
  document.documentElement.dataset.view = ctx.view;
  document.title = ctx.s ? `${ctx.s.place}, ${ctx.s.year} · ${S.wordmark}` : S.wordmark;
  app.classList.toggle("settled", keep);
  app.classList.remove("codex-open");
  app.innerHTML = SCREENS[ctx.view](ctx);
  if (key) app.querySelector(`[data-key="${key}"]`)?.focus();
  else if (!keep) { scrollTo(0, 0); app.querySelector("h1")?.focus({ preventScroll: true }); }
  for (const el of app.querySelectorAll(".intro")) if (el.scrollHeight > el.clientHeight + 1) el.tabIndex = 0;   // a scrolling text can be reached by keyboard
  if (ctx.s) weather(ctx.s.id, app);
}

/* ── codex ── */
function openCodex(html, from) {
  codexFrom = from;
  app.insertAdjacentHTML("beforeend", html);
  app.querySelector("main").inert = true;
  app.classList.add("codex-open");
  const scroll = app.querySelector(".codex .scroll");
  if (scroll.scrollHeight > scroll.clientHeight + 1) scroll.tabIndex = 0;      // a long entry can be scrolled by keyboard
  document.getElementById("codex-title").focus({ preventScroll: true });
}
function closeCodex() {
  app.querySelector(".veil")?.remove();
  app.querySelector("main").inert = false;
  app.classList.remove("codex-open");
  codexFrom?.focus({ preventScroll: true });
  codexFrom = null;
}
const isOpen = () => app.classList.contains("codex-open");

const ACTS = {
  "codex-setting": (el) => openCodex(settingEntry(ctx), el),
  "codex-stance": (el) => openCodex(stanceEntry(ctx, el.dataset.k), el),
  "codex-choice": (el) => openCodex(decision(ctx, +el.dataset.i), el),
  close: closeCodex,
  "close-veil": (el, ev) => { if (ev.target === el) closeCodex(); },
  confirm: (el) => {
    const picks = [...ctx.picks, +el.dataset.i].map((i) => "abc"[i]).join("");
    location.hash = `#/${ctx.s.id}/${ctx.st.k}/${picks}/meanwhile`;
  },
  stance: (el) => { history.replaceState(null, "", `#/${ctx.s.id}/stance/${el.dataset.k}`); show({ keep: true }); },
  page: (el) => {
    const pages = [...el.querySelectorAll(".page")], at = (+el.dataset.at + 1) % pages.length;
    el.dataset.at = at;
    pages.forEach((x, i) => { x.hidden = i !== at; });
    el.querySelectorAll(".dots i").forEach((x, i) => x.classList.toggle("on", i === at));
    el.querySelector(".count").textContent = fill(at === pages.length - 1 ? T.of : T.pager, { i: at + 1, n: pages.length });
  },
};

app.addEventListener("click", (ev) => {
  const el = ev.target.closest("[data-act]");
  if (el) ACTS[el.dataset.act](el, ev);
});
document.addEventListener("keydown", (ev) => {
  if (!isOpen()) return;
  if (ev.key === "Escape") { ev.preventDefault(); closeCodex(); return; }
  if (ev.key !== "Tab") return;
  const f = [...app.querySelectorAll(".codex .scroll[tabindex], .codex a[href], .codex button")], first = f[0], last = f[f.length - 1];
  const inside = app.querySelector(".codex").contains(document.activeElement) && f.includes(document.activeElement);
  if (ev.shiftKey && (document.activeElement === first || !inside)) { ev.preventDefault(); last.focus(); }
  else if (!ev.shiftKey && (document.activeElement === last || (!inside && document.activeElement.id !== "codex-title"))) { ev.preventDefault(); first.focus(); }
});
addEventListener("hashchange", () => show());
narrow.addEventListener("change", () => show({ keep: true }));

const [lines, index, events] = await Promise.all(["script/npc-lines.json", "assets/index.json", "script/events.json"].map((u) => fetch(at(u)).then((r) => r.json())));
/* global SCENARIOS */
useContent(SCENARIOS, lines, events);
useCatalogue(index);
parallax(document.documentElement);
show();
