# Might & Magic IV & V (World of Xeen) Equipment Calculator

《魔法門 4 & 5：星雲世界》（*Clouds of Xeen* / *Darkside of Xeen* / *World of Xeen*）裝備屬性計算與並排比對工具。

A zero-build, static web tool to parse full English item names (with prefixes, materials, base items, suffixes, and artifacts) and compare two weapons, armor pieces, or accessories side by side.

## Features / 功能特色

- **Bilingual UI (繁體中文 / English)**: Switch language directly in the header; preference is saved in `localStorage`.
- **Smart Parsing & Typo Tolerance**: Paste or type full English item names with real-time autocomplete and fuzzy matching (Levenshtein + missing-space handling).
- **4-Part Dropdown Builder**: Two-way synced Prefix / Material / Base / Suffix dropdowns for quick what-if experimentation.
- **Side-by-Side Comparison**: Damage dice, min/max/average expected damage, 3× Slayer damage, To-Hit, AC, 7 primary stats, 6 elemental/magic resistances, estimated gold value & ~25% sell price, special effects, and **10-class compatibility matrix**.
- **Rule Hints**: Warns when both a Material and an Element/Stat Prefix are combined (rarely generated together in vanilla MM4/5 loot), while still letting you test free combinations.

## Usage / 使用方式

Open with any local static server (or deploy directly to GitHub Pages):

```bash
python3 -m http.server 8080
```

Then visit `http://127.0.0.1:8080/`.

## Project Structure / 檔案結構

- `index.html` — Layout & bilingual hooks (`data-i18n`)
- `styles.css` — Dark RPG theme, tabular numerals, responsive grid
- `js/i18n.js` — Traditional Chinese & English UI dictionary
- `js/data.js` — MM4/5 materials, prefixes, suffixes, base items, artifacts, classes
- `js/parser.js` — Item parser, typo correction, stat calculation, autocomplete
- `js/app.js` — UI bindings, language switching, comparison rendering
- `docs/design.md` — Short design note
