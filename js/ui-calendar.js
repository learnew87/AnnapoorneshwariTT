/* ui-calendar.js - trip calendar with holiday and festival dates
   Needs (loaded before it): storage.js, billing.js */
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const MSHORT=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WDAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function calDate(y,m,d){const date=new Date(0);date.setHours(0,0,0,0);date.setFullYear(y,m,d);return date}
const isoCal=(y,m,d)=>`${String(y).padStart(4,'0')}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
const calendarToday=new Date();
let calYear=calendarToday.getFullYear(),calMonth=calendarToday.getMonth(),calSel=isoCal(calYear,calMonth,calendarToday.getDate()),calMode='month';
const CAL_EVENT_MIN_YEAR=2026,CAL_EVENT_MAX_YEAR=2030;
const calEventsByYear=CALENDAR_EVENTS_BY_YEAR;

function calendarEventIndex(events){const index={};(events||[]).forEach(e=>{if(!e||typeof e.date!=='string'||typeof e.name!=='string')return;(index[e.date]??=[]).push(e)});return index}
function peakCalendarDates(events,year){
 const peaks=new Set(),offsetsFor={0:[-1,0,1],1:[-2,-1,0],2:[-3,-2,-1,0],3:[0],4:[0,1,2,3],5:[0,1,2],6:[-1,0,1]};
 (events||[]).forEach(e=>{if(!e||typeof e.date!=='string')return;const[y,m,d]=e.date.split('-').map(Number);if(y!==year||!m||!d)return;const date=calDate(y,m-1,d);(offsetsFor[date.getDay()]||[0]).forEach(offset=>{const peak=calDate(y,m-1,d+offset);if(peak.getFullYear()===year)peaks.add(isoCal(peak.getFullYear(),peak.getMonth(),peak.getDate()))})});
 return peaks;
}
function loadCalendarEvents(year){
 const events=calEventsByYear[String(year)];
 $('calDataStatus').textContent=events?`Showing ${events.length} built-in Karnataka public holiday and festival dates for ${year}. Peak dates include nearby weekends.`:`Built-in holiday and festival dates cover ${CAL_EVENT_MIN_YEAR}–${CAL_EVENT_MAX_YEAR}; trip scheduling remains available for other years.`;
 renderCal();
}

function renderCal(){
 $('calYearInput').value=calYear;$('calYearBtn').textContent='Full Year '+calYear;
 $('calMonthBtn').classList.toggle('active',calMode==='month');
 $('calYearBtn').classList.toggle('active',calMode==='year');
 $('calMonthWrap').classList.toggle('hidden',calMode!=='month');
 $('calYearWrap').classList.toggle('hidden',calMode!=='year');
 const events=Array.isArray(calEventsByYear[String(calYear)])?calEventsByYear[String(calYear)]:[],byDate={},byEventDate=calendarEventIndex(events),peaks=peakCalendarDates(events,calYear);
 duties.forEach(d=>{if(d.date&&d.date.startsWith(`${calYear}-`))(byDate[d.date]??=[]).push(d)});
 if(calMode==='year'){
  $('calYearGrid').innerHTML=MONTHS.map((mn,m)=>{
    const first=calDate(calYear,m,1).getDay(),dim=calDate(calYear,m+1,0).getDate();
   let holC=0,tripC=0,cells='';
   for(let b=0;b<first;b++)cells+='<div class="mini-day blank"></div>';
   for(let day=1;day<=dim;day++){
     const dt=isoCal(calYear,m,day),dayEvents=byEventDate[dt]||[],pk=peaks.has(dt),ds=byDate[dt]||[],sun=(first+day-1)%7===0;
     if(dayEvents.length)holC++;tripC+=ds.length;
     const cls=['mini-day',sun?'sun':'',pk?'peak':'',dayEvents.length?'hol':'',ds.length?'has-duty':''].filter(Boolean).join(' ');
     const tip=[...dayEvents.map(e=>e.name),pk?'Peak Travel Date':'',ds.length?ds.length+' duty':''].filter(Boolean).join(' • ');
    cells+=`<button type="button" class="${cls}" data-m="${m}" data-dt="${dt}" title="${esc(tip)}">${day}</button>`;
   }
    const meta=[holC?holC+' hol':'',tripC?tripC+' trip'+(tripC>1?'s':''):''].filter(Boolean).join(' · ')||'Plan '+calYear;
    return `<div class="mini-month"><div class="mini-head"><button type="button" data-jump="${m}">${mn} ${calYear}</button><span>${meta}</span></div><div class="mini-wk"><div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div></div><div class="mini-days">${cells}</div></div>`;
  }).join('');
  return;
 }
 $('calMonthPills').innerHTML=MSHORT.map((m,i)=>`<button type="button" class="cal-mbtn${i===calMonth?' on':''}" data-m="${i}">${m}</button>`).join('');
  $('calTitle').textContent=`${MONTHS[calMonth]} ${calYear}`;
  $('calPrev').disabled=false;$('calNext').disabled=false;
  const first=calDate(calYear,calMonth,1).getDay(),dim=calDate(calYear,calMonth+1,0).getDate();
  if(!calSel.startsWith(`${calYear}-${String(calMonth+1).padStart(2,'0')}`))calSel=isoCal(calYear,calMonth,1);
 let cells='';
 for(let b=0;b<first;b++)cells+='<div class="cal-cell blank"></div>';
 for(let day=1;day<=dim;day++){
  const dt=isoCal(calYear,calMonth,day),dayEvents=byEventDate[dt]||[],pk=peaks.has(dt),ds=byDate[dt]||[],sun=(first+day-1)%7===0;
  const cls=['cal-cell',sun?'sun':'',pk?'peak':'',dayEvents.length?'hol':'',dt===calSel?'sel':''].filter(Boolean).join(' ');
  const pills=ds.slice(0,2).map(x=>`<span class="cal-trip-pill${x.kind==='out'?' out':x.kind==='air'?' air':''}${x.status==='cancelled'?' cancelled':''}" data-bill="${x.sl}" title="${x.status==='cancelled'?'Cancelled trip':'View bill'} #${x.sl}">#${x.sl} ${esc(x.comp||x.book)}</span>`).join('')+(ds.length>2?`<span class="cal-trip-pill">+${ds.length-2} more</span>`:'');
  cells+=`<button type="button" class="${cls}" data-dt="${dt}">
   <div class="cal-cell-top"><span class="cal-num">${day}</span>${pk?'<span class="cal-peak-tag">Peak</span>':''}</div>
   ${dayEvents.length?`<div class="cal-hol-txt" title="${esc(dayEvents.map(e=>e.name).join(' · '))}">${esc(dayEvents[0].name)}${dayEvents.length>1?' +'+(dayEvents.length-1):''}</div>`:''}
   ${pills}
  </button>`;
 }
 const rem=(7-(first+dim)%7)%7;
 for(let b=0;b<rem;b++)cells+='<div class="cal-cell blank"></div>';
 $('calGrid').innerHTML=cells;

 const sd=calDate(calYear,calMonth,+calSel.slice(8)),dayIdx=sd.getDay(),sEvents=byEventDate[calSel]||[],sPk=peaks.has(calSel),sDuties=byDate[calSel]||[];
 const badges=[
  ...sEvents.map(e=>`<span class="tag out">${esc(e.name)}</span>`),
  sPk?`<span class="mode-pill" style="background:var(--amber-soft);color:var(--amber);font-size:10.5px;padding:2px 8px">Peak Travel Window</span>`:'',
  (!sEvents.length&&!sPk)?`<span class="tag daily">${dayIdx===0?'Sunday':'Working Day'}</span>`:''
 ].filter(Boolean).join('');
 const mEvents=events.filter(e=>e.date.startsWith(`${calYear}-${String(calMonth+1).padStart(2,'0')}`));
 $('calSide').innerHTML=`
  <div class="cal-card">
    <h3>${WDAYS[dayIdx]}, ${sd.getDate()} ${MSHORT[calMonth]} ${calYear}</h3>
   <div class="cal-day-badges">${badges}</div>
   ${sDuties.length?sDuties.map(x=>{const c=calc(x),cancelled=x.status==='cancelled';return `<div class="cal-duty-item${cancelled?' cancelled':''}"><div><b>#${x.sl} · ${esc(x.comp||x.book)}${cancelled?' · CANCELLED':''}</b><div class="cell-sub">${esc(x.type)} · ${num(c.km)} KM · ${cancelled?'Not billable':inr(c.total)}</div></div><div style="display:flex;gap:4px;flex-wrap:wrap"><button type="button" class="link" data-bill="${x.sl}">Bill</button><button type="button" class="link" data-edit="${x.sl}">Edit</button><button type="button" class="link" data-cancel="${x.sl}">${cancelled?'Restore':'Cancel'}</button></div></div>`}).join(''):'<p class="panel-sub" style="margin:6px 0 0">No duties scheduled on this date.</p>'}
   <div class="actions" style="justify-content:flex-start;margin:14px 0 0">
    <button type="button" class="primary" id="calAddDaily" style="padding:8px 13px;font-size:13px">Log Daily Duty</button>
    <button type="button" id="calAddOut" style="padding:8px 13px;font-size:13px">Log Outstation</button>
   </div>
  </div>
  <div class="cal-card">
    <h3>${MONTHS[calMonth]} Public Holidays &amp; Festivals</h3>
    ${mEvents.length?`<div class="cal-hol-list">${mEvents.map(e=>`<button type="button" class="cal-hol-row" data-dt="${e.date}"><b>${esc(e.name)}</b><span style="color:var(--muted);font-variant-numeric:tabular-nums">${e.date.slice(8)} ${MSHORT[calMonth]}</span></button>`).join('')}</div>`:events.length?'<p class="panel-sub" style="margin:6px 0 0">No listed holidays or festivals in '+MONTHS[calMonth]+' '+calYear+'.</p>':calYear<CAL_EVENT_MIN_YEAR||calYear>CAL_EVENT_MAX_YEAR?'<p class="panel-sub" style="margin:6px 0 0">Festival data is available for years '+CAL_EVENT_MIN_YEAR+'–'+CAL_EVENT_MAX_YEAR+'.</p>':'<p class="panel-sub" style="margin:6px 0 0">Holiday and festival dates have not loaded yet.</p>'}
  </div>`;
 $('calAddDaily').onclick=()=>{renderRates();openForm(null,'daily',calSel)};
 $('calAddOut').onclick=()=>{renderRates();openForm(null,'out',calSel)};
}
$('calMonthBtn').onclick=()=>{calMode='month';renderCal()};
$('calYearBtn').onclick=()=>{calMode='year';renderCal()};
$('calYearInput').onchange=()=>{
 const next=Number($('calYearInput').value);if(!Number.isInteger(next)||next<1){$('calYearInput').value=calYear;return}
 const day=Math.min(+calSel.slice(8)||1,calDate(next,calMonth+1,0).getDate());calYear=next;calSel=isoCal(calYear,calMonth,day);renderCal();loadCalendarEvents(calYear);
};
$('calPrev').onclick=()=>{if(calMonth===0){if(calYear>1){calYear--;calMonth=11}}else calMonth--;calSel=isoCal(calYear,calMonth,1);renderCal();loadCalendarEvents(calYear)};
$('calNext').onclick=()=>{if(calMonth===11){calYear++;calMonth=0}else calMonth++;calSel=isoCal(calYear,calMonth,1);renderCal();loadCalendarEvents(calYear)};
$('calMonthPills').onclick=e=>{const b=e.target.closest('button[data-m]');if(b){calMonth=+b.dataset.m;renderCal()}};
$('calGrid').onclick=e=>{
 const p=e.target.closest('[data-bill]');if(p){e.stopPropagation();bill(+p.dataset.bill);return}
 const c=e.target.closest('button[data-dt]');if(c){calSel=c.dataset.dt;renderCal()}
};
$('calSide').onclick=e=>{
 const cancel=e.target.closest('[data-cancel]');if(cancel){setTripCancelled(cancel.dataset.cancel,duties.find(x=>x.sl===+cancel.dataset.cancel)?.status!=='cancelled');return}
 const b=e.target.closest('[data-bill]');if(b){bill(+b.dataset.bill);return}
 const ed=e.target.closest('[data-edit]');if(ed){const item=duties.find(x=>x.sl===+ed.dataset.edit);if(item){renderRates();openForm(item)}return}
 const h=e.target.closest('button[data-dt]');if(h){calSel=h.dataset.dt;renderCal()}
};
$('calYearGrid').onclick=e=>{
 const d=e.target.closest('button[data-dt]');if(d){calMonth=+d.dataset.m;calSel=d.dataset.dt;calMode='month';renderCal();return}
 const j=e.target.closest('button[data-jump]');if(j){calMonth=+j.dataset.jump;calMode='month';renderCal()}
};
