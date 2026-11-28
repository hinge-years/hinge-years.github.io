# Hinge Years · the Chinese fonts

Chosen by the author on 27 November 2026; this issue of 28 November. Every file here is cut to the characters the game uses and renamed inside ("Hinge Years ..."). Each keeps its maker's copyright and licence lines. `fonts.json` lists the files with their sources, character counts and sizes.

| Job | 繁體 (`zh-Hant-HK/`) | 简体 (`zh-Hans/`) |
|---|---|---|
| Titles | `title.woff2`, from 莫大毛筆 Bakudai Medium 1.46 | `title.woff2`, from 匯文仿宋 Huiwen Fangsong 1.000 |
| Running text | `text-regular.woff2`, from 霞鶩文楷 TC (LXGW WenKai TC) Regular 1.000 | `text-regular.woff2`, from 霞鶩文楷 (LXGW WenKai) Regular 1.520 |
| Headings of courses, labels, buttons, names, emphasis | `text-bold.woff2`, from LXGW WenKai TC Bold 1.000 | `text-medium.woff2`, from LXGW WenKai Medium 1.520 |

`window/` holds six files of four to six characters each, for the language window, which shows both forms of Chinese in every language of the page.

## Makers and licences

| Font | Maker | Licence |
|---|---|---|
| 莫大毛筆 Bakudai | Copyright (c) 2020 Chun yu Yao, with Reserved Font Name Bakudai; drawn after the Aoyagi Kouzan brush font | SIL Open Font License 1.1 |
| 霞鶩文楷 TC, LXGW WenKai TC | Copyright 2022 to 2023 LXGW; Copyright 2020 The Klee Project Authors | SIL Open Font License 1.1 |
| 霞鶩文楷, LXGW WenKai | Copyright 2021 to 2025 LXGW; Copyright 2020 The Klee Project Authors | SIL Open Font License 1.1 |
| 匯文仿宋 Huiwen Fangsong | Font © Copyright 2022 TerryWang (特里王) | The maker's own statement of licence (授权声明) for the 匯文 series, which has no standard licence. It allows free use in print, on screen, in publishing and film, and embedded in systems, software, documents and devices. It allows copying and passing on, and it allows changes and derived versions. It forbids selling the fonts, alone or inside a paid bundle. |

The SIL Open Font License asks that its text and the copyright lines travel with the fonts, and that a changed font does not carry a reserved name. Please publish this file, or its contents, beside the fonts, together with the licence text from https://openfontlicense.org.

## Notes

- The author of the game read 特里王's statement on 27 November 2026: a cut version may be published. `zh-Hans/title.woff2` and `window/title-hans.woff2` were cut from version 1.000; version 1.002 (March 2026) is the current release.
- The 繁體 text writes 戶 from 28 November 2026 on, so every title character is now in 莫大毛筆.

## Cutting again

`cut_fonts.py <folder with the source fonts> <i18n folder> <output folder>` cuts all twelve files from the makers' releases. It needs fontTools and brotli. Run it again whenever a language file changes; a character missing from a cut file shows in a fallback face.
