// The forces model. No page code here: every function takes data and returns data.

export const clamp = (x) => Math.max(0, Math.min(100, x));

// with the grain of the stance, against it, or neither
export const grain = (stance, option) => (option.f.includes(stance.k) ? "f" : option.v.includes(stance.k) ? "v" : "n");

export const multiplier = (stance, option) => stance.w * { f: 1.3, v: 0.6, n: 1 }[grain(stance, option)];

// what a choice would do to each force before the 0 to 100 limit
export const effects = (stance, option) => {
  const m = multiplier(stance, option);
  return option.e.map((x) => Math.round(x * m));
};

// the change a choice makes after the limit, and where each force would stand
export function preview(values, stance, option) {
  const after = effects(stance, option).map((x, j) => clamp(values[j] + x));
  return { after, change: after.map((x, j) => x - values[j]) };
}

// one chapter: the choice, the limit, the chapter's drift, the limit again
export function step(values, stance, chapter, optionIndex) {
  const before = values.slice();
  const mid = preview(before, stance, chapter.opts[optionIndex]).after;
  const after = mid.map((x, j) => clamp(x + chapter.d[j]));
  return { option: optionIndex, before, mid, after, effect: mid.map((x, j) => x - before[j]), drift: after.map((x, j) => x - mid[j]) };
}

// a run so far: picks is a list of option indexes, one per chapter played
export function play(setting, stance, picks) {
  const log = [];
  let values = setting.start.slice();
  picks.forEach((p, i) => {
    const s = step(values, stance, setting.chapters[i], p);
    log.push(s);
    values = s.after;
  });
  return { values, log };
}

export const outcome = (setting, values) => setting.outcomes.find((o) => o.t(values[0], values[1], values[2]));

// how much of the movement came from the player and how much from events, after the limit
export function room(log) {
  const sum = (key) => log.reduce((t, s) => t + s[key].reduce((a, x) => a + Math.abs(x), 0), 0);
  const you = sum("effect"), events = sum("drift");
  return { you, events, percent: Math.round((you / Math.max(1, you + events)) * 100) };
}

export const marks = (w) => (w < 0.75 ? 1 : w < 1 ? 2 : w < 1.25 ? 3 : 4);
