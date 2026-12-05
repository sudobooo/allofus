/* #allofus site — lang.js — v1.0.0 — 05/12/2026 */
(function(){var h=document.documentElement,k='allofus_lang';
var l=localStorage.getItem(k)||((navigator.language||'').toLowerCase().indexOf('ro')==0?'ro':'en');
function set(x){h.classList.toggle('ro',x=='ro');h.lang=x;try{localStorage.setItem(k,x)}catch(e){}
document.querySelectorAll('.lang').forEach(function(b){b.textContent=x=='ro'?'EN':'RO'})}
set(l);document.addEventListener('click',function(e){if(e.target.classList.contains('lang'))set(h.classList.contains('ro')?'en':'ro')})})();
