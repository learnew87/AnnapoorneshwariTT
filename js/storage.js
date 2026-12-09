/* storage.js - reading and writing the browser storage
   Needs (loaded before it): nothing */
function ld(k){try{const r=localStorage.getItem(k);if(r)return JSON.parse(r)}catch(e){}return null}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
