/* backup.js - export and restore of all trips and company rates (restore is admin only)
   Needs (loaded before it): data.js, state.js */
$('exportBackupBtn').onclick=()=>{
 if(currentRole!=='admin'){$('backupErr').textContent='Only an admin can export a backup.';$('backupErr').classList.remove('hidden');return}
 const payload={format:'AnnapoorneshwariBillingBackup',version:1,exportedAt:new Date().toISOString(),duties,companies};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='annapoorneshwari-backup-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 $('backupErr').classList.add('hidden');$('backupMsg').textContent='Backup exported. Keep the downloaded JSON file somewhere safe.';$('backupMsg').classList.remove('hidden');
};
$('importBackupBtn').onclick=()=>{if(currentRole==='admin')$('backupFile').click()};
$('backupFile').onchange=async e=>{
 const file=e.target.files&&e.target.files[0];e.target.value='';$('backupMsg').classList.add('hidden');$('backupErr').classList.add('hidden');if(!file)return;
 try{
  if(file.size>10*1024*1024)throw new Error('Backup file is larger than 10 MB.');
  const data=JSON.parse(await file.text());
  if(data.format!=='AnnapoorneshwariBillingBackup'||data.version!==1||!Array.isArray(data.duties)||!data.companies||typeof data.companies!=='object'||Array.isArray(data.companies))throw new Error('This is not a supported Annapoorneshwari backup file.');
  const names=Object.keys(data.companies);if(!names.length||names.some(n=>!n||['__proto__','prototype','constructor'].includes(n)))throw new Error('The backup does not contain valid company data.');
  const cleanCompanies=normalizeCompanies(data.companies),seen=new Set();
  const validDuty=d=>d&&typeof d==='object'&&Number.isFinite(+d.sl)&&+d.sl>0&&!seen.has(+d.sl)&&typeof d.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d.date)&&typeof d.comp==='string'&&!!cleanCompanies[d.comp]&&['daily','out','air'].includes(d.kind||'daily')&&d.r&&typeof d.r==='object';
  if(!data.duties.every(d=>{if(!validDuty(d))return false;seen.add(+d.sl);return true}))throw new Error('The backup contains an invalid or duplicate trip record.');
  if(currentRole!=='admin')throw new Error('Only an admin can restore company rates from a backup.');
  if(!confirm('Restore this backup? It will replace all trip records and company rates currently saved in this browser.'))return;
  const oldCompanies=localStorage.getItem(KC),oldDuties=localStorage.getItem(KD);
  try{localStorage.setItem(KC,JSON.stringify(cleanCompanies));localStorage.setItem(KD,JSON.stringify(data.duties))}
  catch(err){try{oldCompanies===null?localStorage.removeItem(KC):localStorage.setItem(KC,oldCompanies);oldDuties===null?localStorage.removeItem(KD):localStorage.setItem(KD,oldDuties)}catch(rollbackErr){}throw new Error('The backup could not be saved. Existing data was kept. '+err.message)}
  companies=cleanCompanies;duties=data.duties;renderRates();renderList();renderCal();renderReports();
  $('backupMsg').textContent='Backup restored successfully. Your previous trips and company rates were replaced.';$('backupMsg').classList.remove('hidden');
 }catch(err){$('backupErr').textContent=err.message||'Could not read this backup file.';$('backupErr').classList.remove('hidden')}
};
