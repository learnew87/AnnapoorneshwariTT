/* state.js - the few values shared across the app (current trip, mode, role)
   Needs (loaded before it): config.js */
let companies,duties,editing=null,cur=null,kind='daily',curRate={pm:'A',pa:0,tm:'A',ta:0},currentRole=null;
