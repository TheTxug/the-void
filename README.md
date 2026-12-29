# THE VOID — Cosmic Evolution (prototype 0.5)

A dark, installable incremental game about the evolution of the universe, its structures and possible cosmic futures.

## Run locally
Open `index.html` in a browser. PWA installation and offline caching require HTTPS or localhost.

## Publish with GitHub Pages
Keep the app files in the repository root. The repository's Pages workflow deploys updates pushed to `main`.

## Core design
- The shared chronology follows the hot Big Bang framework: primordial particles, hadronisation, Big Bang nucleosynthesis, recombination and the cosmic microwave background, the Dark Ages, Cosmic Dawn, reionisation, galaxy assembly, stellar element production, compact remnants, supermassive black holes, the cosmic web, planetary systems and the present universe.
- The far future moves into increasingly model-dependent extrapolations: the late stellar era and the remnant / black-hole era.
- Cosmic Potential is an explicitly abstract game resource. It is not presented as a literal physical substance or as energy created from nothing.
- Baryons, dark matter, hydrogen, helium, heavy elements, stars, galaxies, neutron stars, black holes, quasars and clusters form the resource and structure progression.
- Structures are built from relevant precursor resources. Research improves processes and records the distinction between well-supported physics and hypotheses.

## Cosmic Fates
The first prestige route is the hypothetical Big Crunch. As more universes are completed, Primordial Seeds can be invested to investigate additional paths:
- Big Rip
- Heat Death / Big Freeze
- Big Bounce
- Vacuum Decay
- Ekpyrotic / Cyclic cosmology
- Conformal Cyclic Cosmology (CCC)
- Eternal Inflation / Bubble Universes

These routes are not presented as equally likely predictions. In particular, Eternal Inflation describes bubble-universe production rather than the simple terminal fate of one bubble; CCC connects successive aeons without requiring a conventional Big Crunch; a Big Bounce is a mechanism in some quantum-gravity models and is not implied by every Big Crunch. Many-Worlds is treated separately as a quantum interpretation / branching feature, not as a cosmic ending.

## Multiverse progression
Every completed fate creates another universe. The Multiverse Count increases the production rate in later universes. Primordial Seeds fund persistent changes to gravitational coupling, primordial fluctuations, baryon asymmetry, stellar efficiency and vacuum topology. Completing an Eternal Inflation route also leaves a multiverse branch imprint.

## Save data and migration
Progress is stored in browser local storage. Existing v0.4 and v0.3 saves are detected and migrated: previous Dark Matter, Collapse count and permanent upgrade levels are converted into Primordial Seeds, while a legacy record of lifetime Matter and Beacon progress is kept in the Archive. The old save is not deleted. Export a save from the Archive before clearing browser data or changing devices. Offline progression is capped at eight hours, with additional capacity from the Primordial Fluctuations meta-upgrade.

## Controls
Tap or hold the central cosmic core for manual Potential. Hold structure purchase cards to repeat purchases while resources remain. Research and multiverse upgrades are one-time purchases. Keyboard activation works with a single press.

## Scientific sources used for the initial framework
- NASA, *Overview of the Universe*: https://science.nasa.gov/universe/overview/
- NASA / Webb, *What Were the First Stars Like?*: https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-were-the-first-stars-like/
- ESA, *Cosmic Eras*: https://www.esa.int/ga/articles/about-us/directorates/science/cosmic-eras
- Review, *Cosmology using numerical relativity* (2025): https://link.springer.com/article/10.1007/s41114-025-00058-z
- Review, *Conformal cyclic cosmology* (2024): https://link.springer.com/article/10.1007/s10838-024-09678-5

## Experimental status
This is a prototype. Numerical costs, rates and the order in which discoveries unlock are game-design choices and will need balancing through playtesting. Scientific chronology and speculative scenarios are deliberately labelled separately.