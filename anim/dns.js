// 1巻 第9章 9-2：名前解決は キャッシュ → フルリゾルバ → 権威サーバー（ルート→jp→example.jp）のリレー（図9-2と本文に合わせる）
ANIM.register('dns',function(stage){
  var S=ANIM.svg, W=640, H=300;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'DNSの名前解決：フルリゾルバがルートから順に聞いて回る動く図'},stage);
  var BLUE='#1f5fbf', FAINT='#cfd8ea';
  var RES={x:320,y:176}, PC={x:85,y:176};   // 印（？／答）の置き場所
  // 権威サーバー（上の段）。答えの言葉は図9-2のまま
  var SV=[
    {x:105,l1:'ルートサーバー',l2:'（全体の根っこ）',ans:'.jpの担当はあっち'},
    {x:320,l1:'jp の',l2:'権威サーバー',ans:'example.jpの担当はあっち'},
    {x:535,l1:'example.jp の',l2:'権威サーバー',ans:'www は 192.0.2.10 です'}
  ];
  function line(x1,y1,x2,y2,dash,col,w,cls){
    var a={x1:x1,y1:y1,x2:x2,y2:y2,stroke:col,'stroke-width':w};
    if(dash) a['stroke-dasharray']='6 5';
    if(cls) a['class']=cls;
    return S('line',a,svg);
  }
  // 線：実線＝問い合わせ、点線＝答え（薄い線は常に、濃い線はそのコマだけ）
  var q=[], a=[];
  SV.forEach(function(s){
    line(315,190,s.x-5,68,false,FAINT,2); line(325,190,s.x+5,68,true,FAINT,2);
    q.push(line(315,190,s.x-5,68,false,BLUE,3,'a-fade'));
    a.push(line(325,190,s.x+5,68,true,BLUE,3,'a-fade'));
  });
  line(160,212,230,212,false,FAINT,2); line(160,232,230,232,true,FAINT,2);
  var pcQ=line(160,212,230,212,false,BLUE,3,'a-fade'), pcA=line(160,232,230,232,true,BLUE,3,'a-fade');
  // サーバーと、その答え（吹き出し）
  var bub=SV.map(function(s){
    S('rect',{x:s.x-95,y:12,width:190,height:56,rx:10,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
    S('text',{x:s.x,y:36,'text-anchor':'middle','class':'a-in'},svg,s.l1);
    S('text',{x:s.x,y:56,'text-anchor':'middle','font-size':13,fill:'#667'},svg,s.l2);
    var g=S('g',{'class':'a-fade'},svg);
    S('rect',{x:s.x-95,y:76,width:190,height:28,rx:8,fill:'#fff',stroke:'#e0a800','stroke-width':2},g);
    S('text',{x:s.x,y:95,'text-anchor':'middle','class':'a-note'},g,s.ans);
    return g;
  });
  // PC（手帳＝キャッシュ）とフルリゾルバ
  S('rect',{x:10,y:190,width:150,height:70,rx:10,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
  S('text',{x:85,y:214,'text-anchor':'middle','class':'a-in'},svg,'PC');
  var memo=S('rect',{x:20,y:226,width:130,height:26,rx:6,'class':'a-hl a-fade'},svg);
  S('text',{x:85,y:244,'text-anchor':'middle','class':'a-in'},svg,'手帳（キャッシュ）');
  S('rect',{x:230,y:190,width:180,height:60,rx:10,fill:'#dce8ff',stroke:BLUE,'stroke-width':2},svg);
  S('text',{x:320,y:214,'text-anchor':'middle','class':'a-in'},svg,'フルリゾルバ');
  S('text',{x:320,y:236,'text-anchor':'middle','font-size':12,fill:'#667'},svg,'（キャッシュDNSサーバー）');
  // PCの頼みごと・TTLのメモ・凡例
  var ask=S('g',{'class':'a-fade'},svg);
  S('rect',{x:225,y:262,width:190,height:28,rx:8,fill:'#fff',stroke:'#e0a800','stroke-width':2},ask);
  S('text',{x:320,y:281,'text-anchor':'middle','class':'a-note'},ask,'www.example.jp の住所は？');
  var ttl=S('g',{'class':'a-fade'},svg);
  S('rect',{x:430,y:196,width:200,height:60,rx:10,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':2},ttl);
  S('text',{x:530,y:221,'text-anchor':'middle','font-size':13,fill:'#1d7a46'},ttl,'PCもフルリゾルバも');
  S('text',{x:530,y:243,'text-anchor':'middle','font-size':13,fill:'#1d7a46'},ttl,'一定時間（TTL）覚えておく');
  S('text',{x:10,y:290,'font-size':12,fill:'#667'},svg,'実線＝問い合わせ　点線＝答え');
  // 動く印：？＝聞きに行く、答＝答えを持ち帰る
  var tk=S('g',{'class':'a-mv'},svg);
  S('circle',{cx:0,cy:0,r:14,'class':'a-body'},tk);
  var tkt=S('text',{x:0,y:5,'text-anchor':'middle','class':'a-in'},tk,'？');
  var st=[ // [印の場所, 印の字, 濃い線]
    [PC,'？',null],[RES,'？',pcQ],
    [{x:SV[0].x,y:90},'？',q[0]],[RES,'答',a[0]],
    [{x:SV[1].x,y:90},'？',q[1]],[RES,'答',a[1]],
    [{x:SV[2].x,y:90},'？',q[2]],[RES,'答',a[2]],
    [PC,'答',pcA]
  ];
  var frames=[
    {cap:'⓪まずPCの手帳（キャッシュ・hosts）を見る。最近の名前なら即答'},
    {cap:'①なければ、フルリゾルバに頼む（再帰問い合わせ）'},
    {cap:'②フルリゾルバが代わりに調べる。まずルートサーバーに聞く'},
    {cap:'ルートサーバーの答えは「.jpの担当はあっち」'},
    {cap:'③次に、jpの権威サーバーに聞く（反復問い合わせ）'},
    {cap:'答えは「example.jpの担当はあっち」'},
    {cap:'④最後に、example.jpの権威サーバーに聞く'},
    {cap:'答えは「www は 192.0.2.10 です」'},
    {cap:'⑤答えをPCに返す。PCもフルリゾルバも一定時間（TTL）覚える'}
  ];
  function draw(i){
    var s=st[i];
    ANIM.move(tk,s[0].x,s[0].y); tkt.textContent=s[1]; ANIM.show(tk,i>=1);
    q.concat(a,[pcQ,pcA]).forEach(function(l){ ANIM.show(l,l===s[2]); });
    bub.forEach(function(b,k){ ANIM.show(b,i>=3+2*k); });
    ANIM.show(memo,i===0||i===8);
    ANIM.show(ask,i>=1&&i<=7);
    ANIM.show(ttl,i===8);
  }
  return {title:'名前からIPアドレスを調べる（DNSの問い合わせリレー）',frames:frames,draw:draw};
});
