// 学習の記録（問題・単語・読んだ章）をまとめて扱う。全ページで共通に使う
// ・記録はこの端末に保存し、サインインしていれば自分専用の置き場所にも写して、スマホとPCでそろえる
(function(){
'use strict';
var KD='kouryaku-drill-v1', KT='kouryaku-tango-v1', KR='kouryaku-read-v1', KL='kouryaku-lab-v1', KDEV='kouryaku-device';

var ok=true;
function get(k){ try{ return JSON.parse(localStorage.getItem(k)||'{}')||{}; }catch(e){ return {}; } }
function put(k,v){ if(!ok) return false; try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ ok=false; return false; } }
function canSave(){ try{ localStorage.setItem('kb-test','1'); localStorage.removeItem('kb-test'); return ok; }catch(e){ return false; } }
var dev=(function(){ var d; try{ d=localStorage.getItem(KDEV); if(!d){ d='d'+Math.random().toString(36).slice(2,9); localStorage.setItem(KDEV,d); } }catch(e){ d='d0'; } return d; })();

/* ---- 復習の間隔 ----
   記録は [正解の回数, 間違いの回数, 最後に解いた時刻, 段, 次に出す時刻, 間違いリスト(1/0)]
   正解するたびに段が上がり、1日→3日→7日→14日→30日→60日と間隔が広がる。間違えると最初に戻る */
var DAYS=[0,1,3,7,14,30,60], DAY=864e5;
function sod(t){ var d=new Date(t); d.setHours(0,0,0,0); return d.getTime(); }
function dueAfter(box,now){ return box<=0?now:sod(now)+DAYS[Math.min(box,6)]*DAY; }
function grade(e,good,now){
  now=now||Date.now(); e=(e||[0,0,0,0,0,0]).slice();
  var fresh=!(e[0]+e[1]);
  if(good){
    e[0]++;
    if(fresh) e[3]=2;                                  // 初めてで正解 → 3日後
    else if(!e[3]) e[3]=1;                             // 間違えた後の正解 → 明日もう一度
    else if(now>=e[4]) e[3]=Math.min(6,e[3]+1);        // 予定の日に正解 → 次の段
    else { e[2]=now; return e; }                       // 予定より早い → 間隔はそのまま
    e[4]=dueAfter(e[3],now); if(e[3]>=2) e[5]=0;       // 日をあけて2回正解したら、間違いリストから外す
  }else{ e[1]++; e[3]=0; e[4]=now; e[5]=1; }
  e[2]=now; return e;
}
function isDue(e,now){ return !!e && (e[0]+e[1])>0 && e[4]<=(now||Date.now()); }

/* ---- 記録を合わせる（新しいほうを残す） ---- */
function sum(o){ var n=0; for(var k in o) n+=o[k]||0; return n; }
function maxBy(a,b){ var o={}; [a||{},b||{}].forEach(function(x){ for(var k in x) o[k]=Math.max(o[k]||0,x[k]||0); }); return o; }
function newer(a,b,reset){ var o={}; [a||{},b||{}].forEach(function(x){ for(var k in x){ var e=x[k]; if(!e||(e[2]||0)<reset) continue; var c=o[k]; if(!c||e[2]>c[2]||(e[2]===c[2]&&(e[0]+e[1])>(c[0]+c[1]))) o[k]=e; } }); return o; }
function upD(r){                                        // 前の形の記録を、今の形に直す
  if(r.v===2) return r;
  var n={v:2,s:{},tr:r.tr||{},best:r.best||0,xpBy:{},bossBy:{},reset:0}, w=r.w||{};
  Object.keys(r.s||{}).forEach(function(id){ var e=r.s[id], bad=w[id]||!e[0]; n.s[id]=bad?[e[0],e[1],e[2]||1,0,0,1]:[e[0],e[1],e[2]||1,2,sod(e[2]||Date.now())+3*DAY,0]; });
  if(r.xp) n.xpBy[dev]=r.xp; if(r.boss) n.bossBy[dev]=r.boss; return n;
}
function mergeD(a,b){ a=upD(a); b=upD(b); var rs=Math.max(a.reset||0,b.reset||0), A=(a.reset||0)>=rs?a:{}, B=(b.reset||0)>=rs?b:{}, tr={};
  [A.tr||{},B.tr||{}].forEach(function(x){ for(var k in x) tr[k]=tr[k]?Math.min(tr[k],x[k]):x[k]; });
  return {v:2,s:newer(a.s,b.s,rs),tr:tr,best:Math.max(A.best||0,B.best||0),xpBy:maxBy(A.xpBy,B.xpBy),bossBy:maxBy(A.bossBy,B.bossBy),reset:rs}; }
function upT(r){ if(r.v===2) return r; var n={v:2,m:{},reset:0}, now=Date.now();
  Object.keys(r.k||{}).forEach(function(t,i){ n.m[t]=r.k[t]===1?[1,0,1,2,sod(now)+(i%5)*DAY,0]:[0,1,1,0,0,1]; }); return n; }
function mergeT(a,b){ a=upT(a); b=upT(b); var rs=Math.max(a.reset||0,b.reset||0); return {v:2,m:newer(a.m,b.m,rs),reset:rs}; }
function mergeR(a,b){ var o={v:1,done:{},pos:{},last:null};
  [a,b].forEach(function(x){ for(var k in x.done||{}) if(!o.done[k]||Math.abs(x.done[k])>Math.abs(o.done[k])) o.done[k]=x.done[k];   // 取り消しはマイナスの時刻
    for(var p in x.pos||{}) if(!o.pos[p]||x.pos[p][1]>o.pos[p][1]) o.pos[p]=x.pos[p];
    if(x.last&&(!o.last||x.last.t>o.last.t)) o.last=x.last; }); return o; }

// 練習画面：[今の課題, 全部の数, 時刻, 最後までできたことがあるか]
function mergeL(a,b){ var o={v:1,s:{}}; [a||{},b||{}].forEach(function(x){ for(var k in x.s||{}){ var e=x.s[k],c=o.s[k]; if(!Array.isArray(e)) continue; var f=Math.max(c?c[3]||0:0,e[3]||0); o.s[k]=(!c||e[2]>c[2]?e:c).slice(0,3).concat([f]); } }); return o; }

/* ---- 問題集の記録 ---- */
function view(r){ /* xp・boss は昔の記録を消さないためだけに残す */ r.xp=sum(r.xpBy); r.boss=sum(r.bossBy); return r; }
function strip(r){ return {v:2,s:r.s,tr:r.tr,best:r.best,xpBy:r.xpBy,bossBy:r.bossBy,reset:r.reset||0}; }
function load(){ return view(mergeD(get(KD),{v:2})); }
function save(rec){
  var dx=rec.xp-sum(rec.xpBy), db=rec.boss-sum(rec.bossBy);
  if(dx) rec.xpBy[dev]=Math.max(0,(rec.xpBy[dev]||0)+dx); if(db) rec.bossBy[dev]=Math.max(0,(rec.bossBy[dev]||0)+db);
  var m=mergeD(get(KD),strip(rec)), r=put(KD,m); view(m); for(var k in m) rec[k]=m[k]; touch('drill'); return r;
}
function reset(){ put(KD,{v:2,s:{},tr:{},best:0,xpBy:{},bossBy:{},reset:Date.now()}); touch('drill'); }
function answer(id,good){ var r=load(); r.s[id]=grade(r.s[id],good); save(r); return r.s[id]; }
/* ---- 単語帳・読んだ章 ---- */
function loadT(){ return mergeT(get(KT),{v:2}); }
function saveT(r){ var m=mergeT(get(KT),r); put(KT,m); r.m=m.m; touch('tango'); }
function resetT(){ put(KT,{v:2,m:{},reset:Date.now()}); touch('tango'); }
function loadR(){ return mergeR(get(KR),{}); }
function saveR(r,quiet){ var m=mergeR(get(KR),r); put(KR,m); if(!quiet) touch('read'); }
function setDone(p,on){ var r=loadR(); r.done[p]=on?Date.now():-Date.now(); put(KR,r); touch('read'); }

function loadL(){ return mergeL(get(KL),{}); }
function saveL(r){ put(KL,mergeL(get(KL),r)); touch('lab'); }

/* ---- スマホとPCでそろえる（自分だけが読める場所に写す） ---- */
var MG={drill:[KD,mergeD],tango:[KT,mergeT],read:[KR,mergeR],lab:[KL,mergeL]}, ref=null, dirty={}, busy=false, tm=null, st='wait';
function state(s){ st=s; try{ document.dispatchEvent(new CustomEvent('kouryaku:sync',{detail:s})); }catch(e){} }
function touch(k){ dirty[k]=1; if(ref){ clearTimeout(tm); tm=setTimeout(flush,4000); } }
function pull(k){
  return ref(k).get().then(function(snap){
    if(snap.metadata&&snap.metadata.fromCache) throw {code:'cache'};
    var far={}; if(snap.exists){ try{ far=JSON.parse((snap.data()||{}).j||'{}'); }catch(e){} }
    var here=get(MG[k][0]), a=JSON.stringify(here), m=MG[k][1](here,far), b=JSON.stringify(m), c=JSON.stringify(far);
    if(b!==a){ put(MG[k][0],m); if(Object.keys(far).length) try{ document.dispatchEvent(new Event('kouryaku:synced')); }catch(e){} }
    return {push:b!==c&&(snap.exists||Object.keys(here).length>0),j:b};
  });
}
function flush(){
  if(!ref||busy) return; var ks=Object.keys(dirty); if(!ks.length) return; busy=true; dirty={}; state('save');
  ks.reduce(function(p,k){ return p.then(function(){ return pull(k); }).then(function(r){ if(r.push) return ref(k).set({j:r.j,t:Date.now()}); }); },Promise.resolve())
    .then(function(){ busy=false; state('on'); if(Object.keys(dirty).length) touch(Object.keys(dirty)[0]); },function(e){ busy=false; ks.forEach(function(k){ dirty[k]=1; }); state(e&&e.code==='invalid_argument'?'none':'err'); if(e&&(e.code==='unavailable'||e.code==='cache')) tm=setTimeout(flush,30000); });
}
function start(){
  if(!(window.claude&&typeof claude.use==='function')){ state('none'); return; }
  Promise.all([claude.use('db'),claude.use('user')]).then(function(a){
    if(!a[0]||!a[1]) return null; return Promise.resolve(a[1].id()).then(function(id){ return id?[a[0],id]:null; });
  }).then(function(x){
    if(!x){ state('none'); return; }
    ref=function(k){ return x[0].doc('data/users/'+x[1]+'/'+k); };
    dirty={drill:1,tango:1,read:1,lab:1}; flush();
  }).catch(function(){ state('none'); });
}
document.addEventListener('visibilitychange',function(){ if(document.hidden){ clearTimeout(tm); flush(); } });
setTimeout(start,0);

/* ---- 引き継ぎコード（コピーして別の端末に貼り付ける） ---- */
function exportCode(){ var t=JSON.stringify({drill:mergeD(get(KD),{v:2}),tango:mergeT(get(KT),{v:2}),read:loadR(),lab:loadL()}), b=new TextEncoder().encode(t), s=''; for(var i=0;i<b.length;i+=8192) s+=String.fromCharCode.apply(null,b.subarray(i,i+8192)); return 'KOURYAKU1:'+btoa(s); }
function importCode(c){ c=String(c||'').replace(/\s+/g,''); if(c.indexOf('KOURYAKU1:')!==0) return false;
  try{ var s=atob(c.slice(10)), b=new Uint8Array(s.length); for(var i=0;i<s.length;i++) b[i]=s.charCodeAt(i); var o=JSON.parse(new TextDecoder().decode(b));
    ['drill','tango','read','lab'].forEach(function(k){ if(o[k]&&typeof o[k]==='object'){ put(MG[k][0],MG[k][1](get(MG[k][0]),o[k])); touch(k); } }); return true; }catch(e){ return false; } }

// 画面の上に小さく出るお知らせ
function toast(html){
  var box=document.getElementById('toasts');
  if(!box){ box=document.createElement('div'); box.id='toasts'; box.setAttribute('aria-live','polite'); document.body.appendChild(box); }
  var t=document.createElement('div'); t.className='toast'; t.innerHTML=html; box.appendChild(t);
  setTimeout(function(){ t.classList.add('bye'); setTimeout(function(){ t.remove(); },400); },2600);
}
// 「本当に消しますか」を、ボタンの2度押しで確かめる（この画面では確認の窓が出せないため）
function confirmBtn(btn,ask,run){ var lab=btn.textContent, on=false, t=null;
  btn.addEventListener('click',function(){ if(!on){ on=true; btn.textContent=ask; btn.classList.add('danger'); t=setTimeout(function(){ on=false; btn.textContent=lab; btn.classList.remove('danger'); },5000); return; }
    clearTimeout(t); on=false; btn.textContent=lab; btn.classList.remove('danger'); run(); }); }
window.PLAYER={load:load,save:save,reset:reset,answer:answer,grade:grade,isDue:isDue,canSave:canSave,toast:toast,confirmBtn:confirmBtn,
  loadT:loadT,saveT:saveT,resetT:resetT,loadR:loadR,saveR:saveR,setDone:setDone,loadL:loadL,saveL:saveL,exportCode:exportCode,importCode:importCode,syncState:function(){ return st; },
  _:{mergeD:mergeD,mergeT:mergeT,mergeR:mergeR,mergeL:mergeL,upD:upD,upT:upT}};
})();
