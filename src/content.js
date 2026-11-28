// The game text, handed in at the start and again when the reader changes language: script/data.js and
// script/npc-lines.json, and script/events.json, which splits each chapter's events into parts and adds the path
// conditions (prompt 14). In English they come as they stand; in another language as language.js places its file.

import { withEvents } from "./engine.js?v=02b6df1";

let scenarios = [];
let spoken = {};
let lang = "en";

export function useContent(data, lines, events, readerLanguage = "en") {
  scenarios = data.map((s) => {
    if (!events[s.id]) throw new Error(`no events for ${s.id}`);
    return withEvents(s, events[s.id]);
  });
  spoken = lines.settings;
  lang = readerLanguage;
}
// the reader's language; a Chinese page needs no separate mark on a Chinese name, and marks an English hand as English
export const language = () => lang;
export const chinesePage = () => lang !== "en";
export const settings = () => scenarios;
export const setting = (id) => scenarios.find((s) => s.id === id);
export const stance = (s, k) => s.ids.find((i) => i.k === k);
export const speakers = (id) => spoken[id].speakers;

// the speaker who stands beside a choice: { n: 1 to 3, speaker, line }
export function speakerFor(id, chapterIndex, optionIndex) {
  const letter = "abc"[optionIndex];
  const list = speakers(id);
  for (let i = 0; i < list.length; i++) {
    const line = list[i].lines.find((l) => l.chapter === chapterIndex + 1 && l.choice === letter);
    if (line) return { n: i + 1, speaker: list[i], line };
  }
  return null;
}
