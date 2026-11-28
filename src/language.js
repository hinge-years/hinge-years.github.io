// The three languages of the game (prompt 16): which one a reader gets, and how a language file reaches the text.
// No page code here except the browser's own stores, each read inside try, so that tests can use the rest.

export const LANGS = ["en", "zh-Hant-HK", "zh-Hans"];

// the same in every language, and in no language file (prompt 16, section 6)
export const NAMES = { en: "English", "zh-Hant-HK": "繁體中文", "zh-Hans": "简体中文" };
export const SHORT = { en: "EN", "zh-Hant-HK": "繁", "zh-Hans": "简" };
export const DIALOG = "Language · 語言 · 语言";
export const TITLES = { "zh-Hant-HK": "轉捩時刻", "zh-Hans": "在历史转折中" };

// the language the browser asks for: zh-HK, zh-TW, zh-MO and anything with Hant give 繁體中文, any other Chinese
// 简体中文, everything else English
export function fromBrowser(list) {
  const tag = String((list && list[0]) || "");
  if (/hant/i.test(tag) || /^zh[-_](hk|tw|mo)\b/i.test(tag)) return "zh-Hant-HK";
  return /^zh\b/i.test(tag) ? "zh-Hans" : "en";
}

// ?lang= in a link
export const fromLink = (search) => { const l = new URLSearchParams(search).get("lang"); return LANGS.includes(l) ? l : null; };

// the choice kept in the browser; where a browser refuses, nothing is kept and the window opens on the next visit
const KEY = "hinge-years.language";
export function kept() { try { const l = globalThis.localStorage?.getItem(KEY); return LANGS.includes(l) ? l : null; } catch { return null; } }
export function keep(lang) { try { globalThis.localStorage.setItem(KEY, lang); return true; } catch { return false; } }

/* Where a key of a language file belongs (prompt 16, section 4). t holds the game's own texts: data (data.js), lines
   (npc-lines.json), index (assets/index.json) and events (events.json). The answer is the object and the field that
   hold the text, or null when the key names no text there. Labels (ui.) belong to strings.js and are not placed here.
   A speaker's line in the reader's language is the field "reader" of the line: in English its "en". */
export function place(t, key) {
  const [id, ...path] = key.split(".");
  const s = t.data.find((x) => x.id === id);
  if (!s || !path.length) return null;
  if (path[0] === "npc") {
    const sp = t.lines.settings[id]?.speakers[+path[1]];
    if (!sp) return null;
    if ((path[2] === "name" || path[2] === "who") && path.length === 3) return { obj: sp, field: path[2] };
    if (path[2] === "line" && path.length === 4 && /^[1-9][abc]$/.test(path[3])) {
      const l = sp.lines.find((x) => x.chapter === +path[3][0] && x.choice === path[3][1]);
      return l ? { obj: l, field: "reader" } : null;
    }
    return null;
  }
  if (path[0] === "alt") {
    const ix = t.index.settings[id], o = path.length === 2 && (ix?.scenes[path[1]] || ix?.pictures[path[1]]);
    return o ? { obj: o, field: "alt" } : null;
  }
  if (path[0] === "events") {
    const e = path.length === 3 && t.events[id]?.events[+path[1]]?.[+path[2]];
    return e ? { obj: e, field: "name" } : null;
  }
  // data.js: one step for each dot; in a list whose items carry k the step is that k, in any other the place from 0
  let o = s;
  for (const [i, step] of path.entries()) {
    const k = Array.isArray(o) ? (o[0] && typeof o[0] === "object" && "k" in o[0] ? o.findIndex((x) => x.k === step) : /^\d+$/.test(step) ? +step : -1) : step;
    if (o == null || typeof o !== "object" || !(k in o) || k === -1) return null;
    if (i === path.length - 1) return typeof o[k] === "string" ? { obj: o, field: k } : null;
    o = o[k];
  }
  return null;
}

// a copy of the game's texts; functions (the ending tests) are kept as they are
const copy = (x) => (Array.isArray(x) ? x.map(copy) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, copy(v)])) : x);

// the game's texts in a language: a copy with each key of the file in its place. Without a file, English.
// Every line gets its reader's text; unplaced lists keys that name no text (none, in the files of prompt 16).
export function translate(sources, dict = null) {
  const t = { data: copy(sources.data), lines: copy(sources.lines), index: copy(sources.index), events: copy(sources.events) };
  for (const st of Object.values(t.lines.settings)) for (const sp of st.speakers) for (const l of sp.lines) l.reader = l.en;
  const unplaced = [];
  for (const [key, text] of Object.entries(dict || {})) {
    if (key.startsWith("ui.")) continue;
    const p = place(t, key);
    if (p) p.obj[p.field] = text; else unplaced.push(key);
  }
  return { ...t, unplaced };
}
