/* ui-bill.js - the invoice (bill) layout
   Needs (loaded before it): billing.js, config.js (logo paths) */
function tpBill(d){const m=tmodes(d);
 const row=(n,v,md,fx)=>md==='I'?`<tr><td>${n}</td><td>Included in package</td><td class="r">INCLUDED</td></tr>`:md==='F'?`<tr><td>${n}</td><td>Fixed charge</td><td class="r">${num(fx)}/-</td></tr>`:`<tr><td>${n}</td><td>As per actuals</td><td class="r">${v?num(v)+'/-':'NILL'}</td></tr>`;
 return row('Toll',d.toll,m.tm,m.ta)+row('Parking',d.park,m.pm,m.pa)+row('Permit',d.permit,'A')}
function bill(sl){
 cur=duties.find(x=>x.sl===sl);if(!cur)return;const d=cur,c=calc(d);
 $('bill').innerHTML=`<img class="wm" src="${LOGOWM}" alt="">
 <div class="in"><div class="hd"><div class="nm"><img src="${LOGO}" alt="Annapoorneshwari Tours and Travels logo"><span>Pan India Vehicle Service</span></div>
 <div class="ad"><b>#30, VNS Residence, Sagar Layout</b><br>1st Cross, BTM 4th Stage, Devarachikkanahalli<br>B. G. Road, Bangalore - 560 076<br>annapoorneshwaritravels1@gmail.com<br>info@annapoorneshwaritravels.in<br>www.annapoorneshwaritravels.in<br>Ph: 080-41258887 / 9900055563</div></div>
 <div class="bar"></div><div class="ttl"><b>TRIP DETAILS${d.kind==='out'?' – OUTSTATION':d.kind==='air'?' – AIRPORT TRANSFER':''}</b><span>Trip Sheet No: <b style="letter-spacing:0">${d.sl}</b> &nbsp;|&nbsp; Date: <b style="letter-spacing:0">${fd(d.date)}</b></span></div>
 <div class="bd"><div class="sh">Booking details</div>
 <table><tr><td class="k">Company</td><td class="v">${esc(d.comp)||'—'}</td><td class="k">Booking name</td><td class="v">${esc(d.book.toUpperCase())||'—'}</td></tr>
 <tr><td class="k">Customer name</td><td class="v">${esc(d.party.toUpperCase())||'—'}</td><td class="k">Vehicle</td><td class="v">${esc(d.type)}</td></tr>
 <tr><td class="k">Taxi regd. no</td><td class="v">${esc(d.reg)}</td><td class="k">Driver</td><td class="v">${esc(d.drv.toUpperCase())}${d.ph?' ('+esc(d.ph)+')':''}</td></tr>
 <tr><td class="k">Pickup</td><td class="v" colspan="3">${esc((d.pickup??d.pick??'').toUpperCase())||'—'}</td></tr>
 <tr><td class="k">Drop</td><td class="v" colspan="3">${esc((d.drop||'').toUpperCase())||'—'}</td></tr></table>
 ${d.kind==='air'?`<div class="sh">Transfer details</div>
 <table><tr><td class="k">Transfer type</td><td class="v">${d.xfer==='drop'?'AIRPORT DROP':'AIRPORT PICKUP'}</td><td class="k">Time</td><td class="v">${ft(d.ot)||'—'}</td></tr></table>
 `:`<div class="sh">Trip log</div>
 <table><thead><tr><th></th><th>Opening</th><th>Closing</th><th class="r">Total</th></tr></thead>
 <tr><td class="k">Kilometres</td><td>${d.ok}</td><td>${d.ck}</td><td class="r"><b>${c.km} KM</b></td></tr>
 <tr><td class="k">Time</td><td>${ft(d.ot)}</td><td>${ft(d.ct)}</td><td class="r"><b>${c.hours} HRS</b></td></tr></table>
 `}<div class="sh">Charges</div>
 <table><thead><tr><th>Description</th><th>Calculation</th><th class="r">Amount (₹)</th></tr></thead>
 ${d.kind==='air'?`<tr><td>${d.xfer==='drop'?'Airport drop':'Airport pickup'}</td><td>Fixed charge</td><td class="r">${num(c.air)}/-</td></tr>`:d.kind==='out'?`<tr><td>Kilometre charge</td><td>${c.ckm} KM X ${d.o.ork}${c.ckm>c.km?' (min '+d.o.okm+' KM/day)':''}</td><td class="r">${num(c.kmAmt)}/-</td></tr><tr><td>Driver allowance</td><td>${d.days} DAY(S) X ${d.o.oal}</td><td class="r">${num(c.al)}/-</td></tr><tr><td>Night halt</td><td>${c.nights} NIGHT(S) X ${d.o.onh}</td><td class="r">${c.nh?num(c.nh)+'/-':'NILL'}</td></tr>`:`<tr><td>${d.days>1?d.days+' days charge':'Per day charge'}</td><td>${d.r.hrs*d.days} HRS X ${d.r.km*d.days} KM</td><td class="r">${num(c.base)}/-</td></tr>
 <tr><td>Extra hours</td><td>${c.xh} HRS X ${d.r.xh}</td><td class="r">${num(c.ah)}/-</td></tr>
 <tr><td>Extra KM</td><td>${c.xk?c.xk+' KM X '+d.r.xk:'NILL'}</td><td class="r">${c.xk?num(c.ak)+'/-':'NILL'}</td></tr>
 `}
 ${tpBill(d)}
 <tr class="gt"><td colspan="2">${d.status==='cancelled'?'CANCELLED — NOT BILLABLE':'TOTAL AMOUNT'}</td><td class="r">${d.status==='cancelled'?'CANCELLED':'Rs '+num(c.total)+'/-'}</td></tr></table>
 <div class="wd">${d.status==='cancelled'?'CANCELLED — NO AMOUNT DUE':'RUPEES IN WORDS: '+words(c.total)+' RUPEES ONLY'}</div>
 <div class="sh" style="margin-top:12px">Comments / notes</div><div class="nt">${d.notes?esc(d.notes).replace(/\n/g,'<br>'):'&nbsp;'}</div></div>
 <div class="sg"><div class="l">Thank you for choosing Annapoorneshwari Tours &amp; Travels. We look forward to serving you again.</div><div class="r"><b>SRI ANNAPOORNESHWARI TOURS AND TRAVELS</b><div>Authorised signature</div></div></div>
 <div class="ft">Airport Pick &amp; Drop &nbsp;•&nbsp; Employee Transportation &nbsp;•&nbsp; Tourist Transportation &nbsp;•&nbsp; Monthly Contracts<br>100% Safe &nbsp;•&nbsp; Quick Ride &nbsp;•&nbsp; On Time Pickup &nbsp;•&nbsp; Serving Bengaluru since 2006</div></div>`;
 show('vBill');
}
