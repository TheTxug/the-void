(()=>{"use strict";
const $=id=>document.getElementById(id);
const SAVE_KEY="the-void-save-v04",OLD_SAVE_KEY="the-void-save-v03",VERSION=4;
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const fmt=n=>{if(!Number.isFinite(n))return "∞";if(n<1000)return n.toFixed(n<10&&n%1!==0?2:0);const units=["K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc","Ud"];let i=-1;while(n>=1000&&i<units.length-1){n/=1000;i++}return n>=1000?n.toExponential(2):n.toFixed(2)+units[i]};
const fresh=()=>({version:VERSION,matter:0,energy:0,darkMatter:0,generators:{extractors:0,harvesters:0,reactors:0,furnaces:0,riftEngines:0,singularityAnchors:0},energyUpgrades:{capacitors:0,fluxCoils:0,vacuumBatteries:0,quantumConduits:0},beaconUpgrades:{resonantFrame:0,signalArray:0,horizonAmplifier:0},research:{gravitation:0,resonance:0,entanglement:0,siphon:0,vacuumFluctuation:0,riftCartography:0,matterInversion:0},permanent:{gravityWell:0,darkLens:0,eventHorizon:0,voidSeed:0,genesisSpark:0,darkResonance:0,deepMemory:0},totalMatter:0,lifetimeMatter:0,totalPulses:0,runPulses:0,lifetimeSeconds:0,runSeconds:0,collapses:0,universe:1,beaconStage:0,unlocks:{},seenTabs:{},seenOptions:{buyExtractor:true},log:["The universe is silent.","A singularity stirs in the dark."]});
let state=fresh(),lastTick=Date.now(),dirty=false,installPrompt=null,toastTimer=null;
const activeHolds=new Set();
const generatorDefs={
 extractors:{cost:()=>25*Math.pow(1.18,state.generators.extractors),base:.25},
 harvesters:{cost:()=>400*Math.pow(1.20,state.generators.harvesters),base:3},
 reactors:{cost:()=>7000*Math.pow(1.22,state.generators.reactors),base:18},
 furnaces:{cost:()=>150000*Math.pow(1.24,state.generators.furnaces),base:110},
 riftEngines:{cost:()=>4000000*Math.pow(1.26,state.generators.riftEngines),base:700},
 singularityAnchors:{cost:()=>120000000*Math.pow(1.28,state.generators.singularityAnchors),base:4500}
};
const energyDefs={
 capacitors:{cost:()=>25*Math.pow(1.45,state.energyUpgrades.capacitors),rate:.015,boost:.02},
 fluxCoils:{cost:()=>250*Math.pow(1.60,state.energyUpgrades.fluxCoils),rate:.045,boost:.08},
 vacuumBatteries:{cost:()=>1200*Math.pow(1.72,state.energyUpgrades.vacuumBatteries),rate:.12,boost:.15},
 quantumConduits:{cost:()=>6000*Math.pow(2.0,state.energyUpgrades.quantumConduits),rate:.35,boost:.25}
};
const beaconUpgradeDefs={
 resonantFrame:{matter:()=>400000*Math.pow(1.9,state.beaconUpgrades.resonantFrame),energy:()=>2000*Math.pow(1.9,state.beaconUpgrades.resonantFrame)},
 signalArray:{matter:()=>1500000*Math.pow(2.0,state.beaconUpgrades.signalArray),energy:()=>8000*Math.pow(2.0,state.beaconUpgrades.signalArray)},
 horizonAmplifier:{matter:()=>5000000*Math.pow(2.1,state.beaconUpgrades.horizonAmplifier),energy:()=>25000*Math.pow(2.1,state.beaconUpgrades.horizonAmplifier)}
};
const researchDefs={
 gravitation:{cost:()=>80*Math.pow(1.75,state.research.gravitation)},
 resonance:{cost:()=>180*Math.pow(1.9,state.research.resonance)},
 entanglement:{cost:()=>500*Math.pow(2.05,state.research.entanglement)},
 siphon:{cost:()=>300*Math.pow(2.0,state.research.siphon)},
 vacuumFluctuation:{cost:()=>1800*Math.pow(2.2,state.research.vacuumFluctuation)},
 matterInversion:{cost:()=>20000*Math.pow(2.35,state.research.matterInversion)}
};
const permanentDefs={
 gravityWell:{cost:()=>Math.ceil(1*Math.pow(1.8,state.permanent.gravityWell))},
 darkLens:{cost:()=>Math.ceil(2*Math.pow(1.9,state.permanent.darkLens))},
 eventHorizon:{cost:()=>Math.ceil(1*Math.pow(1.75,state.permanent.eventHorizon))},
 voidSeed:{cost:()=>Math.ceil(3*Math.pow(2.1,state.permanent.voidSeed))},
 genesisSpark:{cost:()=>Math.ceil(4*Math.pow(2.1,state.permanent.genesisSpark))},
 darkResonance:{cost:()=>Math.ceil(6*Math.pow(2.2,state.permanent.darkResonance))},
 deepMemory:{cost:()=>Math.ceil(3*Math.pow(2,state.permanent.deepMemory))}
};
const beaconStages=[
 {name:"Stabilise the Core",description:"Anchor the singularity so it can hold a stable shape.",matter:1500000,energy:2000,dark:2},
 {name:"Chart the Rift",description:"Map the fracture beyond the event horizon. Its geometry will hold the Beacon's frame.",matter:10000000,energy:10000,dark:8},
 {name:"Assemble the Beacon",description:"Build a structure large enough to pierce the dark. All six generator tiers must work in harmony.",matter:50000000,energy:50000,dark:30},
 {name:"Transmit the First Signal",description:"Feed the Beacon one final surge. Find out what has been waiting beyond the Void.",matter:250000000,energy:250000,dark:90}
];
const unlockDefs=[
 ["harvesters",()=>state.totalMatter>=5000,"Void Harvester blueprint unlocked"],
 ["energyTab",()=>state.totalMatter>=25000||(state.permanent.genesisSpark>0&&state.universe>1),"Energy Systems unlocked"],
 ["reactors",()=>state.totalMatter>=50000,"Dark Reactor blueprint unlocked"],
 ["researchTab",()=>state.totalMatter>=250000,"Research archive unlocked"],
 ["resonance",()=>state.totalMatter>=500000,"Harmonic Resonance research discovered"],
 ["furnaces",()=>state.totalMatter>=500000,"Void Furnace blueprint unlocked"],
 ["collapseTab",()=>state.totalMatter>=1000000||state.collapses>0||state.darkMatter>0,"Universal Collapse unlocked"],
 ["entanglement",()=>state.totalMatter>=1000000,"Particle Entanglement research discovered"],
 ["fluxCoils",()=>state.totalMatter>=2500000,"Flux Induction Coil blueprint unlocked"],
 ["siphon",()=>state.totalMatter>=2500000,"Zero-Point Siphon research discovered"],
 ["beaconTab",()=>state.totalMatter>=5000000,"The Beacon project has been discovered"],
 ["vacuumBatteries",()=>state.totalMatter>=7000000,"Vacuum Battery blueprint unlocked"],
 ["vacuumFluctuation",()=>state.totalMatter>=8000000,"Vacuum Fluctuations research discovered"],
 ["riftCartography",()=>state.totalMatter>=10000000,"Rift Cartography research discovered"],
 ["riftEngines",()=>state.research.riftCartography>=1&&state.totalMatter>=15000000,"Rift Engine blueprint unlocked"],
 ["quantumConduits",()=>state.totalMatter>=20000000,"Quantum Conduit blueprint unlocked"],
 ["matterInversion",()=>state.totalMatter>=25000000,"Matter Inversion research discovered"],
 ["singularityAnchors",()=>state.research.matterInversion>=1&&state.totalMatter>=50000000,"Singularity Anchor blueprint unlocked"]
];
const tabUnlocks={energy:"energyTab",research:"researchTab",beacon:"beaconTab",collapse:"collapseTab"};
const rowUnlocks={
 buyHarvester:"harvesters",buyReactor:"reactors",buyFurnace:"furnaces",buyRiftEngine:"riftEngines",buySingularityAnchor:"singularityAnchors",
 buyFluxCoil:"fluxCoils",buyVacuumBattery:"vacuumBatteries",buyQuantumConduit:"quantumConduits",
 buyResonance:"resonance",buyEntanglement:"entanglement",buySiphon:"siphon",buyVacuumFluctuation:"vacuumFluctuation",buyRiftCartography:"riftCartography",buyMatterInversion:"matterInversion"
};
function generatorCount(){return Object.values(state.generators).reduce((a,b)=>a+b,0)}
function tierCount(){return Object.values(state.generators).filter(n=>n>0).length}
function production(){
 const g=state.generators;
 const base=g.extractors*.25*(1+g.harvesters*.01)+g.harvesters*3*(1+g.reactors*.015)+g.reactors*18*(1+g.furnaces*.02)+g.furnaces*110*(1+g.riftEngines*.025)+g.riftEngines*700+g.singularityAnchors*4500;
 const permanent=1+state.permanent.gravityWell*.12+state.permanent.darkLens*.06+state.permanent.darkResonance*generatorCount()*.015;
 const temporary=1+state.research.gravitation*.12+state.research.resonance*generatorCount()*.012+state.research.entanglement*tierCount()*.025+state.research.vacuumFluctuation*.05;
 const infrastructure=1+state.energyUpgrades.capacitors*.02+state.energyUpgrades.fluxCoils*.08+state.energyUpgrades.vacuumBatteries*.15+state.energyUpgrades.quantumConduits*.25+state.beaconUpgrades.resonantFrame*.06+state.beaconUpgrades.horizonAmplifier*.12;
 return base*permanent*temporary*infrastructure;
}
function energyRate(){return state.energyUpgrades.capacitors*.015+state.energyUpgrades.fluxCoils*.045+state.energyUpgrades.vacuumBatteries*.12+state.energyUpgrades.quantumConduits*.35+production()*state.research.siphon*.000004+state.generators.riftEngines*.015+production()*state.research.matterInversion*.0000008+state.research.vacuumFluctuation*.02+state.beaconUpgrades.signalArray*.08}
function clickPower(){const multiplier=1+state.permanent.gravityWell*.12+state.permanent.darkLens*.06+state.research.gravitation*.12;return Math.max(1,Math.floor((1+state.permanent.eventHorizon)*multiplier))}
function prestigeGain(){return Math.floor(Math.sqrt(state.totalMatter/1000000))}
function addLog(line){state.log.unshift(line);state.log=state.log.slice(0,10);dirty=true}
const toastQueue=[];
function showNextToast(){const el=$("toast");if(!el)return;if(!toastQueue.length){el.hidden=true;toastTimer=null;return}const item=toastQueue.shift();el.textContent=item.message;el.hidden=false;el.classList.toggle("unlock-toast",item.isUnlock);toastTimer=setTimeout(()=>{toastTimer=null;showNextToast()},2400)}
function notify(message,isUnlock=true){toastQueue.push({message,isUnlock});if(!toastTimer)showNextToast()}
function updateUnlocks(announce=true){for(const [key,test,message] of unlockDefs){if(!state.unlocks[key]&&test()){state.unlocks[key]=true;dirty=true;if(announce){addLog(message+".");notify(message,true)}}}}
function addMatter(amount){if(!Number.isFinite(amount)||amount<=0)return;state.matter+=amount;state.totalMatter+=amount;state.lifetimeMatter+=amount;dirty=true;updateUnlocks(true)}
function migrate(old){
 const s=fresh();if(!old||typeof old!=="object")return s;
 s.matter=Math.max(0,Number(old.matter)||0);s.energy=Math.max(0,Number(old.energy)||0);s.darkMatter=Math.max(0,Number(old.darkMatter)||0);
 const oldG=old.generators||old;s.generators={...s.generators};for(const key of Object.keys(s.generators))s.generators[key]=Math.max(0,Math.floor(Number(oldG[key])||0));
 const oldE=old.energyUpgrades||old;s.energyUpgrades.capacitors=Math.max(0,Math.floor(Number(oldE.capacitors??old.cores)||0));for(const key of ["fluxCoils","vacuumBatteries","quantumConduits"])s.energyUpgrades[key]=Math.max(0,Math.floor(Number(oldE[key])||0));
 const oldB=old.beaconUpgrades||{};for(const key of Object.keys(s.beaconUpgrades))s.beaconUpgrades[key]=Math.max(0,Math.floor(Number(oldB[key])||0));
 const oldR=old.research||{};for(const key of Object.keys(s.research))s.research[key]=Math.max(0,Math.floor(Number(oldR[key])||0));if(oldR.efficiency)s.research.gravitation=Math.max(s.research.gravitation,Math.floor(Number(oldR.efficiency)||0));s.research.riftCartography=Math.max(s.research.riftCartography,Math.floor(Number(oldR.riftTheory)||0));
 const oldP=old.permanent||{};for(const key of Object.keys(s.permanent))s.permanent[key]=Math.max(0,Math.floor(Number(oldP[key])||0));
 s.totalMatter=Math.max(0,Number(old.totalMatter)||0);s.lifetimeMatter=Math.max(s.totalMatter,Number(old.lifetimeMatter)||0);s.totalPulses=Math.max(0,Number(old.totalPulses??old.taps)||0);s.runPulses=Math.max(0,Number(old.runPulses??old.taps)||0);s.lifetimeSeconds=Math.max(0,Number(old.lifetimeSeconds??old.seconds)||0);s.runSeconds=Math.max(0,Number(old.runSeconds??old.seconds)||0);s.collapses=Math.max(0,Number(old.collapses)||0);s.universe=Math.max(1,Number(old.universe)||1);s.beaconStage=clamp(Math.floor(Number(old.beaconStage)||0),0,4);s.log=Array.isArray(old.log)?old.log.slice(0,10):s.log;
 s.unlocks=old.unlocks&&typeof old.unlocks==="object"?{...old.unlocks}:{};s.seenTabs=old.seenTabs&&typeof old.seenTabs==="object"?{...old.seenTabs}:{};s.seenOptions=old.seenOptions&&typeof old.seenOptions==="object"?{...old.seenOptions}:{};
 return s;
}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({state,savedAt:Date.now()}));$("saveStatus").textContent="PROGRESS SAVED";dirty=false}catch(error){$("saveStatus").textContent="SAVE UNAVAILABLE"}}
function load(){try{let raw=localStorage.getItem(SAVE_KEY),legacy=false;if(!raw){raw=localStorage.getItem(OLD_SAVE_KEY);legacy=!!raw}if(!raw)return;const data=JSON.parse(raw);state=migrate(data.state||data);updateUnlocks(false);const cap=8*3600+state.permanent.deepMemory*2*3600;const elapsed=Math.min(Math.max(0,(Date.now()-(Number(data.savedAt)||Date.now()))/1000),cap);if(elapsed>0){const matterGain=production()*elapsed,energyGain=energyRate()*elapsed;addMatter(matterGain);state.energy+=energyGain;state.runSeconds+=elapsed;state.lifetimeSeconds+=elapsed;if(matterGain>0||energyGain>0)addLog("While you were away: +"+fmt(matterGain)+" Matter · +"+fmt(energyGain)+" Energy.")}if(legacy){addLog("Previous universe data migrated to v0.4. Current progress has been preserved.");save()}}catch(error){state=fresh()}}
function markOptionSeen(key){if(!key)return;state.seenOptions[key]=true;dirty=true}
function markTabSeen(name){state.seenTabs[name]=true;dirty=true}
function buyGenerator(key){const cost=generatorDefs[key].cost();if(state.matter+1e-8<cost)return;state.matter-=cost;state.generators[key]++;const seenId={extractors:"buyExtractor",harvesters:"buyHarvester",reactors:"buyReactor",furnaces:"buyFurnace",riftEngines:"buyRiftEngine",singularityAnchors:"buySingularityAnchor"}[key];markOptionSeen(seenId);addLog(({extractors:"Matter Extractor",harvesters:"Void Harvester",reactors:"Dark Reactor",furnaces:"Void Furnace",riftEngines:"Rift Engine",singularityAnchors:"Singularity Anchor"})[key]+" brought online.");render()}
function buyEnergy(key){const cost=energyDefs[key].cost();if(state.energy+1e-8<cost)return;state.energy-=cost;state.energyUpgrades[key]++;const seenId={capacitors:"buyCapacitor",fluxCoils:"buyFluxCoil",vacuumBatteries:"buyVacuumBattery",quantumConduits:"buyQuantumConduit"}[key];markOptionSeen(seenId);addLog(({capacitors:"Void Capacitor",fluxCoils:"Flux Induction Coil",vacuumBatteries:"Vacuum Battery",quantumConduits:"Quantum Conduit"})[key]+" connected.");render()}
function buyBeaconUpgrade(key){const def=beaconUpgradeDefs[key];if(!def||state.matter+1e-8<def.matter()||state.energy+1e-8<def.energy())return;state.matter-=def.matter();state.energy-=def.energy();state.beaconUpgrades[key]++;markOptionSeen("buy"+key.charAt(0).toUpperCase()+key.slice(1));addLog(({resonantFrame:"Resonant Frame",signalArray:"Signal Array",horizonAmplifier:"Horizon Amplifier"})[key]+" upgraded.");render()}
function buyResearch(key){if(key==="riftCartography"){if(state.research.riftCartography||state.energy<5000)return;state.energy-=5000;state.research.riftCartography=1;markOptionSeen("buyRiftCartography");addLog("Rift Cartography complete. A new generator tier has been mapped.");updateUnlocks(true);render();return}const cost=researchDefs[key].cost();if(state.energy+1e-8<cost)return;state.energy-=cost;state.research[key]++;markOptionSeen("buy"+key.charAt(0).toUpperCase()+key.slice(1));addLog(({gravitation:"Gravitational Compression",resonance:"Harmonic Resonance",entanglement:"Particle Entanglement",siphon:"Zero-Point Siphon",vacuumFluctuation:"Vacuum Fluctuations",matterInversion:"Matter Inversion"})[key]+" research advanced.");updateUnlocks(true);render()}
function permanentCost(key){return permanentDefs[key].cost()}
function buyPermanent(key){const cost=permanentCost(key);if(state.darkMatter<cost)return;if(key==="deepMemory"&&state.permanent.deepMemory>=8)return;state.darkMatter-=cost;state.permanent[key]++;markOptionSeen("buy"+key.charAt(0).toUpperCase()+key.slice(1));addLog(({gravityWell:"Gravity Well",darkLens:"Dark Lens",eventHorizon:"Event Horizon",voidSeed:"Void Seed",genesisSpark:"Genesis Spark",darkResonance:"Dark Resonance",deepMemory:"Deep Memory"})[key]+" permanently strengthened.");updateUnlocks(true);render();save()}
function convertEnergy(amount){const energy=Math.min(amount,Math.floor(state.matter/1500));if(energy<=0)return;state.matter-=energy*1500;state.energy+=energy;addLog("Compressed "+fmt(energy*1500)+" Matter into "+fmt(energy)+" Energy.");render()}
function beaconContribution(){const stage=beaconStages[state.beaconStage];if(!stage)return;if(state.matter<stage.matter||state.energy<stage.energy||state.darkMatter<stage.dark)return;state.matter-=stage.matter;state.energy-=stage.energy;state.darkMatter-=stage.dark;state.beaconStage++;addLog("Beacon phase completed: "+stage.name+".");if(state.beaconStage===4){addLog("THE FIRST SIGNAL HAS BEEN TRANSMITTED. Something answered.");notify("THE FIRST SIGNAL HAS BEEN TRANSMITTED.",true)}markOptionSeen("buildBeacon");render();save()}
function resetUniverse(){
 const gain=prestigeGain();if(gain<1)return;
 const message="Collapse resets this entire universe: Matter, Energy, all generators, Energy infrastructure, Research, Beacon construction and every current-run unlock. Only your Dark Matter balance and upgrades purchased with Dark Matter survive. Gain "+fmt(gain)+" Dark Matter and continue?";
 if(!confirm(message))return;
 state.darkMatter+=gain;state.collapses++;state.universe++;
 const permanent={...state.permanent},log=state.log.slice();
 const next=fresh();next.darkMatter=state.darkMatter;next.collapses=state.collapses;next.universe=state.universe;next.lifetimeMatter=state.lifetimeMatter;next.totalPulses=state.totalPulses;next.lifetimeSeconds=state.lifetimeSeconds;next.permanent=permanent;next.log=log;
 next.matter=permanent.voidSeed*1000;next.energy=permanent.genesisSpark*2;
 next.log.unshift("Universe collapsed. +"+fmt(gain)+" Dark Matter condensed from its remains.");next.log=next.log.slice(0,10);next.seenTabs.collapse=true;state=next;updateUnlocks(false);openTab("generators");render();save();notify("Universe reset. Only Dark Matter and its permanent laws remain.",true)
}
function setRowVisible(id,visible){const el=$(id);if(el)el.hidden=!visible}
function applyRowUnlocks(){for(const [id,key] of Object.entries(rowUnlocks)){const visible=!!state.unlocks[key];setRowVisible(id,visible);const el=$(id);if(el){el.classList.toggle("new-option",visible&&!state.seenOptions[id]);el.classList.toggle("locked-upgrade",false)}}
 for(const id of ["buyExtractor","buyCapacitor","buyGravitation","buyGravityWell","buyDarkLens","buyEventHorizon","buyVoidSeed","buyGenesisSpark","buyDarkResonance","buyDeepMemory"]){const el=$(id);if(el){el.classList.toggle("new-option",!state.seenOptions[id]);}}
 setRowVisible("buyCapacitor",!!state.unlocks.energyTab);setRowVisible("buyGravitation",!!state.unlocks.researchTab);
}
function openTab(name){const key=tabUnlocks[name];if(key&&!state.unlocks[key])return;const button=document.querySelector('.tab[data-tab="'+name+'"]');if(!button||button.hidden)return;document.querySelectorAll(".tab").forEach(item=>item.classList.toggle("active",item===button));["generators","energy","research","beacon","collapse","records"].forEach(tab=>$('panel-'+tab).classList.toggle("hidden",tab!==name));if(tabUnlocks[name]){markTabSeen(name);const badge=$("new-"+name);if(badge)badge.hidden=true;}renderHighlights()}
function renderHighlights(){for(const [tab,key] of Object.entries(tabUnlocks)){const badge=$("new-"+tab);if(badge)badge.hidden=!state.unlocks[key]||!!state.seenTabs[tab];const button=$("tab-"+tab);if(button)button.hidden=!state.unlocks[key];}}
function directive(){let title="Stabilise the universe",text="Gather Matter to unlock the systems needed to build the Beacon and transmit the First Signal.",label="NEXT: ENERGY SYSTEMS",target=25000,step="STAGE 01",foot="Long-term objective: construct the Beacon. Collapse resets this universe; only Dark Matter and its permanent upgrades survive.",progress=state.totalMatter;
 if(!state.unlocks.energyTab){target=25000;label="NEXT: ENERGY SYSTEMS";title="Find a source of power";text="Build your first generator network. At 25,000 Matter produced in this universe, Energy Systems become available.";step="STAGE 01"}
 else if(!state.unlocks.researchTab){target=250000;label="NEXT: RESEARCH ARCHIVE";title="Expand the production network";text="Add Harvesters and Reactors, then reach 250,000 Matter in this universe to unlock Research.";step="STAGE 02"}
 else if(!state.unlocks.collapseTab){target=1000000;label="NEXT: UNIVERSAL COLLAPSE";title="Push the universe to its limit";text="Research and Energy infrastructure amplify production. Reach 1,000,000 Matter to unlock Collapse and earn your first Dark Matter.";step="STAGE 03"}
 else if(!state.unlocks.beaconTab){target=5000000;label="NEXT: BEACON PROJECT";title=state.collapses===0?"Prepare for the first Collapse":"Strengthen this universe";text=state.collapses===0?"Collapse is available. Earn Dark Matter, buy permanent laws, and build a stronger universe. The Beacon blueprint appears at 5,000,000 Matter.":"Your permanent Dark Matter laws survive every Collapse. Grow this universe to 5,000,000 Matter to reveal the Beacon project.";step=state.collapses===0?"STAGE 04":"META-PROGRESSION";progress=state.totalMatter}
 else if(state.beaconStage<4){const stage=beaconStages[state.beaconStage];title=stage.name;text=stage.description;label="BEACON CONSTRUCTION · MATTER REQUIREMENT";target=stage.matter;progress=state.matter;step="BEACON · PHASE 0"+(state.beaconStage+1);foot="Required now: "+fmt(stage.matter)+" Matter · "+fmt(stage.energy)+" Energy · "+fmt(stage.dark)+" Dark Matter. Do not Collapse before completing the Beacon."}
 else {title="The First Signal";text="The Beacon is transmitting. Something has answered from beyond the event horizon.";label="PRIMARY DIRECTIVE COMPLETE";target=1;progress=1;step="SIGNAL RECEIVED";foot="The first objective is complete. Further universes and permanent upgrades remain available."}
 $("directiveTitle").textContent=title;$("directiveText").textContent=text;$("directiveLabel").textContent=label;$("directiveStep").textContent=step;$("directiveFoot").textContent=foot;$("directiveValue").textContent=fmt(Math.min(progress,target))+" / "+fmt(target);$("directiveBar").style.width=(target?clamp(progress/target*100,0,100):100)+"%";
}
function render(){
 const prod=production(),eRate=energyRate(),owned=generatorCount(),g=state.generators,e=state.energyUpgrades,r=state.research,p=state.permanent;
 $("secondaryResources").hidden=!state.unlocks.energyTab&&!state.unlocks.collapseTab&&state.darkMatter<=0;$("energyResourceCard").hidden=!state.unlocks.energyTab;$("darkResourceCard").hidden=!state.unlocks.collapseTab&&state.darkMatter<=0;
 $("matter").textContent=fmt(state.matter);$("matterRate").textContent=fmt(prod);$("energy").textContent=fmt(state.energy);$("energyRate").textContent=fmt(eRate);$("darkMatter").textContent=fmt(state.darkMatter);$("darkBonus").textContent="Permanent laws: +"+fmt((p.gravityWell*.12+p.darkLens*.06+p.darkResonance*owned*.015)*100)+"%";$("cycle").textContent="#"+state.universe;$("clickPower").textContent=fmt(clickPower());
 for(const [key,def] of Object.entries(generatorDefs)){const meta={extractors:["extractorCost","buyExtractor"],harvesters:["harvesterCost","buyHarvester"],reactors:["reactorCost","buyReactor"],furnaces:["furnaceCost","buyFurnace"],riftEngines:["riftCost","buyRiftEngine"],singularityAnchors:["anchorCost","buySingularityAnchor"]}[key];$(meta[0]).textContent=fmt(def.cost());$(meta[1]).disabled=state.matter+1e-8<def.cost()}
 $("generatorCount").textContent=owned+" owned";$("generatorSummary").textContent=g.extractors+" extractors · "+g.harvesters+" harvesters · "+g.reactors+" reactors · "+g.furnaces+" furnaces · "+g.riftEngines+" rift engines · "+g.singularityAnchors+" anchors";$("networkBonus").textContent="+"+fmt((r.resonance*owned*.012+r.entanglement*tierCount()*.025)*100)+"%";$("networkCount").textContent=owned+" machines online";
 $("energyInfrastructure").textContent=Object.values(e).reduce((a,b)=>a+b,0)+" installed";
 for(const [key,def] of Object.entries(energyDefs)){const id={capacitors:"Capacitor",fluxCoils:"FluxCoil",vacuumBatteries:"VacuumBattery",quantumConduits:"QuantumConduit"}[key];$(id.charAt(0).toLowerCase()+id.slice(1)+"Cost").textContent=fmt(def.cost());$("buy"+id).disabled=state.energy+1e-8<def.cost()}
 $("gravitationLevel").textContent="LV "+r.gravitation;$("resonanceLevel").textContent="LV "+r.resonance;$("entanglementLevel").textContent="LV "+r.entanglement;$("siphonLevel").textContent="LV "+r.siphon;$("vacuumFluctuationLevel").textContent="LV "+r.vacuumFluctuation;$("riftCartographyLevel").textContent=r.riftCartography?"LEARNED":"NOT LEARNED";$("matterInversionLevel").textContent="LV "+r.matterInversion;
 for(const key of Object.keys(researchDefs)){$(key.charAt(0).toLowerCase()+key.slice(1)+"Cost").textContent=fmt(researchDefs[key].cost());$("buy"+key.charAt(0).toUpperCase()+key.slice(1)).disabled=state.energy+1e-8<researchDefs[key].cost()}
 $("buyRiftCartography").disabled=state.research.riftCartography>0||state.energy<5000;
 $("gravityWellLevel").textContent="LV "+p.gravityWell;$("darkLensLevel").textContent="LV "+p.darkLens;$("eventHorizonLevel").textContent="LV "+p.eventHorizon;$("voidSeedLevel").textContent="LV "+p.voidSeed;$("genesisSparkLevel").textContent="LV "+p.genesisSpark;$("darkResonanceLevel").textContent="LV "+p.darkResonance;$("deepMemoryLevel").textContent="LV "+p.deepMemory;
 for(const key of Object.keys(permanentDefs)){$(key.charAt(0).toLowerCase()+key.slice(1)+"Cost").textContent=fmt(permanentCost(key));$("buy"+key.charAt(0).toUpperCase()+key.slice(1)).disabled=state.darkMatter<permanentCost(key)||(key==="deepMemory"&&p.deepMemory>=8)}
 const stage=beaconStages[state.beaconStage];$("beaconProgress").textContent=state.beaconStage+" / 4";$("recordBeacon").textContent=state.beaconStage+" / 4";
 if(stage){$("projectPhase").textContent="PHASE 0"+(state.beaconStage+1);$("projectName").textContent=stage.name;$("projectDescription").textContent=stage.description;$("projectState").textContent="INCOMPLETE";$("projectMatter").textContent=fmt(stage.matter);$("projectEnergy").textContent=fmt(stage.energy);$("projectDark").textContent=fmt(stage.dark);$("projectMatterHave").textContent=fmt(state.matter)+" / "+fmt(stage.matter);$("projectEnergyHave").textContent=fmt(state.energy)+" / "+fmt(stage.energy);$("projectDarkHave").textContent=fmt(state.darkMatter)+" / "+fmt(stage.dark);$("buildBeacon").disabled=state.matter<stage.matter||state.energy<stage.energy||state.darkMatter<stage.dark;$("buildBeacon").textContent="CONTRIBUTE RESOURCES"}else{$("projectPhase").textContent="ALL PHASES COMPLETE";$("projectName").textContent="The First Signal";$("projectDescription").textContent="The Beacon is awake. A signal has crossed the dark — and something has answered.";$("projectState").textContent="SIGNAL RECEIVED";for(const id of ["projectMatter","projectEnergy","projectDark"])$(id).textContent="—";for(const id of ["projectMatterHave","projectEnergyHave","projectDarkHave"])$(id).textContent="COMPLETE";$("buildBeacon").disabled=true;$("buildBeacon").textContent="SIGNAL TRANSMITTED"}
 $("beaconSystems").textContent=Object.values(state.beaconUpgrades).reduce((a,b)=>a+b,0)+" installed";
 for(const [key,def] of Object.entries(beaconUpgradeDefs)){const title=key.charAt(0).toUpperCase()+key.slice(1);$(key+"Level").textContent="LV "+state.beaconUpgrades[key];$(key+"MatterCost").textContent=fmt(def.matter());$(key+"EnergyCost").textContent=fmt(def.energy());$("buy"+title).disabled=state.matter+1e-8<def.matter()||state.energy+1e-8<def.energy();$("buy"+title).classList.toggle("new-option",!state.seenOptions["buy"+title]);}
 $("beaconVisual").classList.toggle("signal-active",state.beaconStage>=4);$("beaconVisual").querySelector("span").textContent=state.beaconStage>=4?"SIGNAL DETECTED · RESPONSE RECEIVED":"SIGNAL NOT YET DETECTED";document.querySelectorAll(".phase-step").forEach((item,index)=>{item.classList.toggle("done",index<state.beaconStage);item.classList.toggle("current",index===state.beaconStage&&state.beaconStage<4)});
 const gain=prestigeGain();$("collapseGain").textContent=fmt(gain);$("collapseButton").disabled=gain<1;$("collapseStatus").textContent="AVAILABLE";$("darkBank").textContent=fmt(state.darkMatter)+" available";
 $("recordLifetime").textContent=fmt(state.lifetimeMatter);$("recordMatter").textContent=fmt(state.totalMatter);$("recordTaps").textContent=fmt(state.totalPulses);$("recordCollapses").textContent=state.collapses;$("recordTime").textContent=fmt(state.lifetimeSeconds)+"s";$("log").innerHTML=state.log.map(line=>"› "+escapeHtml(line)).join("<br>");
 applyRowUnlocks();renderHighlights();directive();
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function bindHold(id,action,optionKey=null,delay=330,repeat=125){const button=$(id);if(!button)return;let firstTimer=null,repeatTimer=null,pointer=null;const stop=()=>{clearTimeout(firstTimer);clearInterval(repeatTimer);firstTimer=repeatTimer=null;pointer=null;button.classList.remove("holding");activeHolds.delete(stop)};const run=()=>{if(button.disabled){stop();return}if(optionKey)markOptionSeen(optionKey);action();};button.addEventListener("pointerdown",event=>{if(button.disabled||(event.pointerType==="mouse"&&event.button!==0))return;event.preventDefault();button.focus();stop();pointer=event.pointerId;activeHolds.add(stop);button.classList.add("holding");try{button.setPointerCapture(event.pointerId)}catch(error){}run();firstTimer=setTimeout(()=>{if(pointer!==null)repeatTimer=setInterval(run,repeat)},delay)});button.addEventListener("pointerup",stop);button.addEventListener("pointercancel",stop);button.addEventListener("lostpointercapture",stop);document.addEventListener("pointerup",stop,true);document.addEventListener("pointercancel",stop,true);button.addEventListener("click",event=>{if(event.detail===0)run()});}
function bindTabs(){document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{const name=button.dataset.tab;openTab(name)}))}
function bindActions(){
 bindHold("collect",()=>{state.totalPulses++;state.runPulses++;addMatter(clickPower());render()},null,250,95);
 const gMap={buyExtractor:"extractors",buyHarvester:"harvesters",buyReactor:"reactors",buyFurnace:"furnaces",buyRiftEngine:"riftEngines",buySingularityAnchor:"singularityAnchors"};for(const [id,key] of Object.entries(gMap))bindHold(id,()=>buyGenerator(key),id);
 const eMap={buyCapacitor:"capacitors",buyFluxCoil:"fluxCoils",buyVacuumBattery:"vacuumBatteries",buyQuantumConduit:"quantumConduits"};for(const [id,key] of Object.entries(eMap))bindHold(id,()=>buyEnergy(key),id);
 const rMap={buyGravitation:"gravitation",buyResonance:"resonance",buyEntanglement:"entanglement",buySiphon:"siphon",buyVacuumFluctuation:"vacuumFluctuation",buyRiftCartography:"riftCartography",buyMatterInversion:"matterInversion"};for(const [id,key] of Object.entries(rMap))bindHold(id,()=>buyResearch(key),id);
 const pMap={buyGravityWell:"gravityWell",buyDarkLens:"darkLens",buyEventHorizon:"eventHorizon",buyVoidSeed:"voidSeed",buyGenesisSpark:"genesisSpark",buyDarkResonance:"darkResonance",buyDeepMemory:"deepMemory"};for(const [id,key] of Object.entries(pMap))bindHold(id,()=>buyPermanent(key),id);
 bindHold("convertOne",()=>convertEnergy(1));bindHold("convertTen",()=>convertEnergy(10));bindHold("convertMax",()=>convertEnergy(Math.floor(state.matter/1500)));
 bindHold("buildBeacon",beaconContribution,"buildBeacon",400,250);
 bindHold("buyResonantFrame",()=>buyBeaconUpgrade("resonantFrame"),"buyResonantFrame");bindHold("buySignalArray",()=>buyBeaconUpgrade("signalArray"),"buySignalArray");bindHold("buyHorizonAmplifier",()=>buyBeaconUpgrade("horizonAmplifier"),"buyHorizonAmplifier");
 $("collapseButton").onclick=resetUniverse;
 $("saveButton").onclick=save;
 $("exportButton").onclick=()=>{const blob=new Blob([JSON.stringify({state,savedAt:Date.now()},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="the-void-save.json";link.click();URL.revokeObjectURL(url)};
 $("importButton").onclick=()=>$("importFile").click();
 $("importFile").onchange=async event=>{const file=event.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!data?.state)throw new Error("Invalid save");state=migrate(data.state);updateUnlocks(false);save();render();notify("Save imported successfully.",false)}catch(error){notify("Could not import this save file.",false)}event.target.value=""};
 $("resetButton").onclick=()=>{if(confirm("Erase all THE VOID progress, including Dark Matter and permanent laws? This cannot be undone.")){state=fresh();save();openTab("generators");render();notify("All data erased.",false)}};
 window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;$("installButton").hidden=false});
 $("installButton").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installButton").hidden=true};
 if("serviceWorker" in navigator&&location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
}
load();updateUnlocks(false);bindTabs();bindActions();render();
setInterval(()=>{const now=Date.now(),dt=clamp((now-lastTick)/1000,0,5);lastTick=now;state.runSeconds+=dt;state.lifetimeSeconds+=dt;addMatter(production()*dt);state.energy+=energyRate()*dt;render()},1000);
setInterval(()=>{if(dirty)save()},10000);window.addEventListener("pagehide",save);window.addEventListener("blur",()=>{for(const stop of [...activeHolds])stop();save()});document.addEventListener("visibilitychange",()=>{if(document.hidden){for(const stop of [...activeHolds])stop();save()}});
})();