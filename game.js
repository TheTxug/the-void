(()=>{"use strict";
const $=id=>document.getElementById(id);
const SAVE_KEY="the-void-save-v02";
const fresh=()=>({version:2,matter:0,energy:0,darkMatter:0,extractors:0,harvesters:0,reactors:0,cores:0,efficiency:0,totalMatter:0,taps:0,collapses:0,seconds:0,universe:1,log:["The void has awakened."]});
let state=fresh(),lastTick=Date.now(),dirty=false,installPrompt=null;
const fmt=n=>{if(!Number.isFinite(n))return "∞";if(n<1000)return n.toFixed(n<10&&n%1!==0?1:0);const units=["K","M","B","T","Qa","Qi","Sx","Sp","Oc","No"];let i=-1;while(n>=1000&&i<units.length-1){n/=1000;i++}return n.toFixed(2)+units[i]};
const production=()=>((state.extractors+8*state.harvesters+50*state.reactors)*(1+state.energy*.025)*(1+state.darkMatter*.15)*(1+state.cores*.5)*(1+state.efficiency*.1));
const costs={extractors:()=>10*Math.pow(1.16,state.extractors),harvesters:()=>100*Math.pow(1.18,state.harvesters),reactors:()=>1000*Math.pow(1.2,state.reactors)};
const prestigeGain=()=>Math.floor(Math.sqrt(state.totalMatter/10000));
function addMatter(amount){if(!Number.isFinite(amount)||amount<=0)return;state.matter+=amount;state.totalMatter+=amount;dirty=true}
function addLog(message){state.log.unshift(message);state.log=state.log.slice(0,8)}
function save(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({state,savedAt:Date.now()}));$("saveStatus").textContent="PROGRESS SAVED";dirty=false}catch(e){$("saveStatus").textContent="SAVE UNAVAILABLE"}}
function load(){try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return;const parsed=JSON.parse(raw);if(parsed?.state?.version===2){state={...fresh(),...parsed.state};const elapsed=Math.min(Math.max(0,(Date.now()-parsed.savedAt)/1000),28800);if(elapsed>0){const earned=production()*elapsed;addMatter(earned);state.seconds+=elapsed;if(earned>0)addLog("Offline production: +"+fmt(earned)+" Matter.")}}}catch(e){state=fresh()}}
function buyGenerator(key){const cost=costs[key]();if(state.matter+1e-9<cost)return;state.matter-=cost;state[key]++;addLog(key+" acquired.");render()}
function render(){
$("matter").textContent=fmt(state.matter);$("matterRate").textContent=fmt(production());$("energy").textContent=fmt(state.energy);$("energyRate").textContent=fmt(state.energy*.01)+" / sec";$("darkMatter").textContent=fmt(state.darkMatter);$("darkBonus").textContent="+"+(state.darkMatter*15)+"% production";$("cycle").textContent="#"+state.universe;
$("extractorCost").textContent=fmt(costs.extractors());$("harvesterCost").textContent=fmt(costs.harvesters());$("reactorCost").textContent=fmt(costs.reactors());
$("buyExtractor").disabled=state.matter<costs.extractors();$("buyHarvester").disabled=state.matter<costs.harvesters();$("buyReactor").disabled=state.matter<costs.reactors();
$("generatorCount").textContent=(state.extractors+state.harvesters+state.reactors)+" owned";$("generatorSummary").textContent=state.extractors+" extractors · "+state.harvesters+" harvesters · "+state.reactors+" reactors";
const unlocked=state.totalMatter>=500;$("researchStatus").textContent=unlocked?"UNLOCKED":"LOCKED";$("researchHint").textContent=unlocked?"Research systems online. Energy improves all production.":"Accumulate "+fmt(Math.max(0,500-state.totalMatter))+" more Matter to reveal Energy research.";
$("convertEnergy").disabled=!unlocked||state.matter<100;$("buyCore").disabled=!unlocked||state.energy<5;$("buyEfficiency").disabled=!unlocked||state.energy<10+state.efficiency*10;$("efficiencyCost").textContent=10+state.efficiency*10;
$("collapseGain").textContent=fmt(prestigeGain());$("collapseButton").disabled=state.totalMatter<10000;
$("milestoneValue").textContent=fmt(Math.min(state.totalMatter,500))+" / 500";$("milestoneBar").style.width=Math.min(100,state.totalMatter/500*100)+"%";
$("recordMatter").textContent=fmt(state.totalMatter);$("recordTaps").textContent=fmt(state.taps);$("recordCollapses").textContent=state.collapses;$("recordTime").textContent=fmt(state.seconds)+"s";$("log").innerHTML=state.log.map(x=>"› "+escapeHtml(x)).join("<br>");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("collect").addEventListener("click",()=>{addMatter(1*(1+state.darkMatter*.15));state.taps++;render()});
$("buyExtractor").onclick=()=>buyGenerator("extractors");$("buyHarvester").onclick=()=>buyGenerator("harvesters");$("buyReactor").onclick=()=>buyGenerator("reactors");
$("convertEnergy").onclick=()=>{if(state.matter>=100){state.matter-=100;state.energy++;addLog("100 Matter converted into Energy.");render()}};
$("buyCore").onclick=()=>{if(state.energy>=5){state.energy-=5;state.cores++;addLog("Energy Core activated.");render()}};
$("buyEfficiency").onclick=()=>{const cost=10+state.efficiency*10;if(state.energy>=cost){state.energy-=cost;state.efficiency++;addLog("Quantum Efficiency increased.");render()}};
$("collapseButton").onclick=()=>{const gain=prestigeGain();if(gain<1)return;if(!confirm("Collapse this universe and gain "+gain+" Dark Matter?"))return;state.darkMatter+=gain;state.matter=0;state.energy=0;state.extractors=0;state.harvesters=0;state.reactors=0;state.cores=0;state.efficiency=0;state.totalMatter=0;state.collapses++;state.universe++;addLog("Universe collapsed. +"+gain+" Dark Matter.");render();save()};
$("saveButton").onclick=save;
$("exportButton").onclick=()=>{const blob=new Blob([JSON.stringify({state,savedAt:Date.now()},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="the-void-save.json";a.click();URL.revokeObjectURL(url)};
$("importButton").onclick=()=>$("importFile").click();
$("importFile").onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data?.state?.version!==2)throw new Error("Invalid save");state={...fresh(),...data.state};save();render();alert("Save imported successfully.")}catch(err){alert("Could not import this save file.")}e.target.value=""};
$("resetButton").onclick=()=>{if(confirm("Erase all THE VOID progress? This cannot be undone.")){state=fresh();save();render()}};
document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===button));["generators","research","collapse","records"].forEach(name=>$("panel-"+name).classList.toggle("hidden",name!==button.dataset.tab))}));
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;$("installButton").hidden=false});
$("installButton").onclick=async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;$("installButton").hidden=true};
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
load();render();
setInterval(()=>{const now=Date.now(),dt=Math.min((now-lastTick)/1000,5);lastTick=now;state.seconds+=dt;addMatter(production()*dt);if(state.energy>0)state.energy+=state.energy*.01*dt;render()},1000);
setInterval(()=>{if(dirty)save()},12000);
window.addEventListener("pagehide",save);
})();