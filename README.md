# MYLE universal demo page
One GHL page renders any business: `<page>?shop=<slug>`.
- `demo.js`: built page (layout + CSS). Rebuild: `python3 tools/build.py` (from src/demo.src.js + src/tw.css).
- `types/<type>.json`: niche defaults (services photos, hero video, steps, before/after, wording, theme colors).
- `shops/<slug>.json`: one business. `type` picks the niche; any type field can be overridden per shop.
- Import builder2-format JSON: `python3 tools/build.py import <file.json>...`
- `index.html`: test page (same as the GHL loader).
