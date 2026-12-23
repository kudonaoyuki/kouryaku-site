// 図をスマホの幅に合わせる：左右に分かれた図は上下に並べ替え、まわりの余白を切る。どう動かすかは fit/volN.js に書いてある
(function(){
'use strict';
var SK={defs:1,style:1,title:1,desc:1,marker:1,clippath:1,lineargradient:1,radialgradient:1,pattern:1,mask:1};
function els(svg){ var f=function(p){ return Array.prototype.filter.call(p.children,function(e){ return !SK[e.tagName.toLowerCase()]; }); }, a=f(svg), n=0;
  while(a.length<5&&a.some(function(e){ return e.tagName.toLowerCase()==='g'&&!e.getAttribute('transform'); })&&n++<4) a=a.reduce(function(r,e){ return r.concat(e.tagName.toLowerCase()==='g'&&!e.getAttribute('transform')?f(e):[e]); },[]); return a; }
function figs(){ return document.querySelectorAll('main figure svg'); }
window.FIGFIT={els:els,figs:figs,run:function(D){ if(Math.min(innerWidth,document.documentElement.clientWidth)>600) return; var L=figs(); Object.keys(D).forEach(function(i){ var s=L[i], d=D[i]; if(!s||s.__fit) return; s.__fit=1; var a=els(s); if(d.n&&a.length!==d.n) return;
  s.setAttribute('viewBox',d.v); var v=d.v.split(' '); if(s.hasAttribute('width')){ s.setAttribute('width',v[2]); s.setAttribute('height',v[3]); }
  if(d.s){ var T=s.querySelectorAll('text'); if(T.length===d.nt) d.s.forEach(function(g){ g[3].forEach(function(k){ T[k].setAttribute('transform','translate('+(g[1]*(1-g[0])).toFixed(2)+' '+(g[2]*(1-g[0])).toFixed(2)+') scale('+g[0]+')'); }); }); }
  (d.m||[]).forEach(function(m){ m[2].forEach(function(k){ var e=a[k], t=e.getAttribute('transform'); e.setAttribute('transform','translate('+m[0]+' '+m[1]+')'+(t?' '+t:'')); }); });
  (d.h||[]).forEach(function(k){ a[k].style.display='none'; });
  (d.b||[]).forEach(function(k){ var e=a[k]; e.setAttribute('x',v[0]); e.setAttribute('y',v[1]); e.setAttribute('width',v[2]); e.setAttribute('height',v[3]); });
  if(s.style.getPropertyValue('--mw')) s.style.setProperty('--mw',Math.round(Math.max(v[2]*1.35,520))+'px'); }); }};
var m=location.pathname.match(/(vol\d+)\/([^\/]+)\.html$/), p=document.body.getAttribute('data-p')||(m?m[1]+'/'+m[2]+'.html':''); if(window.FIT&&FIT[p]) window.FIGFIT.run(FIT[p]);
})();
