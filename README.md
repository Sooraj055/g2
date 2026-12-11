# Stained Glass Wedding Invitation Template

Change the data, replace the photos, and the whole invitation updates.

- **Edit content:** `src/data/weddingData.ts` is the only file you need. Dates are ISO strings; every displayed date/time and the countdown derive from them.
- **Replace images:** drop files in `public/images/` (or use full URLs) and change the path in `weddingData.ts` (`images.*`, `events[].image`, `quote.scratchPhoto`).
- **Music:** set `music.url` (e.g. `/audio/song.mp3`).
- **Preview other couples:** `?preset=couple2` / `?preset=couple3` (`src/data/presets.ts`).
- **Artwork** was generated with Google Stitch (prompts in the session log); `scripts/process-stitch-art.mjs` crops/cuts it out of `stitch-refs/raw` into `public/images`. `scripts/make-placeholder-art.mjs` makes the simple SVG fallbacks (couple photos, paper, flourish). Replace any file or path freely.
- Theme tokens: `src/styles/theme.css`. Animation: `src/animation/`. Components: `src/components/`.

Run: `npm install && npm run dev`
