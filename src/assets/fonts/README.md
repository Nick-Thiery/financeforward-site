# Self-hosted display fonts

All SIL Open Font License 1.1, subset from the Fontsource builds.

- `archivo-display.woff2`: Archivo variable, Latin, `wght` 500 to 850 and `wdth` 100 to 125.
- `sign-*-700.woff2`: Noto Sans (Tamil, Devanagari, Bengali, Myanmar, Sinhala, Thai, SC) and
  Noto Nastaliq Urdu, weight 700, cut down to **only** the glyphs of the words on the
  sign wall in `src/content/signs.ts`. If a word there changes, make the subset again:
  `pyftsubset <font>.woff2 --text="<words>" --layout-features='*' --flavor=woff2`.
