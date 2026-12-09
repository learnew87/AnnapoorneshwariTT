/* ui-reports.js - Reports screen and CSV download
   Needs (loaded before it): billing.js, ui-nav.js */
function reportEntries(){
 const company=$('reportCompany').value,month=$('reportMonth').value,year=$('reportYear').value;
 return duties.filter(d=>(company==='all'||d.comp===company)&&d.date.slice(0,4)===year&&d.date.slice(5,7)===month).sort((a,b)=>a.date.localeCompare(b.date)||a.sl-b.sl);
}
function updateReportSummary(){
 const rows=reportEntries(),company=$('reportCompany').value,month=$('reportMonth').value,year=$('reportYear').value;
 const label=company==='all'?'all companies':company;
 const cancelled=rows.filter(d=>d.status==='cancelled').length,billed=rows.filter(d=>d.status!=='cancelled').reduce((sum,d)=>sum+calc(d).total,0);
 $('reportSummary').textContent=rows.length?`${rows.length} trip${rows.length===1?'':'s'} for ${label} · ${MONTHS[+month-1]} ${year} (${cancelled} cancelled; billed total ${inr(billed)}).`:`No trips found for ${label} · ${MONTHS[+month-1]} ${year}.`;
 $('downloadReport').disabled=!rows.length;
}
function renderReports(){
 const current=new Date(),oldCompany=$('reportCompany').value,oldMonth=$('reportMonth').value,oldYear=$('reportYear').value;
 const companiesList=Object.keys(companies),years=[...new Set([...duties.map(d=>d.date.slice(0,4)),String(current.getFullYear())])].filter(y=>/^\d{4}$/.test(y)).sort((a,b)=>b.localeCompare(a));
 $('reportCompany').innerHTML='<option value="all">All companies</option>'+companiesList.map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join('');
 $('reportMonth').innerHTML=MONTHS.map((m,i)=>`<option value="${String(i+1).padStart(2,'0')}">${m}</option>`).join('');
 $('reportYear').innerHTML=years.map(y=>`<option value="${y}">${y}</option>`).join('');
 $('reportCompany').value=oldCompany==='all'||companies[oldCompany]?oldCompany:'all';
 $('reportMonth').value=/^(0[1-9]|1[0-2])$/.test(oldMonth)?oldMonth:String(current.getMonth()+1).padStart(2,'0');
 $('reportYear').value=years.includes(oldYear)?oldYear:String(current.getFullYear());
 $('importBackupBtn').classList.toggle('hidden',currentRole!=='admin');
 $('exportBackupBtn').classList.toggle('hidden',currentRole!=='admin');
 $('backupIntro').textContent=currentRole==='admin'?'Export all trips and company rates to JSON, or restore them from a previous backup.':'Backup export and restore are available to admins only.';
 updateReportSummary();
}
function csvCell(value){return '"'+String(value??'').replace(/"/g,'""')+'"'}
function downloadCsvReport(){
 const rows=reportEntries();if(!rows.length){updateReportSummary();return}
 const header=['Trip Sheet No','Date','Status','Duty Type','Company','Booking Name','Customer Name','Pickup Location','Drop Location','Vehicle Type','Taxi Registration No','Driver Name','Driver Contact','Opening KM','Closing KM','Distance KM','Opening Time','Closing Time','Hours','Days','Transfer Type','Airport Fare (INR)','Daily Package (INR)','Extra Hours','Extra Hour Charges (INR)','Extra KM','Extra KM Charges (INR)','Outstation Chargeable KM','Outstation KM Charges (INR)','Driver Allowance (INR)','Night Halt (INR)','Toll (INR)','Parking (INR)','Permit (INR)','Total Amount (INR)','Amount in Words','Notes'];
 const lines=[header,...rows.map(d=>{
  const c=calc(d),m=tmodes(d),toll=m.tm==='I'?0:m.tm==='F'?m.ta:(+d.toll||0),parking=m.pm==='I'?0:m.pm==='F'?m.pa:(+d.park||0);
  const cancelled=d.status==='cancelled',amount=cancelled?0:c.total;
  return[d.sl,d.date,cancelled?'Cancelled':'Active',d.kind==='air'?'Airport Transfer':d.kind==='out'?'Outstation':'Daily Duty',d.comp,d.book,d.party,d.pickup??d.pick??'',d.drop,d.type,d.reg,d.drv,d.ph,d.kind==='air'?'':d.ok,d.kind==='air'?'':d.ck,c.km,d.ot,d.ct,c.hours,d.days||1,d.kind==='air'?(d.xfer==='drop'?'Airport Drop':'Airport Pickup'):'',c.air||'',c.base||'',c.xh||0,c.ah||0,c.xk||0,c.ak||0,c.ckm||'',c.kmAmt||'',c.al||'',c.nh||'',toll,parking,+d.permit||0,amount,words(Math.round(amount))+' RUPEES ONLY',d.notes||''];
 }).map(row=>row.map(csvCell).join(','))];
 const csv='\uFEFF'+lines.join('\r\n'),blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 const selected=$('reportCompany').value,companySlug=selected==='all'?'all-companies':selected.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 a.href=url;a.download=`trip-report-${companySlug}-${$('reportYear').value}-${$('reportMonth').value}.csv`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('reportsBtn').onclick=()=>{$('backupMsg').classList.add('hidden');$('backupErr').classList.add('hidden');renderReports();show('vReports')};
$('reportCompany').onchange=$('reportMonth').onchange=$('reportYear').onchange=updateReportSummary;
$('downloadReport').onclick=downloadCsvReport;
