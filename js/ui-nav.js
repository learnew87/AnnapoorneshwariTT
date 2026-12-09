/* ui-nav.js - switching between screens
   Needs (loaded before it): state.js */
function show(v){if(v==='vRates'&&currentRole!=='admin')v='vList';['vList','vReports','vCal','vRates','vNew','vBill'].forEach(x=>$(x).classList.toggle('hidden',x!==v));
 $('nList').classList.toggle('on',v==='vList');$('reportsBtn').classList.toggle('on',v==='vReports');$('nCal').classList.toggle('on',v==='vCal');$('nRates').classList.toggle('on',v==='vRates');window.scrollTo(0,0)}
