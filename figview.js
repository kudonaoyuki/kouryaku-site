// 図を画面いっぱいで見る：横長の図はスマホでは横向きに置く。指2本で拡大、1本で移動、下へ払うか×で閉じる
(function(){
'use strict';
var calm=function(){ return document.body.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches; };
function el(t,c,x){ var e=document.createElement(t); if(c) e.className=c; if(x!=null) e.textContent=x; return e; }
window.FIGVIEW=function(g,cap){
  var rot=0, bw, bh, s=1, x=0, y=0, P=new Map(), d0=0, s0=1, mv=0, last=0, open=true, back=document.activeElement, vb=g.viewBox&&g.viewBox.baseVal;
  var ar=vb&&vb.width?vb.width/vb.height:(g.naturalWidth/g.naturalHeight||1.6);
  var v=el('div','fv'), st=el('div','fv-st'), bar=el('div','fv-bar'), c=g.cloneNode(true), t=el('p','fv-cap',cap||''), r=el('button',null,'向きを変える'), z=el('button',null,'閉じる');
  v.setAttribute('role','dialog'); v.setAttribute('aria-modal','true'); v.setAttribute('aria-label',cap||'図'); r.type=z.type='button';
  c.removeAttribute('width'); c.removeAttribute('height'); c.removeAttribute('style'); c.setAttribute('class','fv-fig'); if(c.removeAttribute) c.removeAttribute('loading');
  c.querySelectorAll&&c.querySelectorAll('.fp-h').forEach(function(n){ n.classList.remove('fp-h'); });
  st.appendChild(c); bar.appendChild(r); bar.appendChild(z); v.appendChild(st); if(cap) v.appendChild(t); v.appendChild(bar); document.body.appendChild(v); document.documentElement.style.overflow='hidden';
  function size(){ var W=st.clientWidth-16, H=st.clientHeight-16, a=rot?H:W, b=rot?W:H; bw=Math.min(a,b*ar); bh=bw/ar; c.style.width=bw+'px'; c.style.height=bh+'px'; }
  function put(anim){ c.style.transition=anim&&!calm()?'transform .38s cubic-bezier(.22,1,.36,1)':'none'; c.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) rotate('+(rot?90:0)+'deg) scale('+s+')'; }
  function clamp(){ var w=(rot?bh:bw)*s, h=(rot?bw:bh)*s, mx=Math.max(0,(w-st.clientWidth)/2+8), my=Math.max(0,(h-st.clientHeight)/2+8); x=Math.max(-mx,Math.min(mx,x)); y=Math.max(-my,Math.min(my,y)); }
  function gain(){ var W=st.clientWidth, H=st.clientHeight; return Math.min(H,W*ar)/Math.min(W,H*ar); }
  rot=gain()>1.15?1:0; size(); if(gain()<1.02&&!rot) r.hidden=true;
  // 押した図の場所から広がる
  var a=g.getBoundingClientRect(), b=st.getBoundingClientRect(), wasR=rot; rot=0; x=a.left+a.width/2-(b.left+b.width/2); y=a.top+a.height/2-(b.top+b.height/2); s=a.width/bw; put(false); c.getBoundingClientRect(); v.classList.add('on'); rot=wasR; x=y=0; s=1; put(true);
  function close(){ if(!open) return; open=false; document.removeEventListener('keydown',key); window.removeEventListener('resize',rs); document.documentElement.style.overflow=''; a=g.getBoundingClientRect(); rot=0; x=a.left+a.width/2-(b.left+b.width/2); y=a.top+a.height/2-(b.top+b.height/2); s=a.width/bw; put(true); v.classList.remove('on'); setTimeout(function(){ v.remove(); },calm()?0:260); if(back&&back.focus) back.focus({preventScroll:true}); }
  function key(e){ if(e.key==='Escape') close(); if(e.key==='Tab'){ e.preventDefault(); (document.activeElement===z&&!r.hidden?r:z).focus(); } }
  function rs(){ size(); x=y=0; s=1; put(false); }
  document.addEventListener('keydown',key); window.addEventListener('resize',rs); z.addEventListener('click',close); r.addEventListener('click',function(){ rot=rot?0:1; size(); x=y=0; s=1; put(true); }); z.focus({preventScroll:true});
  st.addEventListener('pointerdown',function(e){ st.setPointerCapture(e.pointerId); P.set(e.pointerId,[e.clientX,e.clientY]); if(P.size===1) mv=0; if(P.size===2){ var q=[...P.values()]; d0=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])||1; s0=s; mv=99; } });
  st.addEventListener('pointermove',function(e){ var p=P.get(e.pointerId); if(!p) return; var dx=e.clientX-p[0], dy=e.clientY-p[1]; mv+=Math.abs(dx)+Math.abs(dy);
    if(P.size===2){ var q0=[...P.values()], m0=[(q0[0][0]+q0[1][0])/2,(q0[0][1]+q0[1][1])/2]; P.set(e.pointerId,[e.clientX,e.clientY]); var q=[...P.values()], m=[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2], n=Math.max(.8,Math.min(6,s0*Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1])/d0)), cx=b.left+b.width/2, cy=b.top+b.height/2; x=m[0]-cx-(m0[0]-cx-x)*n/s; y=m[1]-cy-(m0[1]-cy-y)*n/s; s=n; put(false); return; }
    P.set(e.pointerId,[e.clientX,e.clientY]); x+=dx; y+=dy; put(false); });
  function up(e){ if(!P.has(e.pointerId)) return; P.delete(e.pointerId); if(P.size) return; if(s<=1.02&&y>110&&e.type==='pointerup'&&y>Math.abs(x)){ close(); return; }
    if(mv<8&&e.type==='pointerup'){ var n=Date.now(); if(n-last<320){ last=0; if(s>1.05){ s=1; x=y=0; } else { var cx=b.left+b.width/2, cy=b.top+b.height/2; x=-(e.clientX-cx)*1.4; y=-(e.clientY-cy)*1.4; s=2.4; } } else last=n; }
    if(s<1){ s=1; } clamp(); put(true); }
  st.addEventListener('pointerup',up); st.addEventListener('pointercancel',up);
  st.addEventListener('wheel',function(e){ e.preventDefault(); var n=Math.max(1,Math.min(6,s*Math.exp(-e.deltaY*.002))), cx=b.left+b.width/2, cy=b.top+b.height/2; x=e.clientX-cx-(e.clientX-cx-x)*n/s; y=e.clientY-cy-(e.clientY-cy-y)*n/s; s=n; clamp(); put(false); },{passive:false});
};
})();
