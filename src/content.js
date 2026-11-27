// The game text, handed in once at the start: script/data.js and script/npc-lines.json, as they stand.

let scenarios = [];
let spoken = {};

export function useContent(data, lines) {
  scenarios = data;
  spoken = lines.settings;
}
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
