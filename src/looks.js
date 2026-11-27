// Per-setting layout choices that the boards fix and that are neither text, color nor picture.
// Only settings listed in BUILT can be opened.

export const BUILT = ["london1688", "paris1789", "lecap1791", "london1848", "delhi1857", "kyoto1868", "wuchang1911", "petrograd1917"];

// no board: at this size a figure's width fills the frame
const MIDDLE = ["50% 6%", "50% 6%", "50% 6%"];

export const LOOKS = {
  paris1789: {
    backdrop: "street-calm",                 // b-Stance
    cover: "right",                          // b-Cover: card at the lower right
    redMark: true,                           // b-Phone-Chapter calls the start mark red
    busts: ["60% 6%", "50% 6%", "36% 6%"],   // b-Phone-Chapter, one per speaker
    codexInk: 0.68,                          // agreed: no letter fainter than this on the codex paper, for 4.5 to 1
    weather: {                               // MOTION, FOR THE BUILD, 2
      "scene-2": [
        { layer: 1, fills: ["url(#smk)", "url(#smkl)"], move: "smoke" },
        { layer: 3, fills: ["url(#ray)"], move: "light" },
      ],
    },
  },
  wuchang1911: {
    backdrop: "scene-1-after",               // b-Wuchang-Stance
    cover: "left",                           // b-Wuchang-Cover: card at the lower left
    nativeTitle: true,                       // the city's own name is the large title
    redMark: true,
    busts: MIDDLE,
    lineLang: "zh-Hant",
  },
  // the six settings without screen boards: Paris's layout, Wuchang's backdrop, and the cover card on the side
  // away from what the style sheet's phone crop keeps
  london1688: { backdrop: "scene-1-after", cover: "left", busts: MIDDLE },
  lecap1791: { backdrop: "scene-1-after", cover: "left", busts: MIDDLE },
  london1848: { backdrop: "scene-1-after", cover: "left", busts: MIDDLE },
  delhi1857: { backdrop: "scene-1-after", cover: "right", busts: MIDDLE },
  kyoto1868: { backdrop: "scene-1-after", cover: "left", busts: MIDDLE, lineLang: "ja" },
  petrograd1917: { backdrop: "scene-1-after", cover: "left", busts: MIDDLE },
};
