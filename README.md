# THE VOID — Cosmic Evolution v0.8.1

A dark, installable incremental simulation of cosmic evolution, from the primordial universe to speculative cosmic fates and a growing multiverse.

## Run locally
Open `index.html` in a browser. PWA installation and offline caching require HTTPS or localhost.

## Publish
The repository is configured for GitHub Pages. Keep all app files in the repository root. Pushes to `main` trigger a new Pages deployment.

## v0.8.1 — visible Cosmic Potential precision
- In standard notation, the main Cosmic Potential counter shows up to four decimal places (without unnecessary trailing zeroes) below 1 billion, so small manual fluctuation pulses are visible instead of being rounded away.
- Scientific, engineering and full number-notation preferences remain unchanged. The save format and game balance are unchanged.

## v0.8 — clearer progression and readable production bonuses
- Manual fluctuation pulses grant 12.5% of one second of current passive Cosmic Potential production. The 500 ms pulse interval caps sustained manual input at about +25% of passive production. Every accepted pulse reports the exact CP gained.
- The flat per-era upgrade counter has been replaced by graduated minimum levels across the four most recently unlocked cornerstone structures. The early foundations use higher investment targets (Quantum Fluctuations 10, Dark-matter halos 9, Baryon fields 8, primordial nucleosynthesis 7, molecular clouds 6); more expensive late-game structures use smaller minimums, down to their defining first level.
- A required Structure milestone is still shown separately from Development. When the same structure appears in both, its first required level is included in the Development target. Previously acquired levels count; the player never has to repeat purchases when changing eras.
- The Evolution panel explains the difference between Structure and Development, lists each cornerstone level target, and keeps mandatory scientific Research requirements distinct.
- Each era transition adds +2.5 percentage points to Cosmic Potential and all physical-resource production. The Evolution panel shows the cumulative linear bonus and calculates the exact extra amount per second attributable to era resonance for every active production stream.
- Existing development-milestone bonus (+1.5% per 10 total structure/research levels) and multiverse bonuses remain in place.

## v0.7 — Resonant progression foundations
- Era resonance was introduced at +2.5% per transition; development milestones were introduced at +1.5% per 10 structure/research upgrades.
- The cost-growth curves, Primordial Seed rewards, research ladders and multiverse resonance were rebalanced.
- Settings moved to the expanding top-right cogwheel, retaining number notation and guarded full reset.

## Save migration
- v0.7 progress and number-notation preferences migrate into v0.8 without losing the current universe, era, resources, structures, research or multiverse records.
- v0.6 and older supported save paths remain available through their existing migration logic.
- Settings remain separate from game progress and survive a full reset.
- Offline production remains capped at 2 hours by default, with 30 minutes added per Primordial Fluctuations multiverse level.

## Scientific framing
The shared chronology follows the hot Big Bang framework. Early-universe physics beyond tested regimes and all alternative cosmic endings are labelled according to their scientific status; the game does not present speculative fates as established predictions.

## Experimental status
v0.8 replaces the flat development counter with a structure-specific investment ladder. The thresholds are an initial balance pass and should be refined through playtesting, especially at the transition into the stellar era and later high-cost stages.
