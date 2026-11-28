// Interface labels. None of these is game text: each one stands on a design board, or, where no board
// shows it, in the first playable version, or in the author's own words in a prompt (prompts 14, 15 and 16).
// test/strings.test.mjs checks that. {name} marks a value from the data. These are the English labels; another
// language replaces them with its own (useStrings, prompt 16), and a label its file lacks stays in English.

export const S = {
  // boards
  wordmark: "Hinge Years",
  tagline: "A game of revolutions",
  span: "Eight settings · 1688 to 1917",
  codex: "Dossier",                    // prompt 15: the reader-facing name of the codex
  decision: "Decision",
  stance: "Stance",
  stanceIntro: "Each stance carries its own interests and its own reach. Open one to read who these people were and what became of them, then decide.",
  takeStance: "Take this stance",
  previousStance: "Previous stance",
  nextStance: "Next stance",
  forces: "Balance of forces",
  start: "start",
  footNote: "Selecting a course opens its dossier. Nothing is decided until you confirm there.",   // prompt 15
  background: "Background",
  choiceMatters: "How this choice matters",
  withGrain: "With the grain of your position",
  withNote: "People in your position most often took this course. Your choice carries it further than the record did, and your influence over it is greater.",
  spoken: "spoken",
  gain: "gain",
  loss: "loss",
  choose: "Choose this course",
  back: "Close",                       // prompt 16: the dossier's second button; Back is now in the run bar
  yourDecision: "Your decision",
  meanwhile: "Meanwhile, beyond your reach",
  closeToRecord: "Close to the record",
  people: "People in your position",
  became: "What became of them",
  room: "How much room you had",
  roomSame: "Your course stayed close to the record, and your own decisions pushed in the same direction as the larger events.",
  causes: "Causes",
  drove: "What drove these events",
  outcome: "Outcome",
  whyEnded: "Why it ended as it did",
  counterfactuals: "Counterfactuals",
  differently: "Could it have gone differently?",
  historiography: "Historiography",
  argue: "How historians argue about it",
  endings: "Endings in this model",
  everyWay: "Every way this setting can end",
  another: "Choose another setting",
  caution: "The three gauges compress many causes into numbers so that pressure and choice can be seen interacting. They are a reading of the evidence and can be disputed like any other.",
  // first version
  setting: "Setting",
  whyMatters: "Why this setting matters",
  watch: "The forces you will watch",
  whoYouAre: "Who you are",
  positionMatters: "How your position matters",
  leverageText: "Leverage scales how far your decisions move the three forces. Courses that run with your position count for more, and courses against it count for less. Some stances cannot change the ending by themselves, which is part of what the game is showing.",
  againstGrain: "Against the grain of your position",
  againstNote: "Few people in your position chose this. You may try it, and your influence over it is smaller.",
  neitherNote: "Your position neither helps nor hinders this course.",
  steady: "steady",
  seeEnd: "See how it ends",
  different: "A different history",
  record: "What the record shows",
  roomTide: "Your course stayed close to the record. Most of the movement came from events no single person controlled.",
  roomLeft: "Your course left the record. In this model that takes consistent decisions from a position with enough reach, which is itself a claim about how much individuals of your kind could alter.",
  // prompt 14, section 4 (the author, 27 November 2026)
  eventAsRecorded: "As in the record",
  eventWeakenedCarried: "In the record, people in your position made this event. You chose another course, so it is weaker here.",
  stanceIsAPosition: "A stance stands for a position that many people shared. Each course you choose stands for a further step those people take together, beyond what the record holds.",
  // prompt 16, section 6 (the author, 27 November 2026): the run bar and a reopened choice
  barBack: "Back",
  toAllSettings: "All settings",
  toStances: "Stances",
  toReopen: "Reopen your choice",
  toMeanwhile: "Meanwhile",
  leaveRun: "Leave this run",
  leaveShort: "Leave",
  earlierChoice: "Your earlier choice",
  whereYouAre: "Where you are",
};

export const LEVERAGE = ["slight", "limited", "moderate", "considerable"];

export const T = {
  // boards
  enter: "Enter {place}, {year}",
  who: "Who are you in {place}?",
  leverage: "Leverage: {word}",
  what: "What do you do, as {stance}?",
  startAt: "start {n}",
  forYou: "For you, as {stance}",
  toValue: "to {v}",
  next: "Continue: {title}",
  asWho: "{place}, {year} · as {stance}",
  yours: "Your decisions: {n} points ({p}%)",
  beyond: "Events beyond you: {n} points",
  beyondShort: "Events beyond you: {n}",
  roomSpoken: "Your decisions account for {p} percent of the movement in the three forces",
  again: "Play {place} again from another stance",
  of: "{i} of {n}",
  pager: "{i} of {n} · tap for the next",
  redMark: "red mark: where each force started ({list})",
  // first version
  gauge: "{name}: {v} of 100, started at {s}",
  // prompt 14, section 4
  eventWeakenedByCourse: "Weakened by an earlier course: {course}",
  // prompt 16, section 6
  placeYear: "{place}, {year}",
};

export const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => values[k]);

// a language (prompt 16): the labels of its file under ui.S, ui.T and ui.LEVERAGE, over the English ones
const ENGLISH = { S: { ...S }, T: { ...T }, LEVERAGE: [...LEVERAGE] };
export const english = (kind, name) => ENGLISH[kind][name];
export function useStrings(dict = {}) {
  Object.assign(S, ENGLISH.S);
  Object.assign(T, ENGLISH.T);
  ENGLISH.LEVERAGE.forEach((w, i) => { LEVERAGE[i] = w; });
  for (const [key, text] of Object.entries(dict)) {
    const [ui, kind, name] = key.split(".");
    if (ui !== "ui") continue;
    if (kind === "LEVERAGE" && +name in LEVERAGE) LEVERAGE[+name] = text;
    else if ((kind === "S" && name in S) || (kind === "T" && name in T)) ({ S, T })[kind][name] = text;
  }
}
