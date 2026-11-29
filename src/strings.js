// Interface labels. None of these is game text: each one stands on a design board, or, where no board
// shows it, in the first playable version, or in the author's own words in a prompt (prompts 14 to 16 and 19 to 22).
// test/strings.test.mjs checks that. {name} marks a value from the data. These are the English labels; another
// language replaces them with its own (useStrings, prompt 16), and a label its file lacks stays in English.

export const S = {
  // boards
  wordmark: "Hinge Years",
  tagline: "A game of revolutions",
  codex: "Dossier",                    // prompt 15: the reader-facing name of the codex
  decision: "Decision",
  stance: "Stance",
  takeStance: "Take this stance",
  previousStance: "Previous stance",
  nextStance: "Next stance",
  forces: "Balance of forces",
  start: "start",
  footNote: "Selecting a course opens its dossier. Nothing is decided until you confirm there.",   // prompt 15
  background: "Background",
  choiceMatters: "How this choice matters",
  withGrain: "With the grain",                    // prompt 20
  withNote: "People in your position most often took this course. Your choice carries it further than the record did, and your influence over it is greater.",
  spoken: "spoken",
  gain: "gain",
  loss: "loss",
  choose: "Choose this course",
  back: "Close",                       // prompt 16: the dossier's second button; Back is now in the run bar
  yourDecision: "Your decision",
  meanwhile: "Meanwhile, beyond your reach",
  closeToRecord: "Close to the record",
  became: "What became of them",                 // the dossier of a position; the ending page has becamePeople
  room: "How much room you had",
  roomSame: "Your own decisions pushed in the same direction as the larger events.",   // prompt 20
  drove: "What drove these events",
  whyEnded: "Why it ended as it did",
  differently: "Could it have gone differently?",
  argue: "How historians argue about it",
  everyWay: "Every way this setting can end",
  another: "Choose another setting",
  caution: "The three gauges compress many causes into numbers so that pressure and choice can be seen interacting. They are a reading of the evidence and can be disputed like any other.",
  // first version
  setting: "Setting",
  whyMatters: "Why this setting matters",
  watch: "The forces you will watch",
  whoYouAre: "Who you are",
  positionMatters: "How your position matters",
  leverageText: "Leverage scales how far your decisions move the three forces. Some stances cannot change the ending by themselves, which is part of what the game is showing.",   // prompt 20
  againstGrain: "Against the grain",              // prompt 20
  againstNote: "Few people in your position chose this, and your influence over it is smaller.",   // prompt 20
  neitherNote: "Your position neither helps nor hinders this course.",
  steady: "steady",
  seeEnd: "See how it ends",
  different: "A different history",
  record: "What the record shows",
  roomTide: "Most of the movement came from events no single person controlled.",   // prompt 20
  roomLeft: "In this model, leaving the record takes consistent decisions from a position with enough reach, which is itself a claim about how much people in your position could alter.",   // prompt 20
  // prompt 14, section 4 (the author, 27 November 2026)
  eventWeakenedCarried: "In the record, people in your position made this event. You chose another course, so it is weaker here.",
  stanceIsAPosition: "A stance stands for a position many people shared. Each course you choose is a step those people could take together, added to what the record shows.",   // prompt 22, item 25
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
  // prompt 20 (the author, 28 November 2026): the heading of the ending page's first section, and the word of the leverage line
  becamePeople: "What became of people in your position",
  leverageName: "Leverage",
  // prompt 21 (the author, 28 November 2026): the Code. Its parts are Values, Leverage (leverageName), Course, Events,
  // Ending and Positions; its Close is back, its gauges card takes forces and start, its board yourDecision
  code: "Code",
  codeValues: "Values",
  codeCourse: "Course",
  codeEvents: "Events",
  codeEnding: "Ending",
  codePositions: "Positions",
  codeBefore: "Before",
  codeYou: "You",
  codeNow: "Now",
  codeRecord: "Record",
  codeRecordKey: "the record",
  codeValuesLine: "A point is one hundredth of a gauge. Read a gauge against its start and against the record, where the events alone would have left it.",
  codeLeverageLine: "Leverage multiplies every course of a position. At ×1 a course moves the gauges as written.",
  codeAsWritten: "base",            // prompt 22, item 27 (prompt 21: "as written")
  codeCourseLine: "A course is a further step by people in your position, added to the record.",
  codeWritten: "Base",              // prompt 22, item 27 (prompt 21: "As written")
  codeMoves: "Moves by",
  codeYourLeverage: "your leverage",
  codeWith: "with the grain",
  codeNeither: "neither with nor against",
  codeAgainst: "against the grain",
  codeEventsLine: "Events are the record. An event arrives weaker when an earlier course of yours removed one of its causes, or when people in your position made it and you chose otherwise.",
  codeEndingLine: "The first ending whose conditions hold is yours. Otherwise the record.",
  codeLater: "The conditions appear in numbers once you have finished a run in this setting.",
  codeNoCondition: "The recorded course. No condition.",
  codeAnd: ", and ",                   // between two gauge conditions
  codeAndPath: "; and ",               // before the courses a path condition asks for
  codeOr: " or ",                      // between those courses
  codePositionsLine: "Five positions for each setting:",
  codePosition1: "People the record shows acting.",
  codePosition2: "None a ruler or a named leader.",
  codePosition3: "They differ in reach.",
  // prompt 22 (the draft of 28 November as the notes of 29 November mark it): the ending page's path, section 4.4
  yourPath: "Your path",
};

export const LEVERAGE = ["slight", "limited", "moderate", "considerable"];

export const T = {
  // boards
  enter: "Enter",                    // prompt 20
  who: "Who are you in {place}?",
  leverage: "Leverage: {word}",      // since prompt 20 the accessible name of the leverage line, with its multiplier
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
  // prompt 21: the Code
  codeChapter: "Chapter {n}",
  codeAtLeast: "{gauge} at {n} or more",
  codeAtMost: "{gauge} at {n} or less",
  codeCourseIn: "course {c} in chapter {n}",
  codeCourseNot: "any course but {c} in chapter {n}",
  codeDoor: "{code}: {part}",         // the spoken name of a book, "Code: Values"
  // prompt 22: where you are in the run (4.2), playing the same position again (4.4), the atlas remembers (4.5)
  chapterOf: "Chapter {n} of {m}",
  afterChapter: "After chapter {n}",
  againStance: "Play again as {stance}",
  found: "Finished · {n} of {m} endings found",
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
