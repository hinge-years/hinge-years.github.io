// Small text helpers. They cut and wrap text; they never change a character of it. Two of them join texts, with the
// stop or comma of the language the texts are in.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

// Chinese text (prompt 16, section 4): a text is Chinese when it holds Han characters. Should a key be missing from a
// Chinese language file, its English shows, and the English rules apply to it.
export const isChinese = (text) => /[㐀-鿿]/.test(text);

// sentences. English: cut at the space after . ! ? (and a closing quote) when a capital follows, so "1.3 million" and a
// quoted question inside a sentence stay whole. Chinese: cut after 。！？ and a closing 」 or 』, with no space to lose.
export const sentences = (text) => (/[。！？]/.test(text)
  ? text.split(/(?<=[。！？][」』]*)(?![」』。！？])/)
  : text.split(/(?<=[.!?]["']?)\s+(?=[A-Z])/));

// three narration cards of about equal length; English cards meet at a space, Chinese ones at nothing
export function cards(text, count = 3) {
  const a = sentences(text), gap = isChinese(text) ? "" : " ";
  if (a.length <= count) return a;
  let best = null;
  for (let i = 1; i < a.length - 1; i++) for (let j = i + 1; j < a.length; j++) {
    const c = [a.slice(0, i), a.slice(i, j), a.slice(j)].map((x) => x.join(gap));
    const cost = c.reduce((t, x) => t + x.length ** 2, 0);
    if (!best || cost < best.cost) best = { cost, c };
  }
  return best.c;
}

// a speaker's name: in English its Chinese part is marked as such; on a Chinese page it needs no separate mark
export const speakerName = (name, chinesePage = false) => (chinesePage ? esc(name)
  : esc(name).replace(/[一-鿿]+/g, (m) => `<span lang="zh-Hant">${m}</span>`));

// a stance named inside a sentence: "as market woman of Les Halles", "as New Army soldier"; in Chinese, as written
const PROPER = new Set(["Whig", "Tory", "Dissenting", "Catholic", "French", "Spitalfields", "Chartist", "Irish", "Delhi", "Sikh", "Chōshū", "Tokugawa", "New", "Revolutionary", "Manchu", "Hankou", "Kadet", "Menshevik"]);
export const inSentence = (name) => (isChinese(name) || PROPER.has(name.split(" ")[0]) ? name : name[0].toLowerCase() + name.slice(1));

// the short form the first version used in buttons: the place up to its comma. In Chinese the part after the comma:
// 聖多明戈，法蘭西角 gives 法蘭西角
export const shortPlace = (place) => (isChinese(place) ? place.split("，").pop() : place.split(",")[0]);

// a heading run into the text after it (a course's note, a force, an ending on the phone): "Heading. Text" in English;
// in Chinese a full stop of its own and no space, "標題。正文", as Chinese sentences meet (prompt 16, section 4)
export const runIn = (head, rest) => (isChinese(head) ? `<strong>${head}。</strong>${rest}` : `<strong>${head}.</strong> ${rest}`);

// a list inside a sentence: "60, 45, 40"; inside a Chinese one "60、45、40"
export const listed = (items, chinese) => items.join(chinese ? "、" : ", ");

// a stance's multiplier (prompt 20): its w, with × and at most one decimal, ×1.2, ×1, ×0.7, the same in every language
export const times = (w) => `×${Math.round(w * 10) / 10}`;

// a native name, each script marked with its language and direction
export function nativeName(text, id) {
  return text.split(" · ").map((part) => {
    const lang = /[؀-ۿ]/.test(part) ? "ur" : /[ऀ-ॿ]/.test(part) ? "hi" : /[Ѐ-ӿ]/.test(part) ? "ru"
      : /[぀-ヿ一-鿿]/.test(part) ? (id === "kyoto1868" ? "ja" : "zh-Hant") : "ht";
    return `<span lang="${lang}"${lang === "ur" ? ' dir="rtl"' : ""}>${esc(part)}</span>`;
  }).join(" · ");
}
