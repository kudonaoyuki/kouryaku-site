// 画面の明るさ（自動／明るい／暗い）。ちらつきを防ぐため、各ページの <head> で最初に読む
(function(){
var R=document.documentElement, K='kb-theme';
function mode(){ try{ return localStorage.getItem(K)||'auto'; }catch(e){ return 'auto'; } }
function dark(){ var m=mode(); if(m!=='auto') return m==='dark';
  var t=R.getAttribute('data-theme'); if(t) return t==='dark';
  return !!(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches); }
function apply(){ var d=dark()?'dark':'light'; if(R.getAttribute('data-kb')!==d) R.setAttribute('data-kb',d); }
apply();
new MutationObserver(apply).observe(R,{attributes:true,attributeFilter:['data-theme']});
if(window.matchMedia){ var q=matchMedia('(prefers-color-scheme: dark)'); if(q.addEventListener) q.addEventListener('change',apply); }
window.KBTHEME={mode:mode,next:function(){ var a=['auto','light','dark'], m=a[(a.indexOf(mode())+1)%3]; try{ localStorage.setItem(K,m); }catch(e){} apply(); return m; }};
})();
