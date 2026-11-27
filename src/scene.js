// The three-layer stage: markup, parallax, and the one weather loop a scene may have.

import { esc } from "./format.js?v=e2c7e49";
import { scene as sceneOf } from "./catalogue.js?v=e2c7e49";
import { LOOKS } from "./looks.js?v=e2c7e49";

// cls: "day" under "after" on the Meanwhile screen; y: which part a wide, low window keeps
export function stage(id, name, { cls = "", y = 100, hidden = false } = {}) {
  const s = sceneOf(id, name);
  const role = hidden ? 'aria-hidden="true"' : `role="img" aria-label="${esc(s.alt)}"`;
  return `<div class="scene ${cls}" data-scene="${name}" ${role}>${s.files.map((f, i) =>
    `<div class="layer l${i + 1}"><img src="${f}" alt="" style="object-position:${s.x[i]}% ${y}%"></div>`).join("")}</div>`;
}

const still = globalThis.matchMedia ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: true };

// parallax: 0, 6 and 12 px of travel, following the pointer; none for touch or reduced motion
let frame = 0;
export function parallax(root) {
  addEventListener("pointermove", (ev) => {
    if (still.matches || ev.pointerType !== "mouse" || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const pan = 1 - (2 * ev.clientX) / innerWidth;          // -1 to 1
      root.style.setProperty("--pan", pan.toFixed(3));
      root.style.setProperty("--grow", ((Math.abs(pan) * 12) / innerWidth).toFixed(5));
    });
  });
}

// weather: split a layer's own file into the parts before, in and after the moving shapes, and stack them.
// At rest the stack is the same picture; the file itself is not changed.
const parts = new Map();
async function split(file, fills) {
  const key = file + fills.join();
  if (!parts.has(key)) parts.set(key, (async () => {
    const doc = new DOMParser().parseFromString(await (await fetch(file)).text(), "image/svg+xml");
    const root = doc.documentElement;
    const shapes = [...root.children].filter((n) => n.tagName !== "defs" && n.tagName !== "title");
    const moving = shapes.map((n) => fills.includes(n.getAttribute("fill")));
    const first = moving.indexOf(true), last = moving.lastIndexOf(true);
    if (first < 0 || moving.slice(first, last + 1).includes(false)) return null;   // not one run of shapes: leave it still
    const ranges = [[0, first], [first, last + 1], [last + 1, shapes.length]];
    return ranges.map(([a, b]) => {
      if (a === b) return null;
      const copy = root.cloneNode(true);
      [...copy.children].filter((n) => n.tagName !== "defs" && n.tagName !== "title").forEach((n, i) => { if (i < a || i >= b) n.remove(); });
      return URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml" }));
    });
  })().catch(() => null));
  return parts.get(key);
}
export async function weather(id, root) {
  if (still.matches) return;
  for (const el of root.querySelectorAll(".scene:not(.day)")) {
    for (const w of LOOKS[id]?.weather?.[el.dataset.scene] || []) {
      const layer = el.querySelector(`.l${w.layer}`), img = layer.querySelector("img");
      const urls = await split(img.getAttribute("src"), w.fills);
      if (!urls || !layer.isConnected) continue;
      const made = urls.map((u, i) => {
        if (!u) return null;
        const im = img.cloneNode();
        im.src = u;
        if (i === 1) im.className = `weather ${w.move}`;
        return im;
      }).filter(Boolean);
      await Promise.all(made.map((im) => im.decode().catch(() => {})));
      if (layer.isConnected) layer.replaceChildren(...made);
    }
  }
}
