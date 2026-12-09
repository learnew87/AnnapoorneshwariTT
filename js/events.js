/* events.js - menu buttons and form wiring that connects the screens together
   Needs (loaded before it): all ui-*.js files */
$('nList').onclick=()=>{show('vList');renderList()};
$('nCal').onclick=()=>{renderCal();show('vCal');loadCalendarEvents(calYear)};
$('nRates').onclick=()=>{if(currentRole==='admin'){renderRates();show('vRates')}};
$('nNew').onclick=()=>{renderRates();openForm(null,'daily')};
$('nAir').onclick=()=>{renderRates();openForm(null,'air')};
$('nOut').onclick=()=>{renderRates();openForm(null,'out')};
$('swDaily').onclick=()=>setMode('daily');
$('swOut').onclick=()=>setMode('out');
$('swAir').onclick=()=>setMode('air');
$('cancel').onclick=$('nList').onclick;$('back').onclick=$('nList').onclick;
$('save').onclick=save;$('edit').onclick=()=>{renderRates();openForm(cur)};
$('printBtn').onclick=()=>window.print();
$('clearFilters').onclick=()=>{$('q').value='';$('fm').value='';$('fc').value='';renderList()};
$('fType').onchange=$('fComp').onchange=$('fPkg').onchange=()=>{applyRates();live()};
$('fXfer').onchange=()=>{syncAir();autoAirport();live()};
['rHrs','rKm','rPkg','rXh','rXk','rOkm','rOrk','rOal','rOnh','rAir'].forEach(id=>{$(id).readOnly=true;$(id).classList.add('lockrate')});
$('vNew').addEventListener('input',live);
$('q').oninput=renderList;$('fm').onchange=renderList;$('fc').onchange=renderList;
$('rows').onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const v=btn.dataset.v,ed=btn.dataset.e,cancel=btn.dataset.cancel;
 if(v)bill(+v);
 if(ed){const item=duties.find(x=>x.sl===+ed);if(item){renderRates();openForm(item)}}
 if(cancel)setTripCancelled(cancel,duties.find(x=>x.sl===+cancel)?.status!=='cancelled');
};
$('appLogo').src=LOGO;
$('authLogo').src=LOGO;
