// 2巻 第3章 3-1：フェッチ→デコード→オペランド→実行。プログラムカウンターはフェッチの直後に次の命令の番地へ進む（ふつうの教科書・試験の説明に合わせる）
ANIM.register('cpucycle',function(stage){
  var S=ANIM.svg, W=640, H=280;
  var svg=S('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'CPUの命令の実行サイクルの動く図'},stage);
  function hl(x,y,w,h){ return S('rect',{x:x,y:y,width:w,height:h,rx:8,'class':'a-hl a-fade','fill-opacity':0.55},svg); }
  // 上の段：①〜④（③は命令によっては省かれるので点線）
  var steps=['①フェッチ','②デコード','③オペランド','④実行'], stepHL=[];
  steps.forEach(function(t,k){
    var x=26+k*152;
    stepHL.push(S('rect',{x:x,y:10,width:132,height:30,rx:15,'class':'a-hl a-fade'},svg));
    var r={x:x,y:10,width:132,height:30,rx:15,fill:'none',stroke:'#9fb3d9','stroke-width':2};
    if(k===2) r['stroke-dasharray']='6 4';
    S('rect',r,svg);
    S('text',{x:x+66,y:30,'text-anchor':'middle','class':'a-in'},svg,t);
    if(k<3) S('text',{x:x+142,y:31,'text-anchor':'middle','class':'a-lbl'},svg,'›');
  });
  // 主記憶（左）
  S('rect',{x:12,y:52,width:228,height:220,rx:10,fill:'#f7f9fd',stroke:'#dbe3f1'},svg);
  S('text',{x:24,y:72,'class':'a-lbl'},svg,'主記憶（メモリ）');
  var m1HL=hl(16,78,220,42), m2HL=hl(16,138,220,42), mdHL=hl(16,210,220,42);
  S('text',{x:24,y:104,'class':'a-lbl'},svg,'命令1');
  S('rect',{x:72,y:82,width:60,height:34,rx:4,'class':'a-data'},svg); S('text',{x:102,y:104,'text-anchor':'middle','class':'a-in'},svg,'足す');
  S('rect',{x:132,y:82,width:92,height:34,rx:4,'class':'a-body'},svg); S('text',{x:178,y:104,'text-anchor':'middle','class':'a-in'},svg,'100番地');
  var parts=S('g',{'class':'a-fade'},svg);
  S('text',{x:102,y:133,'text-anchor':'middle','font-size':12,fill:'#1f5fbf'},parts,'命令部');
  S('text',{x:178,y:133,'text-anchor':'middle','font-size':12,fill:'#1f5fbf'},parts,'アドレス部');
  S('text',{x:24,y:164,'class':'a-lbl'},svg,'命令2');
  S('rect',{x:72,y:142,width:152,height:34,rx:4,'class':'a-body'},svg); S('text',{x:148,y:164,'text-anchor':'middle','class':'a-in'},svg,'次の命令');
  S('text',{x:148,y:198,'text-anchor':'middle','class':'a-lbl'},svg,'⋮');
  S('text',{x:20,y:236,'class':'a-lbl'},svg,'100番地');
  S('rect',{x:86,y:214,width:138,height:34,rx:4,'class':'a-body'},svg); S('text',{x:155,y:236,'text-anchor':'middle','class':'a-in'},svg,'データ');
  // プログラムカウンターが指している命令の印
  var mark=S('g',{'class':'a-mv'},svg);
  S('polygon',{points:'0,17 12,2 50,2 50,32 12,32','class':'a-tag'},mark);
  S('text',{x:31,y:22,'text-anchor':'middle','font-size':12,fill:'#6b4a00'},mark,'PC');
  // CPU（右）
  S('rect',{x:288,y:52,width:342,height:220,rx:10,fill:'#f7f9fd',stroke:'#dbe3f1'},svg);
  S('text',{x:300,y:72,'class':'a-lbl'},svg,'CPU');
  var pcHL=hl(292,78,334,42), irHL=hl(292,122,334,42), decHL=hl(292,166,334,52), gpHL=hl(292,220,334,42);
  S('text',{x:300,y:104,'class':'a-in'},svg,'プログラムカウンター');
  S('rect',{x:462,y:82,width:154,height:34,rx:4,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
  var pc1=S('text',{x:539,y:104,'text-anchor':'middle','class':'a-in a-fade'},svg,'命令1の番地');
  var pc2=S('text',{x:539,y:104,'text-anchor':'middle','class':'a-in a-fade'},svg,'命令2の番地');
  S('text',{x:300,y:148,'class':'a-in'},svg,'命令レジスタ');
  S('rect',{x:462,y:126,width:154,height:34,rx:4,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
  S('text',{x:300,y:197,'class':'a-in'},svg,'デコーダ');
  S('rect',{x:400,y:170,width:216,height:44,rx:4,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
  var dec=S('g',{'class':'a-fade'},svg);
  S('text',{x:508,y:189,'text-anchor':'middle','class':'a-in'},dec,'何をする：足す');
  S('text',{x:508,y:207,'text-anchor':'middle','class':'a-in'},dec,'何に：100番地のデータ');
  S('text',{x:300,y:246,'class':'a-in'},svg,'汎用レジスタ');
  S('rect',{x:462,y:224,width:154,height:34,rx:4,fill:'#fff',stroke:'#9fb3d9','stroke-width':2},svg);
  // 動くもの：取り出した命令の写し、読んだデータの写し、計算の結果
  var ins1=S('g',{'class':'a-mv'},svg);
  S('rect',{x:0,y:0,width:60,height:34,rx:4,'class':'a-data'},ins1); S('text',{x:30,y:22,'text-anchor':'middle','class':'a-in'},ins1,'足す');
  S('rect',{x:60,y:0,width:92,height:34,rx:4,'class':'a-body'},ins1); S('text',{x:106,y:22,'text-anchor':'middle','class':'a-in'},ins1,'100番地');
  var ins2=S('g',{'class':'a-mv'},svg);
  S('rect',{x:0,y:0,width:152,height:34,rx:4,'class':'a-body'},ins2); S('text',{x:76,y:22,'text-anchor':'middle','class':'a-in'},ins2,'次の命令');
  var dat=S('g',{'class':'a-mv'},svg);
  S('rect',{x:0,y:0,width:138,height:34,rx:4,'class':'a-body'},dat); S('text',{x:69,y:22,'text-anchor':'middle','class':'a-in'},dat,'データ');
  var res=S('g',{'class':'a-fade'},svg);
  S('rect',{x:463,y:225,width:152,height:32,rx:4,'class':'a-ok','stroke-width':2},res); S('text',{x:539,y:246,'text-anchor':'middle','class':'a-in'},res,'結果');
  var frames=[
    {cap:'主記憶に命令の列が入っている。命令は命令部とアドレス部でできている'},
    {cap:'①フェッチ：プログラムカウンターが指す番地から命令を取り出す'},
    {cap:'取り出したらすぐ、プログラムカウンターは次の命令の番地へ進む'},
    {cap:'②デコード：命令レジスタの中身を、デコーダが読み解く'},
    {cap:'③オペランド：100番地のデータを読む（命令によっては省かれる）'},
    {cap:'④実行：計算して、結果を書く'},
    {cap:'また①フェッチ。進めておいた番地の命令2を取り出す。これをくり返す'}
  ];
  var STEP=[-1,0,0,1,2,3,0];
  function draw(i){
    stepHL.forEach(function(r,k){ ANIM.show(r,k===STEP[i]); });
    ANIM.show(m1HL,i<=1); ANIM.show(m2HL,i===2||i===6); ANIM.show(mdHL,i===4);
    ANIM.show(pcHL,i===2); ANIM.show(irHL,i===1||i===6); ANIM.show(decHL,i===3); ANIM.show(gpHL,i===4||i===5);
    ANIM.show(parts,i===0);
    ANIM.move(mark,230,i>=2?142:82);
    ANIM.show(pc1,i<2); ANIM.show(pc2,i>=2);
    // 命令1の写し：フェッチで命令レジスタへ。次の命令を取り出したら消える
    if(i>=1) ANIM.move(ins1,463,126); else ANIM.move(ins1,72,82);
    ANIM.show(ins1,i>=1&&i<=5);
    if(i>=6) ANIM.move(ins2,463,126); else ANIM.move(ins2,72,142);
    ANIM.show(ins2,i>=6);
    ANIM.show(dec,i>=3&&i<=5);
    // データの写し：オペランドで汎用レジスタへ。実行で結果に変わる
    if(i>=4) ANIM.move(dat,470,224); else ANIM.move(dat,86,214);
    ANIM.show(dat,i===4);
    ANIM.show(res,i>=5);
  }
  return {title:'命令を取り出し、読み解き、実行する（CPU）',frames:frames,draw:draw};
});
