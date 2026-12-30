# OMNIA — The Evolution of Everything v0.10.0

A dark, installable incremental simulation of everything: cosmic evolution, the emergence of structure, possible cosmic fates and a growing multiverse.

## Run locally
Open `index.html` in a browser. PWA installation and offline caching require HTTPS or localhost.

## Publish
The repository is configured for GitHub Pages. Keep all app files in the repository root. Pushes to `main` trigger a new Pages deployment.

## v0.10.0 — OMNIA, a complete economy rebalance and 18 cosmic portraits
- Rebranded THE VOID as OMNIA — The Evolution of Everything.
- Replaced the cumulative cosmic illustration with 18 distinct era-specific scenes, from primordial quantum fields and the quark–gluon plasma through stars, galaxies, planetary systems, remnants and the cosmological frontier.
- Rebalanced all 18 era transition costs and the costs of every Structure and Physics Research item.
- Structure costs and marginal output now use matching geometric growth curves. Each next level becomes more productive in step with its rising cost, keeping the marginal CP payback consistent at each level of the same structure.
- Reworked Cosmic Potential and physical-resource production so the new Structure curves feed baryons, dark matter, hydrogen, helium, stars, galaxies, metals, compact remnants, quasars, clusters and dark energy.
- Replaced fixed cornerstone targets with an 18-era schedule. Requirements increase from era to era, while previously purchased levels continue to count.
- Structure Milestones now count Structure levels only: every 10 purchased levels grants +1.5% to all production. The Structures panel shows the current bonus and progress towards the next milestone.
- Physics Research remains persistent across era transitions. The previous v0.9.x save keys are retained, so supported saves migrate in-place without discarding structures, resources, Research or Multiverse records.
- Service-worker cache and static assets are versioned for OMNIA v0.10.0.

## v0.9.2 — one live upgrade estimate
- Replaced the separate passive and recent-click ETA rows with one counter.
- The displayed estimate uses the current passive Cosmic Potential rate plus the fading contribution from recently accepted manual pulses. It updates as production changes and returns towards the passive estimate when clicking stops.
- Physical-resource bottlenecks continue to determine the ready time when they take longer than Cosmic Potential accumulation.
- No save schema, game balance, era progression or branding changes.

## v0.9.1 — save integrity, manual-aware ETAs and era display
- The Evolution header and cosmic atlas now use human-readable era numbering (01/18 through 18/18), matching the “eras reached” counter.
- Structure and Physics Research show a single live ETA based on current combined Cosmic Potential production. Recent accepted manual pulses contribute through an eight-second exponential decay, so the estimate adjusts while clicking and returns towards the passive rate when input stops.
- The existing v0.9 save key and data remain compatible. Each universe now receives a stable run identifier, completed Physics Research is merged monotonically from a valid save of that same universe, and the previous valid snapshot is retained as a safety copy.
- Loading checks the save structure before accepting it. If the main save is unreadable, the safety copy is tried. If neither is readable, automatic saving is paused rather than silently replacing the damaged data with a fresh game; the player can import a backup or deliberately use Full Reset.
- Service-worker caches are versioned for v0.9.1, the app assets use versioned URLs, and activation only deletes older caches belonging to THE VOID.
- Existing v0.9 progression and economy values are unchanged. Rebranding to OMNIA, per-era cosmic artwork and progressive cornerstone rebalance remain planned for v0.10.

## v0.9 — early-game balance, offline evolution and player guide
- Early-game rebalance focused on the first two stages: base Cosmic Potential production rises from 0.035 to 0.2/sec; Quantum Fluctuations begin at 15 CP; Dark-matter halos at 65 CP; Baryon fields at 70 CP; the first two transition costs are reduced to 100 and 300 CP; the early Development targets become 4/2/2 levels. Inflationary dynamics is reduced to 200 CP. Later-era costs and Development thresholds remain unchanged pending playtesting.
- Offline production uses the same production rates as online play, with a 24-hour cap. Efficiency declines linearly from 100% at departure to 0% at 24 hours; production is calculated by integrating the curve, giving 12 equivalent full-rate hours over a full 24-hour absence.
- Returning after at least 30 seconds away opens a detailed report with total absence, credited time, equivalent full-rate time, average efficiency, per-resource gains and any time beyond the cap.
- Hidden tabs pause foreground ticks and process the complete absence interval on return, avoiding the previous five-second catch-up ceiling. The same calculation applies when loading a saved game.
- Structures and Research show a live estimated ready time based on the current CP and physical-resource rates. The estimate uses the slowest remaining requirement and reports when production is unavailable or the purchase is already affordable.
- A progressive How to Play guide explains the main systems and reveals late-game chapters when their mechanics become available.
- Save data migrates from v0.8 and earlier supported versions. The v0.9 save schema remains compatible with existing progress; number notation settings are carried forward.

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
- v0.8, v0.7, v0.6 and older supported save paths remain available through migration into v0.9, preserving supported structures, research and Multiverse records.
- Number-notation settings are carried forward. Settings remain separate from game progress and survive a full reset.
- Offline production is now capped at 24 hours with linearly declining efficiency.

## Scientific framing
The shared chronology follows the hot Big Bang framework. Early-universe physics beyond tested regimes and all alternative cosmic endings are labelled according to their scientific status; the game does not present speculative fates as established predictions.

## Experimental status
v0.9 introduces an initial early-game balance pass. The first two stages must be tested from a fresh save, recording time to the first Structure, Stage 1 completion and Stage 2 completion. Do not rebalance later eras until the early-game pacing has been verified and enough playtime is available to assess the mid- and late-game economy.
