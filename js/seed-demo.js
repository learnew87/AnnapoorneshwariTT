/* seed-demo.js - SAMPLE DATA ONLY (placeholder rates and sample trips).
   To go live: delete this file and its <script> line in index.html.
   The app then starts empty and the admin adds the real companies in the Companies tab.
   Needs (loaded before it): config.js */
/* Dummy agreement rates (placeholders): base per vehicle, scaled per company.
   pm/tm = parking/toll mode: A = at actuals (entered per trip), F = fixed amount (pa/ta), I = included (not billed) */
const BASE={'Toyota Etios':{p8:2000,p4:1300,xk:12,xh:170,ork:11,oal:400,onh:300,okm:300},'Swift Dzire':{p8:1900,p4:1250,xk:12,xh:160,ork:10,oal:400,onh:300,okm:300},'Innova Crysta':{p8:3200,p4:2000,xk:18,xh:250,ork:15,oal:500,onh:400,okm:300}};
const AIR_BASE=1300,FAC=[1,.95,1.05,.9,1.1,1,.92];
const PCE=COMPANIES[6],PCE_AIR={apu:1400,adr:1400,pm:'A',pa:0,tm:'F',ta:125};
function seedCompanies(){
 const o={};COMPANIES.forEach((c,i)=>{
  const f=FAC[i],x=n=>Math.round(n*f/10)*10,pt={pm:(i===1||i===5)?'I':'A',pa:0,tm:i===3?'I':'A',ta:0},airFix=(i===0||i===2);
  o[c]={daily:{},out:{},air:{}};
  VEH.forEach(v=>{
   const b=BASE[v];
   o[c].daily[v]={p8:x(b.p8),p4:x(b.p4),xh:x(b.xh),xk:Math.round(b.xk*f),...pt};
   o[c].out[v]={okm:b.okm,ork:Math.round(b.ork*f),oal:x(b.oal),onh:x(b.onh),...pt};
   o[c].air[v]={apu:x(AIR_BASE),adr:x(AIR_BASE),pm:pt.pm,pa:0,tm:airFix?'F':pt.tm,ta:airFix?120:0};
  });
 });
 VEH.forEach(v=>o[PCE].air[v]={...PCE_AIR});return o;
}
const AP='KEMPEGOWDA INTERNATIONAL AIRPORT';
function pceDrop(){return mkDuty({sl:111,date:'2026-12-07',kind:'air',comp:PCE,book:'SANDEEP RAO',type:VEH[0],reg:'KA 01 AF 6163',drv:'MANJUNATH',xfer:'drop',pickup:'WHITEFIELD',drop:AP,ot:'05:00',notes:'Airport drop: charge 1400 + toll 125.'})}
function seedDuties(){
 const mk=mkDuty,C=COMPANIES,E=VEH[0],D=VEH[1],K=VEH[2];
 return[
  mk({sl:101,date:'2026-11-24',comp:C[0],book:'RAJESH KUMAR',type:E,reg:'KA 01 AF 6163',drv:'MANJUNATH',pickup:'INDIRANAGAR',drop:'OFFICE',ok:100100,ck:100172,ot:'08:00',ct:'17:30',park:50}),
  mk({sl:102,date:'2026-11-25',comp:C[1],book:'SUMA NAIR',type:D,reg:'KA 03 MN 2231',drv:'RAVI',pickup:'KORAMANGALA',drop:'OFFICE',pkg:'4',ok:56200,ck:56238,ot:'09:00',ct:'14:30',notes:'Half day city usage.'}),
  mk({sl:103,date:'2026-11-26',kind:'air',comp:C[2],book:'ARJUN MEHTA',type:K,reg:'KA 01 MC 9087',drv:'MAHESH',xfer:'pickup',pickup:AP,drop:'WHITEFIELD',ot:'06:15',park:150,notes:'Flight landed 06:00 AM.'}),
  mk({sl:104,date:'2026-11-27',kind:'air',comp:C[3],book:'LAKSHMI IYER',type:E,reg:'KA 51 AB 7745',drv:'SURESH',xfer:'drop',pickup:'JAYANAGAR',drop:AP,ot:'04:30'}),
  mk({sl:105,date:'2026-12-01',comp:C[4],book:'KIRAN SHETTY',type:K,reg:'KA 05 NP 4410',drv:'KIRAN',pickup:'HEBBAL',drop:'OFFICE',ok:77100,ck:77215,ot:'09:00',ct:'19:00',toll:230,notes:'Client visit, waited 2 hours.'}),
  mk({sl:106,date:'2026-12-02',comp:C[5],book:'NEHA VERMA',type:D,reg:'KA 02 HB 3380',drv:'PRAKASH',pickup:'MALLESWARAM',drop:'OFFICE',pkg:'4',ok:61000,ck:61036,ot:'10:00',ct:'14:00'}),
  mk({sl:107,date:'2026-12-03',kind:'out',comp:C[6],book:'SANDEEP RAO',type:K,reg:'KA 01 MC 5512',drv:'RAMESH',pickup:'BENGALURU OFFICE',drop:'MYSURU AND BACK',days:2,ok:90010,ck:90610,ot:'05:30',ct:'21:00',toll:520,park:100,notes:'Two day trip with one night halt.'}),
  mk({sl:108,date:'2026-12-04',kind:'air',comp:C[0],book:'ANITA RAO',type:D,reg:'KA 03 MN 2231',drv:'RAVI',xfer:'drop',pickup:'ELECTRONIC CITY',drop:AP,ot:'22:10',park:100}),
  mk({sl:109,date:'2026-12-05',kind:'out',comp:C[4],book:'KIRAN SHETTY',type:E,reg:'KA 01 AF 6163',drv:'MANJUNATH',pickup:'BENGALURU OFFICE',drop:'COORG AND BACK',days:3,ok:120000,ck:120850,ot:'06:00',ct:'20:00',toll:780,park:150,permit:200,notes:'Team outing, 3 days.'}),
  mk({sl:110,date:'2026-12-06',comp:C[2],book:'DIVYA MENON',type:E,reg:'KA 51 AB 7745',drv:'SURESH',pickup:'HSR LAYOUT',drop:'OFFICE',ok:55300,ck:55368,ot:'07:30',ct:'20:30',toll:150}),
  pceDrop()
 ]}
/* One-time: add the Power Control Equipment airport drop example (1400 + toll 125 = 1525) */
function applyDemoAddendum(){
 try{if(!localStorage.getItem('annapoorneshwari-seed111-v3')&&!duties.some(x=>x.sl===111)){duties.push(pceDrop());sv(KD,duties);localStorage.setItem('annapoorneshwari-seed111-v3','1')}}catch(e){}
}
