/* theme.js - light / dark theme
   Needs (loaded before it): utils.js */
const KT='annapoorneshwari-theme-v1';
const SUN_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const MOON_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
function isDark(){const s=localStorage.getItem(KT);if(s)return s==='dark';return window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches}
function syncTheme(){const d=isDark();const s=localStorage.getItem(KT);if(s)document.documentElement.setAttribute('data-theme',s);$('themeBtn').innerHTML=d?SUN_ICO:MOON_ICO;$('themeBtn').title=d?'Switch to light theme':'Switch to dark theme'}
$('themeBtn').onclick=()=>{const next=isDark()?'light':'dark';try{localStorage.setItem(KT,next)}catch(e){}syncTheme()};
