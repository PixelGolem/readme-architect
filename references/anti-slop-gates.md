# Anti-Slop Gates

Evaluate every sample (Step 5) and final README (Step 7) against all 3 tiers. Also run `scripts/lint-readme.mjs` when Node is available.

## Tier 1 — Hard Floor (never ships)

Fail any item here → **block and fix immediately**.

- **Broken light/dark contrast:** Custom SVGs, banners, or badges become unreadable on GitHub Light or Dark mode, or lack `<picture>` `prefers-color-scheme` wrappers.
- **Invented facts, metrics, badges, or licenses:** Fake stars, download counts, coverage numbers, benchmarks, testimonials, unverifiable URLs, or unrequested `LICENSE` files / "don't forget to add a license" notes when no license is known.
- **Broken relative paths:** Local image/link paths (e.g. `./assets/demo.png`) that do not exist relative to the README.
- **Broken mobile layout:** Unescaped HTML tables, rigid pixel widths, or multi-column alignments that shatter on narrow viewports.
- **Dead placeholder claims:** Unreplaced `TODO`, `YOUR_USERNAME`, `<your-repo>`, `example.com`, or "coming soon" sections standing in for real content.

## Tier 2 — Reflex Gates (default AI tells to ban unless explicitly requested)

Flag and rewrite unless the user explicitly asks for the pattern:

- "Welcome to my profile! 👋" / "Hi there! I'm..." filler intros.
- Generic clone layout: stock wave SVG header + typing SVG + trophy row + streak card + snake graph stacked blindly.
- Plain, flat, static wireframes when the user expects a modern, colorful, animated README (bespoke theme colors, cohesive icons, and purposeful motion graphics are encouraged!).
- Rainbow mismatch badge walls (6+ clashing/unrelated badges crammed under the title).
- Emoji-bullet spam on every heading or list line (or 3+ consecutive emojis).
- Walls of prose without scannable hierarchy, bullets, tables, or code blocks.
- Vague buzzword taglines ("passionate developer who loves building scalable solutions", "fast, modern, powerful").
- Begging CTAs ("Don't forget to star ⭐", "Smash that follow button").

## Tier 3 — Finish Checks (craft polish)

Pass before delivering:

- **Cohesive visual system:** One deliberate theme palette, consistent icon/badge style, and matching Light/Dark animated SVGs (never mismatched random colors).
- **5-second hook:** Top screen looks vibrant, alive, and immediately communicates *what this is*, *who it is for*, and *why it matters*.
- **Whitespace rhythm:** Intentional breathing room across the full viewport width; balanced edge-to-edge composition instead of cramped center clumps.
- **Copy-paste install command:** Repos include one working install/run block copied directly from real project manifests.
- **Real media first:** Authentic screenshots, terminal recordings, or GIFs sit harmoniously alongside bespoke animated SVG visuals.
