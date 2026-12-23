// 1巻 第4章 4-4：送る側は層を下りるごとに札（ヘッダ）が前につき、受け取る側は下の層から外していく（図4-2と本文に合わせる）
ANIM.register('encap',function(stage){
  var S=ANIM.svg, W=640, H=340;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'カプセル化：層を下りるごとに札がつき、受け取る側で外れていく動く図'},stage);
  var LX=111, RX=529, CX=320;
  var rows=[61,117,173,229];   // 上から：アプリケーション・トランスポート・インターネット・ネットワークインタフェース
  var names=[['アプリケーション層'],['トランスポート層'],['インターネット層'],['ネットワーク','インタフェース層']];
  S('text',{x:LX,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'送る側（上→下）');
  S('text',{x:CX,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'TCP/IPの層');
  S('text',{x:RX,y:22,'text-anchor':'middle','class':'a-lbl'},svg,'受け取る側（下→上）');
  // 層の段（左右の黄色は「いまこの層」）
  var hlL=[], hlR=[];
  rows.forEach(function(y,k){
    S('rect',{x:2,y:y-25,width:636,height:50,rx:8,fill:'#f7f9fd',stroke:'#dbe3f1'},svg);
    hlL.push(S('rect',{x:2,y:y-25,width:220,height:50,rx:8,'class':'a-hl a-fade','fill-opacity':0.55},svg));
    hlR.push(S('rect',{x:418,y:y-25,width:220,height:50,rx:8,'class':'a-hl a-fade','fill-opacity':0.55},svg));
    S('rect',{x:228,y:y-21,width:184,height:42,rx:8,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
    var nm=names[k];
    if(nm.length===1) S('text',{x:CX,y:y+5,'text-anchor':'middle','class':'a-in'},svg,nm[0]);
    else { S('text',{x:CX,y:y-4,'text-anchor':'middle','class':'a-in'},svg,nm[0]); S('text',{x:CX,y:y+14,'text-anchor':'middle','class':'a-in'},svg,nm[1]); }
  });
  // 相手までの線
  S('path',{d:'M100 284 L620 284','class':'a-road'},svg);
  S('text',{x:8,y:289,'class':'a-lbl'},svg,'LAN・Wi-Fi');
  // 包み：［MAC札］［IP札］［TCP札］データ［誤り検出］（図4-2の並び）
  var pk=S('g',{'class':'a-mv'},svg);
  var spec={mac:[0,40,'MAC札'],ip:[40,40,'IP札'],tcp:[80,40,'TCP札'],data:[120,44,'データ'],err:[164,50,'誤り検出']};
  var part={};
  Object.keys(spec).forEach(function(k){
    var p=spec[k], g=S('g',{'class':'a-fade'},pk);
    if(k==='data'){ S('rect',{x:p[0],y:0,width:p[1],height:36,rx:4,'class':'a-data'},g); S('text',{x:p[0]+p[1]/2,y:23,'text-anchor':'middle','font-size':13,fill:'#1f5fbf'},g,p[2]); }
    else if(k==='err'){ S('rect',{x:p[0],y:0,width:p[1],height:36,rx:4,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':2},g); S('text',{x:p[0]+p[1]/2,y:23,'text-anchor':'middle','font-size':12,fill:'#1d7a46'},g,p[2]); }
    else { S('rect',{x:p[0],y:0,width:p[1],height:36,rx:4,'class':'a-tag'},g); S('text',{x:p[0]+p[1]/2,y:23,'text-anchor':'middle','font-size':12,fill:'#6b4a00'},g,p[2]); }
    part[k]=g;
  });
  var noteA=S('text',{x:CX,y:332,'text-anchor':'middle','class':'a-note a-fade'},svg,'札（ヘッダ）が外側に1枚ずつ増える＝封筒に何重にも入れる');
  var noteB=S('text',{x:CX,y:332,'text-anchor':'middle','class':'a-note a-fade'},svg,'受け取る側は外側の札から順に外す');
  // 見えている部分の真ん中が (x,y) に来るように置く
  function place(vis,x,y){
    var lo=1e9, hi=-1e9;
    vis.forEach(function(k){ lo=Math.min(lo,spec[k][0]); hi=Math.max(hi,spec[k][0]+spec[k][1]); });
    ANIM.move(pk,x-(lo+hi)/2,y-18);
  }
  var ALL=['mac','ip','tcp','data','err'];
  var st=[ // [見える部分, x, y, 左の段, 右の段]
    [['data'],LX,rows[0],0,-1],
    [['tcp','data'],LX,rows[1],1,-1],
    [['ip','tcp','data'],LX,rows[2],2,-1],
    [ALL,LX,rows[3],3,-1],
    [ALL,360,284,-1,-1],
    [['ip','tcp','data'],RX,rows[3],-1,3],
    [['tcp','data'],RX,rows[2],-1,2],
    [['data'],RX,rows[1],-1,1],
    [['data'],RX,rows[0],-1,0]
  ];
  var frames=[
    {cap:'送る側のアプリケーション層に、データ（Webページの要求）がある'},
    {cap:'トランスポート層へ渡すと、TCP札（ヘッダ）が前につく'},
    {cap:'インターネット層で、IP札がさらに外側につく'},
    {cap:'ネットワークインタフェース層で、MAC札と誤り検出がつく'},
    {cap:'封筒に何重にも入れた形で送る。これをカプセル化という'},
    {cap:'受け取る側は下の層から開ける。まずMAC札と誤り検出を外す'},
    {cap:'インターネット層で、IP札を外す'},
    {cap:'トランスポート層で、TCP札を外す'},
    {cap:'最後に、アプリケーション層が中身（データ）を取り出す'}
  ];
  function draw(i){
    var s=st[i];
    ALL.forEach(function(k){ ANIM.show(part[k],s[0].indexOf(k)>=0); });
    place(s[0],s[1],s[2]);
    hlL.forEach(function(r,k){ ANIM.show(r,k===s[3]); });
    hlR.forEach(function(r,k){ ANIM.show(r,k===s[4]); });
    ANIM.show(noteA,i>=1&&i<=4); ANIM.show(noteB,i>=5);
  }
  return {title:'封筒に入れて送り、開けて受け取る（カプセル化）',frames:frames,draw:draw};
});
