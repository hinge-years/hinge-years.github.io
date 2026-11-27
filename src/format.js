// Small text helpers. They cut and wrap text; they never change a character of it.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

// sentences: cut at the space after . ! ? (and a closing quote) when a capital follows,
// so "1.3 million" and a quoted question inside a sentence stay whole
export const sentences = (text) => text.split(/(?<=[.!?]["']?)\s+(?=[A-Z])/);

// three narration cards of about equal length
export function cards(text, count = 3) {
  const a = sentences(text);
  if (a.length <= count) return a;
  let best = null;
  for (let i = 1; i < a.length - 1; i++) for (let j = i + 1; j < a.length; j++) {
    const c = [a.slice(0, i), a.slice(i, j), a.slice(j)].map((x) => x.join(" "));
    const cost = c.reduce((t, x) => t + x.length ** 2, 0);
    if (!best || cost < best.cost) best = { cost, c };
  }
  return best.c;
}

// a speaker's name, its Chinese part marked as such
export const speakerName = (name) => esc(name).replace(/[\u4e00-\u9fff]+/g, (m) => `<span lang="zh-Hant">${m}</span>`);

// a stance named inside a sentence: "as market woman of Les Halles", "as New Army soldier"
const PROPER = new Set(["Whig", "Tory", "Dissenting", "Catholic", "French", "Spitalfields", "Chartist", "Irish", "Delhi", "Sikh", "Chōshū", "Tokugawa", "New", "Revolutionary", "Manchu", "Hankou", "Kadet", "Menshevik"]);
export const inSentence = (name) => (PROPER.has(name.split(" ")[0]) ? name : name[0].toLowerCase() + name.slice(1));

// the short form the first version used in buttons: the place up to its comma
export const shortPlace = (place) => place.split(",")[0];

// a native name, each script marked with its language and direction
export function nativeName(text, id) {
  return text.split(" · ").map((part) => {
    const lang = /[؀-ۿ]/.test(part) ? "ur" : /[ऀ-ॿ]/.test(part) ? "hi" : /[Ѐ-ӿ]/.test(part) ? "ru"
      : /[぀-ヿ一-鿿]/.test(part) ? (id === "kyoto1868" ? "ja" : "zh-Hant") : "ht";
    return `<span lang="${lang}"${lang === "ur" ? ' dir="rtl"' : ""}>${esc(part)}</span>`;
  }).join(" · ");
}

