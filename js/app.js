/* app.js - start-up. Loaded last. */
loadData();
syncTheme();
syncAuth();
(function(){const t=document.createElement('div');t.className='ver-tag noprint';t.textContent='v'+APP_VERSION;document.body.appendChild(t)})();
console.info('Annapoorneshwari Billing v'+APP_VERSION+' loaded');
