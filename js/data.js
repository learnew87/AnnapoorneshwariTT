/* data.js - trip and company-rate data: building a trip, upgrading old data, loading from storage
   Needs (loaded before it): config.js, storage.js, state.js (seed-demo.js optional) */
function snap(c,v,pk,k){const cc=companies[c],dv=cc.daily[v],ov=cc.out[v],a=cc.air[v],h=pk==='4',t=k==='air'?a:k==='out'?ov:dv;
 return{hrs:h?4:8,km:h?40:80,pkg:h?dv.p4:dv.p8,xh:dv.xh,xk:dv.xk,apu:a.apu,adr:a.adr,pm:t.pm,pa:t.pa,tm:t.tm,ta:t.ta}}
function snapO(c,v){const r=companies[c].out[v];return{okm:r.okm,ork:r.ork,oal:r.oal,onh:r.onh}}
function mkDuty(o){const d={kind:'daily',party:'',notes:'',ph:'',ok:0,ck:0,ot:'',ct:'',days:1,toll:0,park:0,permit:0,pkg:'8',xfer:'pickup',pickup:'',drop:'',...o};
 d.r=snap(d.comp,d.type,d.pkg,d.kind);if(d.kind==='out')d.o=snapO(d.comp,d.type);
 if(d.r.tm==='F')d.toll=d.r.ta;if(d.r.tm==='I')d.toll=0;if(d.r.pm==='F')d.park=d.r.pa;if(d.r.pm==='I')d.park=0;return d}
function migrateCompanies(old){const o={};Object.keys(old).forEach(c=>{const vs=old[c],first=vs[VEH[0]]||{},md=r=>({pm:r.parkM==='I'?'I':'A',pa:0,tm:r.tollM==='I'?'I':'A',ta:0});
 o[c]={daily:{},out:{},air:{apu:first.apu||0,adr:first.adr||0,...md(first)}};
 Object.keys(vs).forEach(v=>{const r=vs[v];o[c].daily[v]={p8:r.p8,p4:r.p4,xh:r.xh,xk:r.xk,...md(r)};o[c].out[v]={okm:r.okm,ork:r.ork,oal:r.oal,onh:r.onh,...md(r)}})});
  if(typeof PCE!=='undefined'&&o[PCE])o[PCE].air=Object.fromEntries(VEH.map(v=>[v,{...PCE_AIR}]));return o}
function normalizeCompanies(src){const out={};Object.keys(src||{}).forEach(c=>{const old=src[c]||{},rawAir=old.air||{},perVehicle=VEH.some(v=>rawAir[v]&&typeof rawAir[v]==='object');
  const air={};VEH.forEach(v=>{const r=perVehicle?(rawAir[v]||{}):rawAir;air[v]={apu:+r.apu||0,adr:+r.adr||0,pm:r.pm||(r.parkM==='I'?'I':'A'),pa:+r.pa||0,tm:r.tm||(r.tollM==='I'?'I':'A'),ta:+r.ta||0}});
  out[c]={...old,daily:old.daily||{},out:old.out||{},air}});return out}
/* A company with every rate at 0 (used when there is no sample data to copy from) */
function blankCompany(){const z=()=>({pm:'A',pa:0,tm:'A',ta:0}),o={daily:{},out:{},air:{}};
 VEH.forEach(v=>{o.daily[v]={p8:0,p4:0,xh:0,xk:0,...z()};o.out[v]={okm:0,ork:0,oal:0,onh:0,...z()};o.air[v]={apu:0,adr:0,...z()}});return o}
function setTripCancelled(sl,cancelled){
 const duty=duties.find(d=>d.sl===+sl);if(!duty)return false;
 if(cancelled&&!confirm(`Cancel trip #${duty.sl}? It will remain in the trip log and backup.`))return false;
 duty.status=cancelled?'cancelled':'active';sv(KD,duties);renderList();renderCal();renderReports();return true;
}

/* Loads trips and company rates from browser storage. Called once from app.js. */
function loadData(){
 try{['annapoorneshwari-duties-v1','annapoorneshwari-rates-v1','annapoorneshwari-dummy-v1'].forEach(k=>localStorage.removeItem(k))}catch(e){}
 companies=ld(KC)||ld(KC_OLD);
 if(!companies){const old=ld('annapoorneshwari-companies-v2');companies=old?migrateCompanies(old):(typeof seedCompanies==='function'?seedCompanies():{});try{localStorage.removeItem('annapoorneshwari-companies-v2')}catch(e){}}
 companies=normalizeCompanies(companies);sv(KC,companies);
 duties=ld(KD);if(!duties){duties=(typeof seedDuties==='function'?seedDuties():[]);sv(KD,duties)}
 if(typeof applyDemoAddendum==='function')applyDemoAddendum();
}
