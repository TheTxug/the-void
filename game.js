<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#030405">
  <meta name="description" content="THE VOID — an incremental journey from nothing to the first signal.">
  <title>THE VOID — Incremental Game</title>
  <link rel="manifest" href="manifest.json">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <header class="topbar">
      <div>
        <p class="eyebrow">A COSMIC IDLE EXPERIMENT</p>
        <h1>THE <span>VOID</span></h1>
        <p class="tagline">Nothing is stable. Everything is waiting.</p>
      </div>
      <div class="universe">UNIVERSE<strong id="cycle">#1</strong></div>
    </header>

    <section class="hero panel">
      <div class="hero-topline"><span class="eyebrow">PRIMARY RESOURCE</span><span class="system-state"><i></i> SYSTEM STABLE</span></div>
      <h2>MATTER</h2>
      <div class="resource-value" id="matter">0</div>
      <p class="subline"><span id="matterRate">0</span> matter / second</p>
      <button class="singularity" id="collect" aria-label="Generate matter"><span class="singularity-ring ring-one"></span><span class="singularity-ring ring-two"></span><span class="singularity-core"></span></button>
      <p class="tap-hint">TOUCH THE EVENT HORIZON · +<span id="clickPower">1</span> MATTER</p>
      <div class="progress-wrap">
        <div class="progress-label"><span id="milestoneLabel">NEXT MILESTONE · ENERGY SYSTEMS</span><span id="milestoneValue">0 / 2.5K</span></div>
        <div class="progress"><div id="milestoneBar"></div></div>
      </div>
    </section>

    <section class="resource-grid">
      <article class="panel resource-card"><div class="resource-heading"><span class="resource-dot energy-dot"></span><p class="eyebrow">SECONDARY RESOURCE</p></div><h3>ENERGY</h3><strong id="energy">0</strong><small><span id="energyRate">0</span> / sec</small></article>
      <article class="panel resource-card"><div class="resource-heading"><span class="resource-dot dark-dot"></span><p class="eyebrow">PERSISTENT RESOURCE</p></div><h3>DARK MATTER</h3><strong id="darkMatter">0</strong><small id="darkBonus">+0% production</small></article>
    </section>

    <nav class="tabs" aria-label="Game sections">
      <button class="tab active" data-tab="generators">Generators</button>
      <button class="tab" data-tab="energy" id="tab-energy">Energy <span class="tab-lock" id="lock-energy">2.5K</span></button>
      <button class="tab" data-tab="research" id="tab-research">Research <span class="tab-lock" id="lock-research">15K</span></button>
      <button class="tab" data-tab="beacon">The Beacon</button>
      <button class="tab" data-tab="collapse" id="tab-collapse">Collapse <span class="tab-lock" id="lock-collapse">25K</span></button>
      <button class="tab" data-tab="records">Records</button>
    </nav>

    <section class="panel tab-panel" id="panel-generators">
      <div class="section-heading"><div><p class="eyebrow">AUTOMATION NETWORK</p><h2>MATTER GENERATORS</h2></div><span class="pill" id="generatorCount">0 owned</span></div>
      <p class="description">Each machine draws matter from the dark. Their combined output resonates: the larger your network, the stronger your Research becomes.</p>
      <div class="synergy-strip"><span>NETWORK RESONANCE</span><strong id="networkBonus">+0%</strong><span id="networkCount">0 machines online</span></div>
      <div class="upgrade-list">
        <button class="upgrade" id="buyExtractor"><span><b>01 · Matter Extractor</b><small>Draws <em>1 Matter / sec</em> from local space.</small></span><strong><span id="extractorCost">10</span> M</strong></button>
        <button class="upgrade" id="buyHarvester"><span><b>02 · Void Harvester</b><small>Draws <em>8 Matter / sec</em>. Unlock at 1K lifetime Matter.</small></span><strong><span id="harvesterCost">120</span> M</strong></button>
        <button class="upgrade" id="buyReactor"><span><b>03 · Dark Reactor</b><small>Draws <em>80 Matter / sec</em>. Unlock at 10K lifetime Matter.</small></span><strong><span id="reactorCost">1.5K</span> M</strong></button>
        <button class="upgrade locked-upgrade" id="buyRiftEngine"><span><b>04 · Rift Engine <i class="lock-label" id="riftLock">LOCKED</i></b><small>Draws <em>900 Matter / sec</em> and a trace of Energy.</small></span><strong><span id="riftCost">35K</span> M</strong></button>
      </div>
      <p class="footnote" id="generatorSummary">0 extractors · 0 harvesters · 0 reactors · 0 rift engines</p>
    </section>

    <section class="panel tab-panel hidden" id="panel-energy">
      <div class="section-heading"><div><p class="eyebrow">POWER THE IMPOSSIBLE</p><h2>ENERGY SYSTEMS</h2></div><span class="pill" id="energyStatus">ONLINE</span></div>
      <p class="description">Matter can be compressed into Energy. Capacitors store the flow, while later technologies extract power directly from your production network.</p>
      <div class="conversion-card">
        <div><span class="eyebrow">MATTER CONVERSION</span><strong>250 M <span>→</span> 1 E</strong><small>Convert stored Matter into usable Energy.</small></div>
        <div class="conversion-actions"><button class="secondary-button" id="convertOne">+1 E</button><button class="secondary-button" id="convertTen">+10 E</button><button class="secondary-button" id="convertMax">MAX</button></div>
      </div>
      <div class="section-heading sub-heading"><div><p class="eyebrow">ENERGY PRODUCTION</p><h3>CAPACITOR BANKS</h3></div><span class="pill" id="capacitorCount">0 installed</span></div>
      <button class="upgrade" id="buyCapacitor"><span><b>Void Capacitor</b><small>Generates <em>0.08 Energy / sec</em>. Each bank also grants +10% Matter production.</small></span><strong><span id="capacitorCost">20</span> E</strong></button>
      <p class="footnote">Energy is no longer an idle exponential resource. It is generated by infrastructure and technology, and can be invested in your next layer of progress.</p>
    </section>

    <section class="panel tab-panel hidden" id="panel-research">
      <div class="section-heading"><div><p class="eyebrow">UNDERSTAND THE DARK</p><h2>RESEARCH</h2></div><span class="pill" id="researchStatus">AVAILABLE</span></div>
      <p class="description">Research upgrades are connected to your production network. More generators strengthen Resonance; Siphoning turns production into Energy; Rift Theory opens an entirely new generator tier.</p>
      <div class="upgrade-list research-list">
        <button class="upgrade" id="buyGravitation"><span><b>Gravitational Compression <i class="level-label" id="gravitationLevel">LV 0</i></b><small>Increases all Matter production by 20% per level.</small></span><strong><span id="gravitationCost">12</span> E</strong></button>
        <button class="upgrade" id="buyResonance"><span><b>Harmonic Resonance <i class="level-label" id="resonanceLevel">LV 0</i></b><small>Each owned generator adds +2% production per level.</small></span><strong><span id="resonanceCost">25</span> E</strong></button>
        <button class="upgrade" id="buySiphon"><span><b>Zero-Point Siphon <i class="level-label" id="siphonLevel">LV 0</i></b><small>Extracts Energy from your production flow. +0.004 E/sec per 100 Matter/sec, per level.</small></span><strong><span id="siphonCost">40</span> E</strong></button>
        <button class="upgrade" id="buyRiftTheory"><span><b>Rift Cartography <i class="level-label" id="riftTheoryLevel">NOT LEARNED</i></b><small>Reveals Rift Engines once your universe has produced 100K Matter.</small></span><strong>80 E</strong></button>
      </div>
    </section>

    <section class="panel tab-panel hidden" id="panel-beacon">
      <div class="section-heading"><div><p class="eyebrow">YOUR REASON TO KEEP GOING</p><h2>THE FIRST SIGNAL</h2></div><span class="pill" id="beaconProgress">0 / 4</span></div>
      <p class="description">Something is waiting beyond the event horizon. Build the Beacon, piece by piece, across multiple universes. Its progress survives every Collapse.</p>
      <div class="beacon-visual" id="beaconVisual"><div class="beacon-core"></div><div class="beacon-orbit orbit-a"></div><div class="beacon-orbit orbit-b"></div><span>NO SIGNAL DETECTED</span></div>
      <div class="phase-track" id="phaseTrack"><div class="phase-step"><i>01</i><span>Core</span></div><div class="phase-step"><i>02</i><span>Rift</span></div><div class="phase-step"><i>03</i><span>Beacon</span></div><div class="phase-step"><i>04</i><span>Signal</span></div></div>
      <div class="project-card">
        <div class="project-top"><div><span class="eyebrow" id="projectPhase">PHASE 01</span><h3 id="projectName">Stabilise the Core</h3></div><span class="project-state" id="projectState">INCOMPLETE</span></div>
        <p class="project-description" id="projectDescription">Anchor the singularity so it can hold a stable shape.</p>
        <div class="cost-list">
          <div class="cost-row"><span>Matter</span><strong id="projectMatter">100K</strong><span id="projectMatterHave">0 / 100K</span></div>
          <div class="cost-row"><span>Energy</span><strong id="projectEnergy">250</strong><span id="projectEnergyHave">0 / 250</span></div>
          <div class="cost-row"><span>Dark Matter</span><strong id="projectDark">2</strong><span id="projectDarkHave">0 / 2</span></div>
        </div>
        <button class="primary-button" id="buildBeacon" disabled>CONTRIBUTE RESOURCES</button>
      </div>
      <p class="footnote" id="beaconHint">Complete all four phases. The signal is the long-term objective of this universe.</p>
    </section>

    <section class="panel tab-panel hidden" id="panel-collapse">
      <div class="section-heading"><div><p class="eyebrow">RESET · ASCEND · RETURN</p><h2>UNIVERSAL COLLAPSE</h2></div><span class="pill" id="collapseStatus">LOCKED</span></div>
      <p class="description">Collapse this universe to compress its history into Dark Matter. Matter, Energy, generators and temporary Research reset. Dark Matter, permanent laws and Beacon progress remain.</p>
      <div class="gain-card"><span class="eyebrow">POTENTIAL DARK MATTER</span><strong id="collapseGain">0</strong><small>Based on Matter produced in this universe.</small></div>
      <button class="primary-button" id="collapseButton" disabled>COLLAPSE THIS UNIVERSE</button>
      <div class="section-heading sub-heading"><div><p class="eyebrow">PERMANENT LAWS</p><h3>MEMORIES OF THE VOID</h3></div><span class="pill" id="darkBank">0 available</span></div>
      <div class="upgrade-list">
        <button class="upgrade" id="buyGravityWell"><span><b>Gravity Well <i class="level-label" id="gravityWellLevel">LV 0</i></b><small>+25% Matter production per level. Permanent.</small></span><strong><span id="gravityWellCost">2</span> DM</strong></button>
        <button class="upgrade" id="buyEventHorizon"><span><b>Event Horizon <i class="level-label" id="eventHorizonLevel">LV 0</i></b><small>+1 manual Matter per click per level. Permanent.</small></span><strong><span id="eventHorizonCost">1</span> DM</strong></button>
        <button class="upgrade" id="buyDeepMemory"><span><b>Deep Memory <i class="level-label" id="deepMemoryLevel">LV 0</i></b><small>+2 hours of offline production per level, up to 24 hours.</small></span><strong><span id="deepMemoryCost">3</span> DM</strong></button>
      </div>
    </section>

    <section class="panel tab-panel hidden" id="panel-records">
      <p class="eyebrow">OBSERVATION LOG</p><h2>COSMIC RECORDS</h2>
      <div class="records-grid">
        <div><small>LIFETIME MATTER</small><b id="recordLifetime">0</b></div>
        <div><small>THIS UNIVERSE</small><b id="recordMatter">0</b></div>
        <div><small>MANUAL TAPS</small><b id="recordTaps">0</b></div>
        <div><small>COLLAPSES</small><b id="recordCollapses">0</b></div>
        <div><small>BEACON PHASE</small><b id="recordBeacon">0 / 4</b></div>
        <div><small>PLAY TIME</small><b id="recordTime">0s</b></div>
      </div>
      <h3 class="log-title">VOID LOG</h3><div class="log" id="log">The universe is silent.</div>
      <div class="record-actions"><button class="secondary-button" id="saveButton">SAVE NOW</button><button class="secondary-button" id="exportButton">EXPORT SAVE</button><button class="secondary-button danger" id="resetButton">RESET ALL DATA</button></div>
      <input type="file" id="importFile" accept="application/json" hidden>
      <button class="secondary-button import-button" id="importButton">IMPORT SAVE</button>
    </section>

    <footer><span>THE VOID · BUILD 0.3</span><span id="saveStatus">LOCAL SAVE ACTIVE</span><button id="installButton" class="install-button" hidden>INSTALL APP</button></footer>
  </main>
  <script src="game.js"></script>
</body>
</html>