/* tests/smoke-test.js - quick self-check you can run any time:  node tests/smoke-test.js
   It loads every script in the order listed in index.html using a pretend browser page,
   then checks start-up, the sample-data numbers and a few screens for errors.
   It does NOT replace trying the app in a real browser. */
const fs=require('fs'),vm=require('vm'),path=require('path'),crypto=require('crypto');
const ROOT=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
const ORDER=[...html.matchAll(/<script src="js\/([\w-]+)\.js"><\/script>/g)].map(m=>m[1]);

function pretendElement(){
 const store={};
 return new Proxy(function(){},{
  get(t,p){
   if(p===Symbol.toPrimitive)return()=>'';
   if(p in store)return store[p];
   if(p==='classList')return store.classList||(store.classList={add(){},remove(){},toggle(){},contains(){return false}});
   if(p==='dataset')return store.dataset||(store.dataset={});
   if(p==='style')return store.style||(store.style={});
   if(['value','innerHTML','textContent','className','title','href','src','id','type'].includes(p))return '';
   if(['checked','disabled','readOnly','isConnected'].includes(p))return false;
   if(['options','children','files','elements'].includes(p))return [];
   if(p==='length')return 0;
   if(p==='parentElement'||p==='closest'||p==='querySelector'||p==='firstChild')return p==='parentElement'?pretendElement():()=>pretendElement();
   if(p==='querySelectorAll')return()=>[];
   if(p==='getAttribute')return()=>null;
   if(p==='then')return undefined;
   return function(){};
  },
  set(t,p,v){store[p]=v;return true},has(){return true}
 });
}
function run({skip=[],local={},session={}}={}){
 const errors=[],reg={};
 const mk=init=>{const s={...init};return{getItem:k=>k in s?s[k]:null,setItem:(k,v)=>{s[k]=String(v)},removeItem:k=>{delete s[k]}}};
 const doc={getElementById:id=>reg[id]||(reg[id]=pretendElement()),createElement:()=>pretendElement(),addEventListener(){},documentElement:pretendElement(),body:pretendElement(),querySelector:()=>pretendElement(),querySelectorAll:()=>[]};
 const sb={document:doc,localStorage:mk(local),sessionStorage:mk(session),console:{log(){},info(){},warn(){},error:(...a)=>errors.push('console.error: '+a.join(' '))},
  navigator:{},TextEncoder,Uint8Array,Uint32Array,DataView,Math,Date,JSON,Object,Array,Number,String,Set,Map,Promise,Intl,
  setTimeout:()=>0,clearInterval(){},setInterval:()=>0,fetch:()=>Promise.reject(new Error('no network in test')),confirm:()=>true,
  URL:{createObjectURL:()=>'',revokeObjectURL(){}},Blob:function(){},FileReader:function(){}};
 sb.window=sb;sb.crypto=sb.window.crypto=crypto.webcrypto;sb.window.matchMedia=()=>({matches:false,addEventListener(){}});
 sb.window.scrollTo=()=>{};sb.window.addEventListener=()=>{};sb.addEventListener=()=>{};
 vm.createContext(sb);
 let loaded=0;
 for(const n of ORDER.filter(n=>!skip.includes(n))){
  try{vm.runInContext(fs.readFileSync(path.join(ROOT,'js',n+'.js'),'utf8'),sb,{filename:'js/'+n+'.js'});loaded++}
  catch(e){errors.push(`while loading js/${n}.js: ${e.message}`);break}
 }
 const get=code=>{try{return vm.runInContext(code,sb)}catch(e){errors.push(`${code} -> ${e.message}`);return undefined}};
 return{errors,get,loaded};
}
let fails=0;
const check=(name,ok,extra='')=>{console.log((ok?'PASS  ':'FAIL  ')+name+(extra?'  '+extra:''));if(!ok)fails++};
const ADMIN={'annapoorneshwari-session-v2':'admin'};

let t=run({session:ADMIN});
check('all '+ORDER.length+' scripts load in order',t.loaded===ORDER.length&&!t.errors.length,t.errors.join(' | '));
check('sample data: 7 companies, 11 trips',t.get('Object.keys(companies).length')===7&&t.get('duties.length')===11);
check('Power Control airport drop = 1400 + toll 125 = 1525',t.get('calc(duties.find(x=>x.sl===111)).total')===1525);
check('Nordson daily 8 hrs with extras = 5010',t.get('calc(duties.find(x=>x.sl===105)).total')===5010);
for(const f of ['renderRates()','openForm(null,"air")','openForm(null,"out")','openForm(duties[0])','live()','bill(111)','bill(101)','renderCal()','renderReports()','renderList()'])t.get(f);
check('screens render without errors (admin)',!t.errors.length,t.errors.join(' | '));

t=run({session:{'annapoorneshwari-session-v2':'regular'}});
check('regular (staff) sign-in state starts cleanly',t.get('currentRole')==='regular'&&!t.errors.length,t.errors.join(' | '));
check('screen switching works for staff without errors',(t.get('show("vRates")'),!t.errors.length));

t=run({});
check('signed-out start shows login without errors',t.get('currentRole')===null&&!t.errors.length,t.errors.join(' | '));

t=run({skip:['seed-demo'],session:ADMIN});
check('go-live mode (no seed-demo.js) starts empty without errors',t.get('Object.keys(companies).length')===0&&t.get('duties.length')===0&&!t.errors.length,t.errors.join(' | '));
for(const f of ['renderRates()','openForm(null,"daily")','live()','renderCal()','renderReports()','renderList()'])t.get(f);
check('go-live screens render without errors',!t.errors.length,t.errors.join(' | '));
t.get('companies["Test Co"]=blankCompany()');
check('a new company starts with all rates 0',t.get('calc(mkDuty({comp:"Test Co",type:VEH[0],pkg:"8",ok:0,ck:10,ot:"08:00",ct:"12:00"})).total')===0);

console.log(fails?`\n${fails} check(s) FAILED`:'\nAll checks passed');
process.exit(fails?1:0);
