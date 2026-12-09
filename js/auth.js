/* auth.js - sign-in, Admin and Regular roles, lockout, Account Security
   Needs (loaded before it): storage.js, state.js, ui-*.js (called at run time) */
const KAUTH='annapoorneshwari-auth-v3',KSESS='annapoorneshwari-session-v2';
let fallbackSessionRole=null;
function readSessionRole(){try{return sessionStorage.getItem(KSESS)}catch(e){return fallbackSessionRole}}
function writeSessionRole(role){try{sessionStorage.setItem(KSESS,role)}catch(e){fallbackSessionRole=role}}
function clearSessionRole(){try{sessionStorage.removeItem(KSESS)}catch(e){}fallbackSessionRole=null}
function sha256(str){
 const bytes=new TextEncoder().encode(str);
 const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
 const H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
 const l=bytes.length,bitLen=l*8,padLen=Math.ceil((l+9)/64)*64,buf=new Uint8Array(padLen);
 buf.set(bytes);buf[l]=0x80;
 const dv=new DataView(buf.buffer);dv.setUint32(padLen-4,bitLen>>>0);dv.setUint32(padLen-8,Math.floor(bitLen/0x100000000));
 const r=(n,x)=>(x>>>n)|(x<<(32-n)),w=new Uint32Array(64);
 for(let i=0;i<padLen;i+=64){
  for(let j=0;j<16;j++)w[j]=dv.getUint32(i+j*4);
  for(let j=16;j<64;j++){const s0=r(7,w[j-15])^r(18,w[j-15])^(w[j-15]>>>3),s1=r(17,w[j-2])^r(19,w[j-2])^(w[j-2]>>>10);w[j]=(w[j-16]+s0+w[j-7]+s1)>>>0}
  let[a,b,c,d,e,f,g,h]=H;
  for(let j=0;j<64;j++){
   const S1=r(6,e)^r(11,e)^r(25,e),ch=(e&f)^((~e)&g),t1=(h+S1+ch+K[j]+w[j])>>>0;
   const S0=r(2,a)^r(13,a)^r(22,a),maj=(a&b)^(a&c)^(b&c),t2=(S0+maj)>>>0;
   h=g;g=f;f=e;e=(d+t1)>>>0;d=c;c=b;b=a;a=(t1+t2)>>>0;
  }
  H[0]=(H[0]+a)>>>0;H[1]=(H[1]+b)>>>0;H[2]=(H[2]+c)>>>0;H[3]=(H[3]+d)>>>0;H[4]=(H[4]+e)>>>0;H[5]=(H[5]+f)>>>0;H[6]=(H[6]+g)>>>0;H[7]=(H[7]+h)>>>0;
 }
 return Array.from(H,x=>x.toString(16).padStart(8,'0')).join('');
}
function mkSalt(){const a=new Uint8Array(12);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);return Array.from(a,x=>x.toString(16).padStart(2,'0')).join('')}
function defaultAccount(role){const admin=role==='admin',salt=admin?'att-2006-default':'att-2006-regular',user=admin?'admin':'staff',pass=admin?'AnnA#Adm-7421':'AnnA#Stf-5836';return{user,salt,hash:sha256(salt+':'+pass),custom:false}}
/* Only passwords the user has actually set are stored. Default accounts always come from the code,
   so a stale saved default can never disagree with the real default password. */
function getAccounts(){
 const saved=ld(KAUTH)||{},ok=a=>a&&a.user&&a.salt&&a.hash&&a.custom===true;
 return{admin:ok(saved.admin)?saved.admin:defaultAccount('admin'),regular:ok(saved.regular)?saved.regular:defaultAccount('regular')};
}
try{['annapoorneshwari-auth-v1','annapoorneshwari-auth-v2','annapoorneshwari-lock-v1'].forEach(k=>localStorage.removeItem(k))}catch(e){}
let accounts=getAccounts();
const KLOCK='annapoorneshwari-lock-v2',TIERS=[15,60,300],PER=5;
let lockTimer=null;
function getLock(){const l=ld(KLOCK);return l&&typeof l.fails==='number'?l:{fails:0,until:0}}
function setLock(l){sv(KLOCK,l)}
function fmtWait(sec){return sec>=60?Math.floor(sec/60)+'m '+String(sec%60).padStart(2,'0')+'s':sec+'s'}
function registerFail(){const l=getLock();l.fails++;let delay=0;if(l.fails%PER===0){delay=TIERS[Math.min(l.fails/PER-1,TIERS.length-1)];l.until=Date.now()+delay*1000}setLock(l);return{l,delay}}
function lockTick(){
 const l=getLock(),rem=Math.ceil((l.until-Date.now())/1000),err=$('loginErr'),btn=$('loginBtn');
 clearInterval(lockTimer);
 if(rem>0){btn.disabled=true;err.textContent='Too many failed attempts. Try again in '+fmtWait(rem)+'.';err.classList.remove('hidden');lockTimer=setInterval(lockTick,1000)}
 else{btn.disabled=false;if(l.until)err.classList.add('hidden')}
}
function syncAuth(){
 const stored=readSessionRole();currentRole=(stored==='admin'||stored==='regular')?stored:null;const authed=!!currentRole;
 $('vAuth').classList.toggle('hidden',authed);
 $('appShell').classList.toggle('hidden',!authed);
   $('secModal').classList.add('hidden');
 if(authed){
    $('nRates').classList.toggle('hidden',currentRole!=='admin');renderRates();renderList();renderReports();if(currentRole!=='admin')show('vList');
    accounts=getAccounts();if(!accounts[currentRole].custom)setTimeout(()=>{openSec();$('secMsg').textContent='You are signed in with the default password. Please set your own now.';$('secMsg').classList.remove('hidden')},250);
 }else{
   $('nRates').classList.add('hidden');accounts=getAccounts();
   
  $('loginPass').value='';
  $('loginErr').classList.add('hidden');
  lockTick();setTimeout(()=>$('loginUser').focus(),40);
 }
}
$('authThemeBtn').onclick=()=>$('themeBtn').click();
$('togglePass').onclick=()=>{
 const p=$('loginPass'),showP=p.type==='password';
 p.type=showP?'text':'password';
 $('togglePass').setAttribute('aria-label',showP?'Hide password':'Show password');
};
$('loginForm').onsubmit=e=>{
 e.preventDefault();
 const err=$('loginErr'),l=getLock();
 if(Date.now()<l.until){lockTick();return}
  const u=$('loginUser').value.trim(),p=$('loginPass').value,match=Object.entries(getAccounts()).find(([,a])=>u.toLowerCase()===a.user.toLowerCase()&&sha256(a.salt+':'+p)===a.hash);
  if(match){
  setLock({fails:0,until:0});
   writeSessionRole(match[0]);
  syncAuth();
 }else{
  const f=registerFail();
  $('loginPass').value='';
  if(f.delay){lockTick()}
  else{
   const left=PER-(f.l.fails%PER);
   err.textContent='Invalid username or password. '+left+(left===1?' attempt':' attempts')+' left before a temporary lock.';
   err.classList.remove('hidden');$('loginPass').focus();
  }
 }
};
 $('lockBtn').onclick=()=>{clearSessionRole();syncAuth()};
function openSec(){
 $('secCurPass').value='';$('secNewPass').value='';$('secConfPass').value='';
 accounts=getAccounts();$('secNewUser').value=(accounts[currentRole]||accounts.admin).user;$('secEmail').value=currentRole==='admin'?'Admin':'Regular user';
 $('staffResetTools').classList.toggle('hidden',currentRole!=='admin');$('staffResetForm').classList.add('hidden');$('staffResetForm').reset();$('staffResetUser').textContent=accounts.regular.user;
 $('staffResetMsg').classList.add('hidden');$('staffResetErr').classList.add('hidden');
 $('secErr').classList.add('hidden');$('secMsg').classList.add('hidden');
 $('secModal').classList.remove('hidden');
 setTimeout(()=>$('secCurPass').focus(),40);
}
$('secBtn').onclick=openSec;
$('staffResetToggle').onclick=()=>{$('staffResetForm').classList.toggle('hidden');$('staffResetMsg').classList.add('hidden');$('staffResetErr').classList.add('hidden')};
$('cancelStaffReset').onclick=()=>{$('staffResetForm').reset();$('staffResetForm').classList.add('hidden')};
$('staffResetForm').onsubmit=e=>{
 e.preventDefault();const err=$('staffResetErr'),msg=$('staffResetMsg');err.classList.add('hidden');msg.classList.add('hidden');
 if(currentRole!=='admin'){err.textContent='Only an admin can reset the staff password.';err.classList.remove('hidden');return}
 accounts=getAccounts();const adminPass=$('staffResetAdminPass').value,newPass=$('staffNewPass').value,confirmPass=$('staffConfirmPass').value;
 if(sha256(accounts.admin.salt+':'+adminPass)!==accounts.admin.hash){err.textContent='Admin password is incorrect.';err.classList.remove('hidden');return}
 if(newPass.length<6){err.textContent='New staff password must be at least 6 characters.';err.classList.remove('hidden');return}
 if(newPass!==confirmPass){err.textContent='New staff passwords do not match.';err.classList.remove('hidden');return}
 const salt=mkSalt();accounts.regular={...accounts.regular,salt,hash:sha256(salt+':'+newPass),custom:true};sv(KAUTH,accounts);
 $('staffResetUser').textContent=accounts.regular.user;$('staffResetForm').reset();msg.textContent='Staff password reset successfully.';msg.classList.remove('hidden');
};
$('closeSec').onclick=$('cancelSec').onclick=()=>$('secModal').classList.add('hidden');
$('secModal').onclick=e=>{if(e.target===$('secModal'))$('secModal').classList.add('hidden')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('secModal').classList.contains('hidden'))$('secModal').classList.add('hidden')});
$('secForm').onsubmit=e=>{
 e.preventDefault();
 const err=$('secErr'),msg=$('secMsg');
 err.classList.add('hidden');msg.classList.add('hidden');
 const curP=$('secCurPass').value,u=$('secNewUser').value.trim(),np=$('secNewPass').value,cp=$('secConfPass').value;
  accounts=getAccounts();const a=accounts[currentRole]||accounts.admin;
 if(sha256(a.salt+':'+curP)!==a.hash){err.textContent='Current password is incorrect.';err.classList.remove('hidden');return}
 if(u.length<2){err.textContent='Username must be at least 2 characters.';err.classList.remove('hidden');return}
  if(Object.entries(accounts).some(([role,other])=>role!==currentRole&&other.user.toLowerCase()===u.toLowerCase())){err.textContent='That username is already used by the other account.';err.classList.remove('hidden');return}
 if(np.length<6){err.textContent='New password must be at least 6 characters.';err.classList.remove('hidden');return}
 if(np!==cp){err.textContent='New passwords do not match.';err.classList.remove('hidden');return}
 const salt=mkSalt();
  accounts[currentRole]={user:u,salt,hash:sha256(salt+':'+np),custom:true};sv(KAUTH,accounts);
 msg.textContent='Credentials updated successfully.';msg.classList.remove('hidden');
 $('secCurPass').value='';$('secNewPass').value='';$('secConfPass').value='';
 setTimeout(()=>$('secModal').classList.add('hidden'),1100);
};
