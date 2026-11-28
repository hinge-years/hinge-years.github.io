// The language window (prompt 16, section 3), frames e-win, h-win, s-win and e-win-p. It uses the atlas palette alone.
// Each button is written in its own language, carries the line under the title in that language, and is marked with
// that language for a screen reader. One button is marked: the language in use, or on a first visit the browser's.

import { esc } from "../format.js?v=ca3e15e";
import { LANGS, NAMES, TITLES } from "../language.js?v=ca3e15e";
import { english } from "../strings.js?v=ca3e15e";
import { dialogName } from "./runbar.js?v=ca3e15e";

// taglines: the line under the title in each language, from each language's own file
export function languageWindow({ marked, taglines }) {
  const row = (l) => `<li><button type="button" lang="${l}" data-lang="${l}"${l === marked ? ' class="on" aria-current="true"' : ""}><span class="n">${NAMES[l]}</span><span class="t">${esc(taglines[l])}</span></button></li>`;
  return `<div class="langveil">
    <div class="langcard" role="dialog" aria-modal="true" aria-labelledby="lang-title">
      <div class="marks"><span class="en" lang="en">${english("S", "wordmark")}</span><span class="zh"><span lang="zh-Hant-HK">${TITLES["zh-Hant-HK"]}</span><span lang="zh-Hans">${TITLES["zh-Hans"]}</span></span></div>
      <h2 id="lang-title">${dialogName()}</h2>
      <ul>${LANGS.map(row).join("")}</ul>
    </div>
  </div>`;
}
