/* billing.js - all charge calculations: package, extras, airport, outstation, parking and toll rules
   Needs (loaded before it): utils.js */
function tmodes(d){const r=d.r||{};return{pm:r.pm||(r.parkM==='I'?'I':'A'),tm:r.tm||(r.tollM==='I'?'I':'A'),pa:r.pa||0,ta:r.ta||0}}
function tp(d){const m=tmodes(d);return(m.tm==='I'?0:m.tm==='F'?m.ta:(+d.toll||0))+(m.pm==='I'?0:m.pm==='F'?m.pa:(+d.park||0))+(+d.permit||0)}
function tpRows(d){const m=tmodes(d),row=(n,v,md,fx)=>`<div class="calc-row"><span>${n}${md==='F'?' (fixed)':''}</span><span>${md==='I'?'Included':inr(md==='F'?fx:(v||0))}</span></div>`;return row('Toll',d.toll,m.tm,m.ta)+row('Parking',d.park,m.pm,m.pa)+row('Permit',d.permit,'A')}
function calc(d){
 if(d.kind==='air'){const a=d.xfer==='drop'?d.r.adr:d.r.apu;return{hours:0,km:0,air:a,total:a+tp(d)}}
 let m=(+d.ct.slice(0,2))*60+(+d.ct.slice(3))-((+d.ot.slice(0,2))*60+(+d.ot.slice(3)));if(m<0)m+=1440;
 const hours=Math.ceil(m/60),km=Math.max(d.ck-d.ok,0),r=d.r,days=d.days||1;
 if(d.kind==='out'){const o=d.o,nights=Math.max(days-1,0),ckm=Math.max(km,o.okm*days),kmAmt=ckm*o.ork,al=o.oal*days,nh=o.onh*nights;return{hours,km,days,nights,ckm,kmAmt,al,nh,total:kmAmt+al+nh+tp(d)}}
 const xh=Math.max(hours-r.hrs*days,0),xk=Math.max(km-r.km*days,0);
 const base=r.pkg*days,ah=xh*r.xh,ak=xk*r.xk,total=base+ah+ak+tp(d);
 return{hours,km,xh,xk,base,ah,ak,total}}
