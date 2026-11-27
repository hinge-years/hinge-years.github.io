// The forces model. No page code here: every function takes data and returns data.

export const clamp = (x) => Math.max(0, Math.min(100, x));

const COURSES = "ABC";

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

// a setting with its events split into parts and its path conditions (script/events.json, prompt 14).
// The parts of a chapter add up to its published d, so a setting behaves as published until a part is weakened.
export const withEvents = (setting, ev) => ({
  ...setting,
  chapters: setting.chapters.map((c, i) => ({ ...c, parts: ev.events[i] })),
  outcomes: setting.outcomes.map((o) => (ev.pathConditions[o.k] ? { ...o, path: ev.pathConditions[o.k] } : o)),
});

/* The events of chapter i, prompt 14 section 2. picks holds the courses taken up to and including chapter i.
   A link weakens a part when the player took that course in that chapter (and holds one of onlyStances, where given),
   by its k times the player's multiplier for that course. A carried part weakens when the player holds one of its
   stances and takes another course in this chapter, by its k times the stance's leverage. Figures are rounded after
   summing. Without parts, the chapter's published d. */
export function chapterEvents(setting, stance, picks, i) {
  const chapter = setting.chapters[i];
  if (!chapter.parts) return { d: chapter.d.slice(), parts: [] };
  const taken = picks.slice(0, i + 1);       // a later course never weakens an earlier chapter
  const parts = chapter.parts.map((e) => {
    let keep = 1;
    const why = [];
    const l = e.link, c = e.carried;
    if (l && taken[l.chapter - 1] === COURSES.indexOf(l.course) && (!l.onlyStances || l.onlyStances.includes(stance.k))) {
      const at = l.chapter - 1;
      keep *= 1 - Math.min(1, l.k * multiplier(stance, setting.chapters[at].opts[taken[at]]));
      why.push({ by: "course", chapter: at, option: taken[at] });
    }
    if (c && c.stances.includes(stance.k) && taken[i] !== COURSES.indexOf(c.course)) {
      keep *= 1 - Math.min(1, c.k * stance.w);
      why.push({ by: "carried" });
    }
    return { name: e.name, d: e.d.map((x) => x * keep), keep, why };
  });
  return { d: [0, 1, 2].map((j) => Math.round(parts.reduce((t, e) => t + e.d[j], 0))), parts };
}

// one chapter: the choice, the limit, the chapter's events, the limit again
export function step(values, stance, chapter, optionIndex, events = chapter.d) {
  const before = values.slice();
  const mid = preview(before, stance, chapter.opts[optionIndex]).after;
  const after = mid.map((x, j) => clamp(x + events[j]));
  return { option: optionIndex, before, mid, after, effect: mid.map((x, j) => x - before[j]), drift: after.map((x, j) => x - mid[j]) };
}

// a run so far: picks is a list of option indexes, one per chapter played
export function play(setting, stance, picks) {
  const log = [];
  let values = setting.start.slice();
  picks.forEach((p, i) => {
    const ev = chapterEvents(setting, stance, picks, i);
    const s = step(values, stance, setting.chapters[i], p, ev.d);
    log.push({ ...s, events: ev.d, parts: ev.parts });
    values = s.after;
  });
  return { values, log, picks: picks.slice() };
}

// a path condition as script/events.json writes it: "chapter 2 course is C or chapter 3 course is not A"
export function onPath(text, picks) {
  const terms = text.split(" or ").map((term) => {
    const m = /^chapter ([1-9]) course is (not )?([ABC])$/.exec(term);
    if (!m) throw new Error(`a path condition the engine cannot read: ${text}`);
    return m;
  });
  return terms.some((m) => (picks[m[1] - 1] === COURSES.indexOf(m[3])) !== Boolean(m[2]));
}

// the first ending whose gauge test is met and whose path condition, where it has one, holds
export const outcome = (setting, values, picks) => setting.outcomes.find((o) => o.t(values[0], values[1], values[2]) && (!o.path || onPath(o.path, picks)));

// how much of the movement came from the player and how much from events, after the limit
export function room(log) {
  const sum = (key) => log.reduce((t, s) => t + s[key].reduce((a, x) => a + Math.abs(x), 0), 0);
  const you = sum("effect"), events = sum("drift");
  return { you, events, percent: Math.round((you / Math.max(1, you + events)) * 100) };
}

export const marks = (w) => (w < 0.75 ? 1 : w < 1 ? 2 : w < 1.25 ? 3 : 4);
