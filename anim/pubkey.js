// 3巻 第8章 8-3：公開鍵で鍵をかけ、秘密鍵だけが開けられる（図8-2の下段と本文に合わせる）
ANIM.register('pubkey',function(stage){
  var S=ANIM.svg, W=640, H=280;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'公開鍵で暗号化し、秘密鍵で復号する動く図'},stage);
  // 背景：Aさん・途中・Bさん
  S('text',{x:90,y:26,'text-anchor':'middle','class':'a-lbl'},svg,'Aさん（送る人）');
  S('text',{x:320,y:26,'text-anchor':'middle','class':'a-lbl'},svg,'第三者（途中で盗み見る）');
  S('text',{x:552,y:26,'text-anchor':'middle','class':'a-lbl'},svg,'Bさん（受け取る人）');
  S('path',{d:'M150 175 L490 175','class':'a-road'},svg);
  // 鍵：［○ 公開鍵］のような札
  function key(label,fill,stroke){
    var g=S('g',{'class':'a-mv'},svg);
    S('rect',{x:0,y:0,width:76,height:28,rx:14,fill:fill,stroke:stroke,'stroke-width':2},g);
    S('circle',{cx:14,cy:14,r:5,fill:'#fff',stroke:stroke,'stroke-width':2},g);
    S('text',{x:46,y:19,'text-anchor':'middle','class':'a-in','font-size':13},g,label);
    return g;
  }
  var PUB=['#dce8ff','#1f5fbf'], PRI=['#ffe39a','#e0a800'];
  var pubB=key('公開鍵',PUB[0],PUB[1]);           // Bさんの手元の公開鍵
  var pubA=key('公開鍵',PUB[0],PUB[1]);           // Aさんへ配った写し
  var pubX=key('公開鍵',PUB[0],PUB[1]);           // 第三者も手に入れられる写し
  var pri=key('秘密鍵',PRI[0],PRI[1]);            // Bさんだけが持つ
  var priRing=S('rect',{x:551,y:63,width:86,height:38,rx:19,fill:'none',stroke:'#e0a800','stroke-width':3,'stroke-dasharray':'5 4','class':'a-fade'},svg);
  var pair=S('text',{x:557,y:120,'text-anchor':'middle','class':'a-note a-fade'},svg,'数学的に対（ペア）の鍵');
  // 送るもの：平文 ⇄ 暗号文
  var msg=S('g',{'class':'a-mv'},svg);
  var plainR=S('rect',{x:0,y:0,width:110,height:50,rx:8,'class':'a-data a-fade'},msg);
  var ciphR=S('rect',{x:0,y:0,width:110,height:50,rx:8,fill:'#eef0f4',stroke:'#667','stroke-width':2,'class':'a-fade'},msg);
  var plainT=S('text',{x:55,y:31,'text-anchor':'middle','class':'a-in a-fade'},msg,'平文');
  var ciphT=S('text',{x:50,y:31,'text-anchor':'middle','class':'a-in a-fade'},msg,'暗号文');
  var lock=S('g',{'class':'a-fade'},msg);
  S('path',{d:'M90 18 v-5 a6 6 0 0 1 12 0 v5',fill:'none',stroke:'#667','stroke-width':2.5},lock);
  S('rect',{x:87,y:18,width:18,height:14,rx:3,fill:'#667'},lock);
  // 第三者が開けられない印
  var ng=S('g',{'class':'a-fade'},svg);
  S('rect',{x:235,y:212,width:170,height:30,rx:8,fill:'#fde8e6',stroke:'#b3261e','stroke-width':2},ng);
  S('text',{x:320,y:232,'text-anchor':'middle','font-size':13,fill:'#b3261e'},ng,'✕ 公開鍵では開かない');
  var ok=S('g',{'class':'a-fade'},svg);
  S('rect',{x:470,y:212,width:160,height:30,rx:8,fill:'#e3f5ea',stroke:'#1d7a46','stroke-width':2},ok);
  S('text',{x:550,y:232,'text-anchor':'middle','font-size':13,fill:'#1d7a46'},ok,'○ 秘密鍵で開く');
  var note=S('text',{x:320,y:268,'text-anchor':'middle','class':'a-note a-fade'},svg,'郵便ポスト：誰でも閉められ、開けられるのは持ち主だけ');
  var frames=[
    {cap:'受け取るBさんが、公開鍵と秘密鍵の鍵ペアを作る'},
    {cap:'公開鍵は誰に見せてもよい鍵。Bさんは公開鍵を配る'},
    {cap:'秘密鍵は、持ち主のBさんだけが持つ'},
    {cap:'Aさんは、Bさんの公開鍵で平文を暗号化する'},
    {cap:'暗号文は途中で盗み見られても、鍵がなければ読めない'},
    {cap:'公開鍵を持っていても、公開鍵では戻せない'},
    {cap:'Bさんは、対になった自分の秘密鍵で復号する'},
    {cap:'平文に戻る。開けられるのは秘密鍵を持つBさんだけ'}
  ];
  function draw(i){
    // 鍵の位置
    ANIM.move(pubB,478,68); ANIM.move(pri,556,68);
    ANIM.show(pubB,true); ANIM.show(pri,true);
    if(i===0){ ANIM.move(pubA,478,68); ANIM.move(pubX,478,68); }
    else{
      ANIM.move(pubA,i>=3?52:40,i>=3?116:68);
      ANIM.move(pubX,282,i===5?116:52);              // 5コマ目：第三者が公開鍵で開けようとする
    }
    ANIM.show(pubA,i>=1); ANIM.show(pubX,i>=1);
    if(i>=6) ANIM.move(pri,512,116);
    ANIM.show(priRing,i===2);
    ANIM.show(pair,i<=2);
    // 送るもの
    var enc=(i>=3&&i<=6);
    ANIM.show(msg,true);
    ANIM.show(plainR,!enc); ANIM.show(plainT,!enc);
    ANIM.show(ciphR,enc); ANIM.show(ciphT,enc); ANIM.show(lock,enc);
    if(i<=3) ANIM.move(msg,35,150);
    else if(i<=5) ANIM.move(msg,265,150);
    else ANIM.move(msg,495,150);
    ANIM.show(ng,i===5); ANIM.show(ok,i===7);
    ANIM.show(note,i===7);
  }
  return {title:'公開鍵で閉めて、秘密鍵で開ける（公開鍵暗号）',frames:frames,draw:draw};
});
