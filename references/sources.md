# Inspiration Recipes & Helper Sources

**Actively pull** distinct layout archetypes, color themes, icon styles, and motion recipes from these references whenever building Step 4 samples. Never ignore this file, never default to plain static boxes, and never blindly clone one author's exact layout or prose.

## Reference Catalogs (Study These Patterns)

- https://github.com/matiassingers/awesome-readme — Curated repo READMEs across CLIs, libraries, and apps; borrow crisp 5-second heroes, visual feature grids, quickstart blocks, and demo framing.
- https://github.com/abhisheknaiidu/awesome-github-profile-readme — Broad catalog of GitHub Profile README patterns; borrow visual storytelling, themed section dividers, interactive-feeling visual headers, and focused curation.
- https://zzetao.github.io/awesome-github-profile/ — Profile aesthetics gallery; borrow bold persona palettes, character/mascot art, balanced negative space, and visual pacing across distinct developer identities.
- https://www.gitskins.com/ — Theme & skin inspiration; borrow cohesive multi-stop gradients, surface elevation, glow accents, and crisp Light/Dark token pairs.
- https://github.com/lowlighter/metrics — Dynamic SVG visual ideas; borrow compact high-signal card framing, progress bars, mini sparklines, and isometric visual density (build self-hosted SVGs when real data is available).
- https://github.com/rafa2000/Top-Visualization — Chart and diagram inspiration; borrow flow diagrams, layered architecture schematics, and geometric visual anchors.

## Reusable Layout Archetypes (Pick 4 *Different* Ones Per Run)

1. **Kinetic Bento Split** — Full-width asymmetric hero (animated mascot, icon cluster, or visual centerpiece on one side + shimmering title, live-feeling status/chat pill, and sweeping divider on the other), paired with crisp themed pill links or a colorful bento grid.
2. **Gradient Glass Horizon** — Edge-to-edge multi-stop aurora/mesh SVG banner with layered translucent floating cards, animated sheen line, and colorful themed icon row.
3. **Interactive Terminal / Neon Stage** — Glowing syntax-colored terminal frame with animated cursor/scanline, crisp command pills, and animated flow diagram SVG for dev tools and CLIs.
4. **Editorial Color-Block Poster** — Bold graphic color-blocked masthead, chunky geometric typography, animated accent underlines/ribbons, and high-contrast asymmetrical sections.
5. **Isometric System Map** — Animated SVG node-and-edge architecture map (flowing dashed connectors, pulsing nodes, color-coded layers) leading into focused feature cards.
6. **Card Deck / Gallery Showcase** — Visual-first showcase cards with colorful accent borders, custom mini-SVG icons, subtle hover-style floating motion, and bold CTA dock.

## Motion Graphics Toolkit (GitHub-Safe SVG + Pure CSS)

Works natively inside standalone `.svg` files loaded via `<picture>` and inside offline HTML previews (zero JavaScript):

- **Animated multi-stop gradients** (`<linearGradient>` + `<animateTransform>` / `background-position` shimmer) for living headlines, borders, and horizon bands.
- **Kinetic geometry** (counter-rotating rounded frames, breathing hexagonal lattices, drifting voxels/stars/particles, morphing aurora orbs).
- **Flowing lines & dividers** (`stroke-dasharray` + `stroke-dashoffset` connectors, sweeping laser/light rails across bottom edges).
- **Tactile micro-motion** (blinking/waving mascots, steaming mugs, bouncing chat typing dots, pulsing status beacons, nudging arrows, breathing icon halos).
- **Crisp Light/Dark parity** — always author paired `-light.svg` and `-dark.svg` files with vivid, accessible contrast on both GitHub modes.

## Colorful Theme Families (Rotate Freely — Avoid Flat Gray Boxes)

- **Aurora Violet-Rose:** `#9333ea` / `#e11d74` / `#f59e0b` (light) · `#c084fc` / `#fb7185` / `#fcd34d` (dark)
- **Cyber Emerald-Cyan:** `#059669` / `#0891b2` / `#10b981` (light) · `#34d399` / `#22d3ee` / `#5eead4` (dark)
- **Sunset Coral-Indigo:** `#ea580c` / `#4f46e5` / `#ec4899` (light) · `#fb923c` / `#818cf8` / `#f472b6` (dark)
- **Glacier Cobalt-Mint:** `#0284c7` / `#2563eb` / `#10b981` (light) · `#38bdf8` / `#60a5fa` / `#34d399` (dark)
- **Electric Amber-Slate:** `#d97706` / `#0284c7` / `#0f172a` (light) · `#fbbf24` / `#38bdf8` / `#f8fafc` (dark)
- **Botanical Lime-Teal:** `#65a30d` / `#0f766e` / `#0d9488` (light) · `#a3e635` / `#2dd4bf` / `#5eead4` (dark)

## Helper Services & Uptime Guardrails

- **shields.io** — Consistent themed badges (`flat`, `flat-square`, or `for-the-badge`). Prefer self-hosted SVG pills when custom motion or guaranteed uptime matters.
- **tandpfun/skill-icons** — Colorful icon rows for tools genuinely used in a repo (keep cohesive and scoped; use custom inline SVG icons inside offline HTML previews).
- **anuraghazra/github-readme-stats** — Shared public instances frequently rate-limit or go down; warn the user and prefer self-hosted or scheduled GitHub Actions-generated SVGs committed to `./assets/`.

> **Uptime rule:** Whenever including a third-party dynamic SVG/stat widget, warn the user about rate-limiting/outages and offer a self-hosted animated SVG or GitHub Actions fallback.
