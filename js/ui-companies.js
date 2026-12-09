/* ui-companies.js - Companies tab (admin only): the three rate tables per company
   Needs (loaded before it): data.js, state.js */
function renderRates(){
 const names=Object.keys(companies),sel=$('compSel'),keep=sel.value&&companies[sel.value]?sel.value:names[0];
 sel.innerHTML=names.map(n=>`<option${n===keep?' selected':''}>${esc(n)}</option>`).join('');
 const c=companies[keep]||{daily:{},out:{},air:{}};
 const nf=(t,v,f,val,dis)=>`<td><input type="number" min="0" data-t="${t}" data-v="${esc(v)}" data-f="${f}" value="${val??0}"${dis?' disabled':''} aria-label="${esc(v||'Airport')} ${f}"></td>`;
 const mf=(t,v,f,val)=>`<td><select data-t="${t}" data-v="${esc(v)}" data-f="${f}" aria-label="${esc(v||'Airport')} ${f}"><option value="A"${val==='A'?' selected':''}>At actuals</option><option value="F"${val==='F'?' selected':''}>Fixed amount</option><option value="I"${val==='I'?' selected':''}>Included</option></select></td>`;
 const pt=(t,v,r)=>mf(t,v,'pm',r.pm||'A')+nf(t,v,'pa',r.pa,(r.pm||'A')!=='F')+mf(t,v,'tm',r.tm||'A')+nf(t,v,'ta',r.ta,(r.tm||'A')!=='F');
 $('rowsDaily').innerHTML=VEH.map(v=>{const r=(c.daily||{})[v]||{};return `<tr><td class="vname">${esc(v)}</td>${['p8','p4','xh','xk'].map(f=>nf('daily',v,f,r[f])).join('')}${pt('daily',v,r)}</tr>`}).join('');
  $('rowsAir').innerHTML=VEH.map(v=>{const r=(c.air||{})[v]||{};return `<tr><td class="vname">${esc(v)}</td>${nf('air',v,'apu',r.apu)}${nf('air',v,'adr',r.adr)}${pt('air',v,r)}</tr>`}).join('');
 $('rowsOut').innerHTML=VEH.map(v=>{const r=(c.out||{})[v]||{};return `<tr><td class="vname">${esc(v)}</td>${['okm','ork','oal','onh'].map(f=>nf('out',v,f,r[f])).join('')}${pt('out',v,r)}</tr>`}).join('');
 renderFormSelects();
}
function renderFormSelects(){
 const fc=$('fComp'),was=fc.value;
 fc.innerHTML=Object.keys(companies).map(n=>`<option>${esc(n)}</option>`).join('');
 if(was&&companies[was])fc.value=was;
 $('fType').innerHTML=VEH.map(v=>`<option>${esc(v)}</option>`).join('');
}
function saveComp(e){
 const t=e.target,tb=t.dataset.t,v=t.dataset.v,f=t.dataset.f,c=$('compSel').value;
 if(!tb||!f||!companies[c])return;
  if(currentRole!=='admin')return;
  const tgt=(companies[c][tb]||{})[v];if(!tgt)return;
 tgt[f]=t.tagName==='SELECT'?t.value:(+t.value||0);
 sv(KC,companies);$('compMsg').textContent='Saved. New duties for '+c+' will use these rates.';
 if(e.type==='change'&&(f==='pm'||f==='tm'))renderRates();
}
$('vRates').addEventListener('input',saveComp);$('vRates').addEventListener('change',saveComp);
$('compSel').onchange=()=>{$('compMsg').textContent='';renderRates()};
$('addComp').onclick=()=>{
  if(currentRole!=='admin')return;
 const n=$('newComp').value.trim(),from=$('compSel').value,m=$('compMsg');
 if(!n){m.textContent='Type the new company name first.';return}
 if(Object.keys(companies).some(x=>x.toLowerCase()===n.toLowerCase())){m.textContent='That company already exists.';return}
 const copied=!!companies[from];companies[n]=copied?JSON.parse(JSON.stringify(companies[from])):blankCompany();sv(KC,companies);
 $('newComp').value='';renderRates();$('compSel').value=n;renderRates();
 m.textContent='Added '+n+'. '+(copied?'Rates were copied from '+from+'. ':'All rates start at 0. ')+'Edit them below.';
};
