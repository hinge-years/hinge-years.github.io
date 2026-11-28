// Start, screen addresses, and everything a player can press.

import { useContent } from "./content.js?v=02b6df1";
import { useCatalogue, useHands, openSetting } from "./catalogue.js?v=02b6df1";
import { where, confirmed } from "./address.js?v=02b6df1";
import { parallax, weather } from "./scene.js?v=02b6df1";
import { atlas } from "./screens/atlas.js?v=02b6df1";
import { cover } from "./screens/cover.js?v=02b6df1";
import { stanceScreen } from "./screens/stance.js?v=02b6df1";
import { chapter } from "./screens/chapter.js?v=02b6df1";
import { meanwhile } from "./screens/meanwhile.js?v=02b6df1";
import { reckoning } from "./screens/reckoning.js?v=02b6df1";
import { runbar } from "./screens/runbar.js?v=02b6df1";
import { languageWindow } from "./screens/window.js?v=02b6df1";
import { decision, settingEntry, stanceEntry } from "./screens/codex.js?v=02b6df1";
import { T, S, fill, useStrings, english } from "./strings.js?v=02b6df1";
import { LANGS, fromBrowser, fromLink, kept, keep, translate } from "./language.js?v=02b6df1";
import { at, RELEASE } from "./release.js?v=02b6df1";

const app = document.getElementById("app");
const root = document.documentElement;
const narrow = matchMedia("(max-width: 700px)");
let ctx = { view: "atlas" };
let codexFrom = null;            // data-key of the control that opened the codex
let sources = null;              // the game's own texts, in English, as loaded
let current = "en";

const SCREENS = { atlas, cover, stance: stanceScreen, chapter, meanwhile, reckoning };

async function loadSetting(id) {
  openSetting(id);
  const res = await fetch(at(`assets/${id}/hands.json`));
  useHands(id, await res.json());
}
const loaded = new Map();
const ready = (id) => { if (!loaded.has(id)) loaded.set(id, loadSetting(id)); return loaded.get(id); };

/* ── languages (prompt 16) ── */
const files = new Map();
const file = (lang) => { if (!files.has(lang)) files.set(lang, fetch(at(`i18n/${lang}.json`)).then((r) => r.json())); return files.get(lang); };
// English is the game's own text, so it loads no file
const dictionary = (lang) => (lang === "en" ? null : file(lang));
function useLanguage(lang, dict) {
  const t = translate(sources, dict);
  useContent(t.data, t.lines, t.events, lang);
  useCatalogue(t.index);
  useStrings(dict || {});
  root.lang = lang;
  current = lang;
}
// the line under the title in each language, for the window: the build gathers them in i18n/window.json; run from
// source, they are read from the two Chinese files
let lines3 = null;
const taglines = () => (lines3 ||= RELEASE ? fetch(at("i18n/window.json")).then((r) => r.json())
  : Promise.all(["zh-Hant-HK", "zh-Hans"].map(file)).then(([h, s]) => ({ en: english("S", "tagline"), "zh-Hant-HK": h["ui.S.tagline"], "zh-Hans": s["ui.S.tagline"] })));

async function show({ keep: settled = false, focus = null } = {}) {
  ctx = where(location.hash);
  if (ctx.s) await ready(ctx.s.id);
  ctx.phone = narrow.matches;
  codexFrom = null;
  const key = focus || (settled ? document.activeElement?.dataset?.key : null);
  root.dataset.setting = ctx.s ? ctx.s.id : "atlas";
  root.dataset.view = ctx.view;
  document.title = ctx.s ? `${fill(T.placeYear, { place: ctx.s.place, year: ctx.s.year })} · ${S.wordmark}` : S.wordmark;
  app.classList.toggle("settled", settled);
  app.classList.remove("codex-open");
  app.innerHTML = (ctx.s ? runbar(ctx) : "") + SCREENS[ctx.view](ctx);
  if (key) app.querySelector(`[data-key="${key}"]`)?.focus();
  else if (!settled) { scrollTo(0, 0); app.querySelector("h1")?.focus({ preventScroll: true }); }
  bar();
  for (const el of app.querySelectorAll(".intro")) if (el.scrollHeight > el.clientHeight + 1) el.tabIndex = 0;   // a scrolling text can be reached by keyboard
  if (ctx.s) weather(ctx.s.id, app);
}

// the bar scrolls away with the page; the scene, fixed behind, follows its lower edge until it is gone
const bar = () => root.style.setProperty("--bar", `${Math.max(0, 44 - scrollY)}px`);
addEventListener("scroll", bar, { passive: true });

/* ── codex ── */
const behind = () => [app.querySelector("main"), app.querySelector(".runbar")].filter(Boolean);
function openCodex(html, from) {
  codexFrom = from;
  app.insertAdjacentHTML("beforeend", html);
  for (const el of behind()) el.inert = true;          // the bar is inert with the rest of the screen
  app.classList.add("codex-open");
  const scroll = app.querySelector(".codex .scroll");
  if (scroll.scrollHeight > scroll.clientHeight + 1) scroll.tabIndex = 0;      // a long entry can be scrolled by keyboard
  document.getElementById("codex-title").focus({ preventScroll: true });
}
function closeCodex() {
  app.querySelector(".veil")?.remove();
  for (const el of behind()) el.inert = false;
  app.classList.remove("codex-open");
  codexFrom?.focus({ preventScroll: true });
  codexFrom = null;
}
const isOpen = () => app.classList.contains("codex-open");

/* ── the language window ── */
let windowOpen = null;           // { first }: on a first visit it stays until a language is chosen
async function openWindow({ first = false } = {}) {
  if (windowOpen) return;
  windowOpen = { first };
  const lines = await taglines();
  document.body.insertAdjacentHTML("beforeend", languageWindow({ marked: current, taglines: lines }));
  app.inert = true;
  document.querySelector(".langcard button.on").focus();
}
function closeWindow() {
  document.querySelector(".langveil")?.remove();
  app.inert = false;
  windowOpen = null;
}
async function choose(lang) {
  if (windowOpen.choosing) return;
  windowOpen.choosing = true;
  const { first } = windowOpen;
  keep(lang);
  // a link's ?lang= wins over what is kept, so it follows the choice; the rest of the address stays
  if (fromLink(location.search)) { const u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(history.state, "", u); }
  // the new language is loaded before the window closes, so the page never shows the old one in between
  const dict = lang === current ? null : await dictionary(lang);
  closeWindow();
  if (lang !== current) { useLanguage(lang, dict); await show({ keep: true, focus: first ? null : "language" }); }
  else if (!first) app.querySelector('[data-key="language"]')?.focus();
  if (first) app.querySelector("h1")?.focus({ preventScroll: true });
}
document.addEventListener("click", (ev) => {
  if (!windowOpen) return;
  const b = ev.target.closest(".langcard button[data-lang]");
  if (b) choose(b.dataset.lang);
  else if (!windowOpen.first && ev.target.classList.contains("langveil")) { closeWindow(); app.querySelector('[data-key="language"]')?.focus(); }
});

const ACTS = {
  "codex-setting": (el) => openCodex(settingEntry(ctx), el),
  "codex-stance": (el) => openCodex(stanceEntry(ctx, el.dataset.k), el),
  "codex-choice": (el) => openCodex(decision(ctx, +el.dataset.i), el),
  close: closeCodex,
  "close-veil": (el, ev) => { if (ev.target === el) closeCodex(); },
  confirm: (el) => { location.hash = confirmed(ctx, +el.dataset.i); },
  stance: (el) => { history.replaceState(null, "", `#/${ctx.s.id}/stance/${el.dataset.k}`); show({ keep: true }); },
  language: () => openWindow(),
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
  if (windowOpen) {
    if (ev.key === "Escape" && !windowOpen.first) { ev.preventDefault(); closeWindow(); app.querySelector('[data-key="language"]')?.focus(); }
    return;
  }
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

// the language: a link's ?lang= wins over the kept choice; on a first visit the browser's language is marked and the
// window opens, with the page behind it already in that language. The language file loads before the first screen.
const linked = fromLink(location.search), chosen = linked || kept();
const lang = chosen || fromBrowser(navigator.languages?.length ? navigator.languages : [navigator.language]);
const [lines, index, events, dict] = await Promise.all([
  ...["script/npc-lines.json", "assets/index.json", "script/events.json"].map((u) => fetch(at(u)).then((r) => r.json())),
  dictionary(LANGS.includes(lang) ? lang : "en"),
]);
/* global SCENARIOS */
sources = { data: SCENARIOS, lines, index, events };
useLanguage(lang, dict);
parallax(root);
await show();
if (!chosen) openWindow({ first: true });
