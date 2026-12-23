// アニメ図の土台。各図は ANIM.register(名前, factory) で登録する。
// factory(stage) -> {title:string, frames:[{cap:string}], draw(i:number):void}
//   stage: 図を描く <div class="anim-stage">。SVG は ANIM.svg() で作る。
//   draw(i): i コマ目の状態にする（何度呼ばれても同じ見た目になること）。
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var A=window.ANIM={reg:{},
  register:function(n,f){ this.reg[n]=f; if(document.body) document.querySelectorAll('.anim[data-anim]').forEach(function(b){ if(b.getAttribute('data-anim')===n && !b.firstChild) init(b); }); },
  // ANIM.svg('rect',{x:1,...},parent) / ANIM.svg('text',{...},parent,'文字')
  svg:function(tag,attrs,parent,text){
    var e=document.createElementNS(NS,tag);
    for(var k in attrs) if(attrs.hasOwnProperty(k)) e.setAttribute(k,attrs[k]);
    if(text!=null) e.textContent=text;
    if(parent) parent.appendChild(e);
    return e;
  },
  // 要素を(x,y)へ動かす（CSSの transition で滑らかに動く）
  move:function(e,x,y,s){ e.style.transform='translate('+x+'px,'+y+'px)'+(s!=null?' scale('+s+')':''); },
  show:function(e,on){ e.style.opacity=on?1:0; }
};
function calm(){ return document.body.classList.contains('calm'); }
function init(box){
  var name=box.getAttribute('data-anim'), f=A.reg[name]; if(!f) return;
  box.innerHTML='';
  var title=document.createElement('div'); title.className='anim-title';
  var stage=document.createElement('div'); stage.className='anim-stage';
  var cap=document.createElement('p'); cap.className='anim-cap'; cap.setAttribute('aria-live','polite');
  var bar=document.createElement('div'); bar.className='anim-bar';
  box.append(title,stage,cap,bar);
  var m=f(stage); title.textContent='動く図：'+(m.title||'');
  var n=m.frames.length, i=0, timer=null;
  function btn(t,fn){ var b=document.createElement('button'); b.type='button'; b.textContent=t; b.addEventListener('click',fn); bar.appendChild(b); return b; }
  var play=btn('▶ 再生',function(){ if(timer){ stop(); return; } if(i>=n-1) go(0); timer=setInterval(function(){ if(i>=n-1){ stop(); return; } go(i+1); },1700); play.textContent='❚❚ 止める'; });
  var next=btn('1コマ進む',function(){ stop(); if(i<n-1) go(i+1); });
  btn('最初から',function(){ stop(); go(0); });
  var cnt=document.createElement('span'); cnt.className='anim-cnt'; bar.appendChild(cnt);
  function stop(){ if(timer){ clearInterval(timer); timer=null; } play.textContent='▶ 再生'; }
  function go(k){ i=k; m.draw(i); cap.textContent=m.frames[i].cap; cnt.textContent=(i+1)+' / '+n; next.disabled=(i>=n-1); }
  go(calm()?n-1:0);
}
document.addEventListener('DOMContentLoaded',function(){ document.querySelectorAll('.anim[data-anim]').forEach(function(b){ if(!b.firstChild) init(b); }); });
})();
