/* ui-form.js - the trip entry form: daily, airport transfer and outstation
   Needs (loaded before it): billing.js, ui-companies.js, state.js */
function syncAir(){$('rAir').value=$('fXfer').value==='drop'?(curRate.adr||0):(curRate.apu||0)}
function syncTP(){
 const set=(id,lab,m,amt)=>{const el=$(id),was=el.disabled;el.disabled=m!=='A';if(m==='I')el.value=0;else if(m==='F')el.value=amt;else if(was)el.value=0;
  document.querySelector('label[for='+id+']').textContent=lab+' (₹)'+(m==='I'?' · included':m==='F'?' · fixed':'')};
 set('fToll','Toll',curRate.tm,curRate.ta);set('fPark','Parking',curRate.pm,curRate.pa);
}
function applyRates(){
 const c=companies[$('fComp').value];if(!c)return;const v=$('fType').value;
  const dv=(c.daily||{})[v]||{},ov=(c.out||{})[v]||{},a=(c.air||{})[v]||{},h4=$('fPkg').value==='4';
 $('rHrs').value=h4?4:8;$('rKm').value=h4?40:80;$('rPkg').value=h4?(dv.p4||0):(dv.p8||0);$('rXh').value=dv.xh||0;$('rXk').value=dv.xk||0;
 $('rOkm').value=ov.okm||0;$('rOrk').value=ov.ork||0;$('rOal').value=ov.oal||0;$('rOnh').value=ov.onh||0;
 const t=kind==='air'?a:kind==='out'?ov:dv;
 curRate={apu:a.apu||0,adr:a.adr||0,pm:t.pm||'A',pa:t.pa||0,tm:t.tm||'A',ta:t.ta||0};
 syncAir();syncTP();
}
function autoAirport(){const A='KEMPEGOWDA INTERNATIONAL AIRPORT';if($('fXfer').value==='pickup'){if(!$('fPick').value.trim())$('fPick').value=A}else{if(!$('fDrop').value.trim())$('fDrop').value=A}}
function read(){
 return{sl:+$('fSl').value,date:$('fDate').value||today(),comp:$('fComp').value,book:$('fBook').value.trim(),party:$('fParty').value.trim(),pickup:$('fPick').value.trim(),drop:$('fDrop').value.trim(),notes:$('fNotes').value.trim(),type:$('fType').value,reg:$('fReg').value.trim().toUpperCase(),drv:$('fDrv').value.trim(),ph:$('fPh').value.trim(),
 ok:+$('fOK').value||0,ck:+$('fCK').value||0,ot:$('fOT').value,ct:kind==='air'?'':$('fCT').value,days:kind==='air'?1:(+$('fDays').value||1),toll:+$('fToll').value||0,park:+$('fPark').value||0,permit:+$('fPermit').value||0,
 kind,pkg:$('fPkg').value,xfer:$('fXfer').value,
 o:{okm:+$('rOkm').value||0,ork:+$('rOrk').value||0,oal:+$('rOal').value||0,onh:+$('rOnh').value||0},
 r:{hrs:+$('rHrs').value||8,km:+$('rKm').value||80,pkg:+$('rPkg').value||0,xh:+$('rXh').value||0,xk:+$('rXk').value||0,apu:curRate.apu||0,adr:curRate.adr||0,pm:curRate.pm||'A',pa:curRate.pa||0,tm:curRate.tm||'A',ta:curRate.ta||0}};
}

function setMode(k,skip){
 kind=k==='out'?'out':k==='air'?'air':'daily';
 $('rHrs').closest('.grid').classList.toggle('hidden',kind!=='daily');
 $('gOut').classList.toggle('hidden',kind!=='out');
 $('gAir').classList.toggle('hidden',kind!=='air');
 ['fOK','fCK','fCT','fDays'].forEach(id=>$(id).parentElement.classList.toggle('hidden',kind==='air'));
 document.querySelector('label[for=fOT]').textContent=kind==='air'?'Transfer time':'Opening time';
 $('swDaily').classList.toggle('active',kind==='daily');$('swOut').classList.toggle('active',kind==='out');$('swAir').classList.toggle('active',kind==='air');
 $('modePill').className='mode-pill '+kind;$('modePill').textContent={daily:'Daily',out:'Outstation',air:'Airport'}[kind];
 const lw={daily:'daily duty',out:'outstation duty',air:'airport transfer'}[kind];
 $('fTitle').textContent=editing!==null?('Edit '+lw+' #'+editing):('New '+lw);
 if(kind==='air'&&editing===null)autoAirport();
 if(!skip)applyRates();
 live();
}

function live(){const d=read();if(d.kind==='air'?!d.ot:(!d.ot||!d.ct)){$('calc').innerHTML='<div class="calc-row"><span>Enter opening and closing time to preview the live fare calculation.</span><span>—</span></div>';return}
 const c=calc(d);
 if(d.kind==='air'){$('calc').innerHTML=`<div class="calc-row"><span>${d.xfer==='drop'?'Airport drop':'Airport pickup'} (flat rate)</span><span>${inr(c.air)}</span></div>${tpRows(d)}<div class="grand"><span>Total Payable</span><span>${inr(c.total)}</span></div><div class="calc-words">${words(Math.round(c.total))} RUPEES ONLY</div>`;return}
 const chips=`<div class="calc-summary"><div class="calc-chip"><span>Distance</span><b>${num(c.km)} KM</b></div><div class="calc-chip"><span>Duration</span><b>${c.hours} HRS</b></div><div class="calc-chip"><span>Days</span><b>${d.days}</b></div></div>`;
 if(d.kind==='out'){$('calc').innerHTML=`${chips}<div class="calc-row"><span>Chargeable KM (min ${d.o.okm} &times; ${c.days} day)</span><b>${num(c.ckm)} KM</b></div><div class="calc-row"><span>KM charge (${num(c.ckm)} &times; ${d.o.ork})</span><span>${inr(c.kmAmt)}</span></div><div class="calc-row"><span>Driver allowance (${c.days} &times; ${d.o.oal})</span><span>${inr(c.al)}</span></div><div class="calc-row"><span>Night halt (${c.nights} &times; ${d.o.onh})</span><span>${inr(c.nh)}</span></div>${tpRows(d)}<div class="grand"><span>Total Payable</span><span>${inr(c.total)}</span></div><div class="calc-words">${words(Math.round(c.total))} RUPEES ONLY</div>`;return}
 $('calc').innerHTML=`${chips}<div class="calc-row"><span>${d.days>1?d.days+' days package':'Day charge'}</span><span>${inr(c.base)}</span></div><div class="calc-row"><span>Extra hours (${c.xh} &times; ${d.r.xh})</span><span>${inr(c.ah)}</span></div><div class="calc-row"><span>Extra KM (${c.xk} &times; ${d.r.xk})</span><span>${inr(c.ak)}</span></div>${tpRows(d)}<div class="grand"><span>Total Payable</span><span>${inr(c.total)}</span></div><div class="calc-words">${words(Math.round(c.total))} RUPEES ONLY</div>`}

function openForm(d,k,presetDate){
 editing=d?d.sl:null;$('err').textContent='';
 renderFormSelects();
 const nx=duties.reduce((m,x)=>Math.max(m,x.sl),0)+1;
 const e=d||{sl:nx,date:presetDate||today(),comp:Object.keys(companies)[0],book:'',party:'',pickup:'',drop:'',notes:'',type:VEH[0],reg:'',drv:'',ph:'',ok:'',ck:'',ot:'',ct:'',days:1,toll:0,park:0,permit:0,pkg:'8',xfer:'pickup'};
 if(e.comp&&!companies[e.comp]){const o=document.createElement('option');o.textContent=e.comp;$('fComp').appendChild(o)}
 $('fSl').value=e.sl;$('fDate').value=e.date;$('fComp').value=e.comp;$('fBook').value=e.book;$('fParty').value=e.party;$('fPick').value=e.pickup??e.pick??'';$('fDrop').value=e.drop||'';$('fNotes').value=e.notes||'';
 $('fType').value=e.type;$('fReg').value=e.reg;$('fDrv').value=e.drv;$('fPh').value=e.ph;$('fOK').value=e.ok;$('fCK').value=e.ck;$('fOT').value=e.ot;$('fCT').value=e.ct;$('fDays').value=e.days;$('fToll').value=e.toll||0;$('fPark').value=e.park||0;$('fPermit').value=e.permit||0;
 $('fPkg').value=e.pkg||(e.r&&e.r.hrs===4?'4':'8');$('fXfer').value=e.xfer||'pickup';
 if(d){const r=e.r||{};curRate={apu:r.apu||0,adr:r.adr||0,pm:r.pm||(r.parkM==='I'?'I':'A'),pa:r.pa||0,tm:r.tm||(r.tollM==='I'?'I':'A'),ta:r.ta||0};
  $('rHrs').value=r.hrs||8;$('rKm').value=r.km||80;$('rPkg').value=r.pkg||0;$('rXh').value=r.xh||0;$('rXk').value=r.xk||0;
  const o=e.o||{okm:0,ork:0,oal:0,onh:0};$('rOkm').value=o.okm;$('rOrk').value=o.ork;$('rOal').value=o.oal;$('rOnh').value=o.onh;syncAir();syncTP();
 }
 setMode(d?(d.kind||'daily'):(k||'daily'),!!d);show('vNew');
}
function save(){
 const d=read(),bad=t=>{$('err').textContent=t};
 if(!d.comp){bad('Select the company.');return}
 if(!d.reg||!d.drv){bad('Enter the taxi regd. no and the driver’s name.');return}
 if(d.kind==='air'){if(!d.ot){bad('Enter the transfer time.');return}}
 else{
  if(!d.ot||!d.ct){bad('Enter the opening and closing time.');return}
  if($('fOK').value===''||$('fCK').value===''){bad('Enter the opening and closing KM.');return}
  if(d.ck<d.ok){bad('Closing KM must be higher than opening KM.');return}
 }
 if(duties.some(x=>x.sl===d.sl&&x.sl!==editing)){bad('Trip sheet number '+d.sl+' is already used. Enter a different number.');return}
 const k=duties.findIndex(x=>x.sl===editing);d.status=k>=0?(duties[k].status||'active'):'active';k>=0?duties[k]=d:duties.push(d);sv(KD,duties);renderList();renderCal();bill(d.sl);
}
