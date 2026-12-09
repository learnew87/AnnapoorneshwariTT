/* utils.js - small helpers: element lookup, formatting, amount in words
   Needs (loaded before it): nothing */
const $=id=>document.getElementById(id);
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const num=n=>Math.round(n).toLocaleString('en-IN');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0')};
const fd=d=>{const[y,m,x]=d.split('-');return `${x}/${m}/${y}`};
const ft=t=>{if(!t)return'';let[h,m]=t.split(':').map(Number);const a=h>=12?'PM':'AM';h=h%12||12;return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+a};
function words(n){const a=['','ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE','THIRTEEN','FOURTEEN','FIFTEEN','SIXTEEN','SEVENTEEN','EIGHTEEN','NINETEEN'],b=['','','TWENTY','THIRTY','FORTY','FIFTY','SIXTY','SEVENTY','EIGHTY','NINETY'];
 const t=x=>x<20?a[x]:b[Math.floor(x/10)]+(x%10?' '+a[x%10]:'');
 const h=x=>x>=100?a[Math.floor(x/100)]+' HUNDRED'+(x%100?' AND '+t(x%100):''):t(x);
 if(n===0)return'ZERO';let s='';const parts=[[10000000,'CRORE'],[100000,'LAKH'],[1000,'THOUSAND']];
 for(const[v,l]of parts){if(n>=v){s+=t(Math.floor(n/v))+' '+l+' ';n%=v}}
 if(n>0)s+=(s&&n<100?'AND ':'')+h(n);return s.trim()}
