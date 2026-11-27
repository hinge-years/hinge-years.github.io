// The pictures, as listed in assets/index.json.

let index = null;
const hands = new Map();
const kept = [];

export function useCatalogue(json) { index = json; }
export const useHands = (id, json) => hands.set(id, json);
export const handsOf = (id) => hands.get(id) || {};

// assets/… path of a picture; a missing one is reported and drawn as a labeled placeholder
export const missing = new Set();
export function picture(id, name) {
  const s = index.settings[id];
  const p = s.pictures[name];
  if (p) return `assets/${p.file}`;
  const alias = s.aliases[name];
  if (alias) { const [a, b] = alias.split("/"); return picture(a, b); }
  missing.add(`${id}/${name}`);
  return placeholder(`${id}/${name}`);
}
const placeholder = (label) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#808080"/><text x="200" y="155" font-size="22" text-anchor="middle" fill="#fff">${label}</text></svg>`);

export const pictureAlt = (id, name) => index.settings[id].pictures[name]?.alt || "";

// a scene: its three files from back to front, its description, and where a narrow screen looks
export function scene(id, name) {
  const s = index.settings[id];
  const base = name.replace(/-after$/, "");
  const crop = (s.phoneCrops[name] || s.phoneCrops[base] || [])[0];
  // left edge as a share of the frame -> object-position: the same point at every width
  const x = [0, 1, 2].map((i) => (crop ? +((-crop.left[i] / (crop.scale - 1)) * 100).toFixed(2) : 50));
  return { files: [1, 2, 3].map((k) => picture(id, `${name}-layer${k}`)), alt: s.scenes[name]?.alt || "", x };
}

// load a setting's pictures when the player opens it, the ones on screen first
export function openSetting(id) {
  if (kept.includes(id)) return;
  kept.push(id);
  for (const p of Object.values(index.settings[id].pictures)) { const im = new Image(); im.decoding = "async"; im.src = `assets/${p.file}`; kept.push(im); }
}
