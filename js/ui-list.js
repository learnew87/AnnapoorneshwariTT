/* ui-list.js - the Duty log table, filters and summary cards
   Needs (loaded before it): billing.js, state.js */
function renderList(){
 const q=$('q').value.toLowerCase(),fm=$('fm').value,fc=$('fc').value;
 $('clearFilters').classList.toggle('hidden',!(q||fm||fc));
 const comps=Object.keys(companies);
 $('fc').innerHTML='<option value="">All companies</option>'+comps.map(c=>`<option${c===fc?' selected':''}>${esc(c)}</option>`).join('');
 $('companies').innerHTML=comps.map(c=>`<option value="${esc(c)}">`).join('');
 const rows=duties.filter(d=>(!fm||d.date.startsWith(fm))&&(!fc||d.comp===fc)&&[d.sl,d.comp,d.book,d.reg,d.drv,d.pickup,d.drop].join(' ').toLowerCase().includes(q)).sort((a,b)=>b.date.localeCompare(a.date)||b.sl-a.sl);
 const cs=rows.map(calc),activeRows=rows.filter(d=>d.status!=='cancelled'),activeCalcs=activeRows.map(calc),cancelledCount=rows.length-activeRows.length,tot=activeCalcs.reduce((s,c)=>s+c.total,0),totKm=activeCalcs.reduce((s,c)=>s+c.km,0);
 const outCnt=activeRows.filter(d=>d.kind==='out').length,airCnt=activeRows.filter(d=>d.kind==='air').length,dayCnt=activeRows.length-outCnt-airCnt;
 const avgKm=activeRows.length?Math.round(totKm/activeRows.length):0,avgAmt=activeRows.length?Math.round(tot/activeRows.length):0;
 $('stats').innerHTML=`
  <div class="stat">
    <div class="stat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg></div>
    <div class="stat-body"><small>Duties shown</small><b>${rows.length}</b><span class="stat-sub">${dayCnt} daily · ${airCnt} airport · ${outCnt} outstation · ${cancelledCount} cancelled</span></div>
  </div>
  <div class="stat">
    <div class="stat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/></svg></div>
    <div class="stat-body"><small>Total distance</small><b>${num(totKm)} KM</b><span class="stat-sub">Avg ${num(avgKm)} KM / trip</span></div>
  </div>
  <div class="stat">
    <div class="stat-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a4 4 0 0 0 0-8"/></svg></div>
    <div class="stat-body"><small>Total billed</small><b>${inr(tot)}</b><span class="stat-sub">Avg ${inr(avgAmt)} / trip</span></div>
  </div>`;
 $('rows').innerHTML=rows.length?rows.map((d,i)=>{
  const pk=d.pickup??d.pick??'',dr=d.drop||'';
  const route=(pk||dr)?`<div class="cell-route" title="${esc(pk)}${pk&&dr?' → ':''}${esc(dr)}">${esc(pk||'—')} &rarr; ${esc(dr||'—')}</div>`:'';
  return `<tr>
   <td><span class="sl-pill">#${d.sl}</span></td>
   <td><div class="cell-main">${fd(d.date)}</div><span class="tag ${d.kind||'daily'}">${{out:'Outstation',air:'Airport'}[d.kind]||'Daily'}</span>${d.status==='cancelled'?'<span class="tag cancelled">Cancelled</span>':''}</td>
   <td><div class="cell-main">${esc(d.comp)||'—'}</div><div class="cell-sub">${esc(d.book)}</div>${route}</td>
   <td><div class="cell-main">${esc(d.reg)}</div><div class="cell-sub">${esc(d.type)}</div></td>
   <td><div class="cell-main">${esc(d.drv)}</div>${d.ph?`<div class="cell-sub">${esc(d.ph)}</div>`:''}</td>
   <td class="n"><b>${d.kind==='air'?'—':num(cs[i].km)}</b></td>
   <td class="n">${d.kind==='air'?'—':cs[i].hours}</td>
   <td class="n"><span class="amt-cell">${d.status==='cancelled'?'Cancelled':inr(cs[i].total)}</span></td>
   <td class="n"><div class="row-actions"><button class="link" data-v="${d.sl}">Bill</button><button class="link" data-e="${d.sl}">Edit</button><button class="link${d.status==='cancelled'?'':' danger'}" data-cancel="${d.sl}">${d.status==='cancelled'?'Restore':'Cancel'}</button></div></td>
  </tr>`;
 }).join('')
 :`<tr><td colspan="9" class="empty"><div class="empty-box"><div class="empty-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg></div><b>${duties.length?'No matching duties':'No duties logged yet'}</b><p>${duties.length?'Try clearing your search, month, or company filter.':'Choose Daily Duty or Outstation Duty in the header to create your first trip sheet.'}</p></div></td></tr>`;
}
