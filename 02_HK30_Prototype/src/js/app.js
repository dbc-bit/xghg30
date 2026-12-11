
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},
      $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  var order=['cover','time','film','map','quiz','pc','data'];
  function go(name){
    $$('.screen').forEach(function(el){el.classList.remove('on')});
    var el=$('#s-'+name); if(el) el.classList.add('on');
    $$('#nav button').forEach(function(b){
      var g=b.getAttribute('data-go');
      b.classList.toggle('on', g===name || (name==='pc'&&g==='quiz'));
    });
    var vid=document.getElementById('filmvideo');
    if(vid && name!=='film'){ try{ vid.pause(); }catch(e){} }
    window.scrollTo(0,0);
    try{
      if(location.protocol!=='file:' && location.hash!=='#'+name) history.replaceState(null,'','#'+name);
    }catch(e){}
  }
  $$('#nav button').forEach(function(b){b.addEventListener('click',function(){go(b.getAttribute('data-go'))})});
  window.addEventListener('message',function(e){
    var d=e.data||{};
    if(d.go){ if(d.go==='poster'){document.body.classList.add('shot');go('poster');} else go(d.go); }
    if(d.shot){document.body.classList.add('shot');}
  });
  window.addEventListener('hashchange',function(){go((location.hash||'#cover').slice(1))});
  var start=(location.hash||'').slice(1);
  if(!/^shot-/.test(start)) go(order.indexOf(start)>=0?start:'cover');
  var NODES=[
    {y:'1997',t:'那一夜的雨',tag:'回归',
     x:'7月1日零时，政权交接仪式在香港会议展览中心举行。五星红旗与紫荆花区旗升起，“一国两制”从构想变成实践。'},
    {y:'2003',t:'把门打开',tag:'CEPA',
     x:'《内地与香港关于建立更紧密经贸关系的安排》签署；内地居民赴港个人游开放。人流、货流、资金流开始加速。'},
    {y:'2008',t:'马术赛场',tag:'奥运',
     x:'北京奥运会马术比赛在香港举行。一座以金融闻名的城市，临时长出了一片沙地和草场。'},
    {y:'2018',t:'一小时生活圈',tag:'基建',
     x:'广深港高铁香港段9月通车，港珠澳大桥10月通车。西九龙到广州南最快约48分钟，港珠澳三地车程缩短到约45分钟。'},
    {y:'2022',t:'二十五岁',tag:'文化',
     x:'香港故宫文化博物馆7月开馆，900多件故宫文物南下展出。同一年，香港特别行政区迎来回归25周年。'},
    {y:'2027',t:'三十而立',tag:'展望',future:true,
     x:'回归祖国30周年。北部都会区、河套深港科技创新合作区等规划进入关键期。这一页，留给正在读它的你。'}
  ];
  var rail=$('#rail'),dots=$('#dots');
  if(rail) NODES.forEach(function(n,i){
    var d=document.createElement('div');
    d.className='node'+(n.future?' future':'');
    d.innerHTML='<div class="tag">'+n.tag+'</div><div class="yr">'+n.y+'</div><div class="ttl">'+n.t+'</div><div class="txt">'+n.x+'</div>';
    rail.appendChild(d);
    var dot=document.createElement('i'); if(i===0) dot.className='on'; dots.appendChild(dot);
  });
  function syncRail(){
    var step=rail.scrollWidth/NODES.length;
    var i=Math.round(rail.scrollLeft/step);
    i=Math.max(0,Math.min(NODES.length-1,i));
    $('#tlcount').textContent=('0'+(i+1)).slice(-2)+' / 0'+NODES.length;
    $$('#dots i').forEach(function(el,k){el.classList.toggle('on',k===i)});
  }
  if(rail) rail.addEventListener('scroll',function(){window.requestAnimationFrame(syncRail)});
  var SPOTS=[
    {id:'central',x:31,y:70,name:'中环',h:'金融与天际线',
     d:'皇后大道中、德辅道中、遮打道在这里挤成一张网。1997年后，中环的天际线又长高了几轮，但天星小轮还在原来的码头靠岸。'},
    {id:'admiralty',x:42,y:62,name:'金钟',h:'政府总部',
     d:'添马舰一带由海军基地变成政府总部与添马公园。回归后的治理故事，很多从这里开始。'},
    {id:'tst',x:56,y:34,name:'尖沙咀',h:'钟楼与星光',
     d:'前九广铁路钟楼是少数穿越了百年的地标。从星光大道望过去，对岸的灯每晚八点准时亮起。'},
    {id:'wkow',x:26,y:77,name:'西九文化区',h:'博物馆与草坪',
     d:'由填海地变成文化区：M+、香港故宫文化博物馆、自由空间。看展的人躺在草坪上，海风把展签吹得哗哗响。'},
    {id:'kai',x:66,y:36,name:'启德',h:'跑道变社区',
     d:'旧机场跑道正在变成住宅、公园与体育园。飞机不再在这里降落，但“启德”两个字还留在站牌上。'},
    {id:'loop',x:50,y:14,name:'河套',h:'深港科创',
     d:'落马洲河套地区，一河两岸的科创合作区。规则衔接、要素流动，是未来三十年最值得观察的实验。'}
  ];
  var panel=$('#mappanel'),wrap=$('#mapwrap');
  function renderSpot(s,idx){
    $$('.hot',wrap).forEach(function(h){h.classList.toggle('on',h.getAttribute('data-id')===s.id)});
    panel.innerHTML='<div class="eyebrow">0'+(idx+1)+' / 0'+SPOTS.length+'　'+s.name+'</div>'+
      '<h3>'+s.h+'</h3><p>'+s.d+'</p>';
  }
  SPOTS.forEach(function(s,i){
    var h=document.createElement('div');
    h.className='hot'; h.setAttribute('data-id',s.id); h.style.left=s.x+'%'; h.style.top=s.y+'%';
    h.innerHTML='<b></b><span>'+s.name+'</span>';
    h.addEventListener('click',function(){renderSpot(s,i)});
    wrap.appendChild(h);
  });
  if(SPOTS[0]) renderSpot(SPOTS[0],0);

  var QS=[
    {q:'如果带朋友第一次来香港，你会先带他去哪儿？',o:['清晨的茶餐厅，点一盅两件','傍晚的维港，等八点的灯','深夜的庙街，听一段粤曲']},
    {q:'三十年里，哪一项变化最让你有实感？',o:['路更近了：高铁、大桥、一小时生活圈','人更熟了：读书、工作、创业都能双向奔赴','世界更宽了：文化、艺术、科创在这里交汇']},
    {q:'如果只能说一句话给三十岁的香港，你会说——',o:['谢谢你，把那么多故事留了下来','继续走，海风会替你翻页','一起更好，我们都在同一条船上']}
  ];
  var ans=[null,null,null],qhost=$('#quiz');
  QS.forEach(function(item,qi){
    var box=document.createElement('div'); box.className='q';
    box.innerHTML='<div class="qi">QUESTION 0'+(qi+1)+'</div><div class="qt">'+item.q+'</div>';
    var opts=document.createElement('div'); opts.className='opts';
    item.o.forEach(function(text,oi){
      var b=document.createElement('button'); b.className='opt'; b.type='button'; b.textContent=text;
      b.addEventListener('click',function(){
        ans[qi]=oi;
        $$('.opt',opts).forEach(function(x,k){x.classList.toggle('on',k===oi)});
        $('#mk').disabled=ans.indexOf(null)>=0;
      });
      opts.appendChild(b);
    });
    box.appendChild(opts); qhost.appendChild(box);
  });

  var LINES=[
    ['我带你去看清晨的茶餐厅，一盅两件，报纸摊开在桌上。','我带你去看傍晚的维港，八点的灯一盏一盏亮起来。','我带你去看深夜的庙街，粤曲从铁皮棚里飘出来。'],
    ['这三十年，最实在的变化是“路更近了”。','这三十年，最暖的变化是“人更熟了”。','这三十年，最亮的变化是“世界更宽了”。'],
    ['谢谢你，把那么多故事留了下来。','继续走，海风会替你翻页。','一起更好，我们都在同一条船上。']
  ];
  function buildPostcard(){
    var pick=LINES.map(function(arr,i){return arr[ans[i]]});
    var no=String(Math.floor(Math.random()*9000)+1000);
    return '<div class="pc">'+
      '<div class="top"><div class="t">寄往 2027 的香港</div><div class="s">HONG KONG · 1997—2027</div>'+
      '<div class="stamp">紫荆<br>1.00<br>1997</div></div>'+
      '<div class="body"><p>'+pick[0]+'</p><p>'+pick[1]+'</p><p>'+pick[2]+'</p>'+
      '<div class="sig">—— 香江三十年 · 时光地图　创作组　2026</div></div>'+
      '<div class="seal">香江<br>三十年</div>'+
      '<div class="foot"><span>NO. '+no+'</span><b>1997.07.01 — 2027.07.01</b></div>'+
      '</div>';
  }
  $('#mk').addEventListener('click',function(){
    $('#pchost').innerHTML=buildPostcard(); go('pc');
  });
  $('#again').addEventListener('click',function(){
    ans=[null,null,null]; $('#mk').disabled=true;
    $$('.opt').forEach(function(x){x.classList.remove('on')});
    go('quiz');
  });

  var qs=(location.search||'').replace('?','').split('&').reduce(function(a,p){var kv=p.split('=');if(kv[0])a[kv[0]]=decodeURIComponent(kv[1]||'');return a;},{});
  if(qs.shot){
    document.body.classList.add('shot');
    if(qs.shot==='pc'){
      ans=[0,0,0];
      $$('.opt').forEach(function(x,k){ if(k%3===0) x.classList.add('on'); });
      $('#pchost').innerHTML=buildPostcard();
      go('pc');
      setTimeout(function(){ $('#pchost').innerHTML=buildPostcard(); go('pc'); }, 60);
    } else if(qs.shot==='quiz'){
      ans=[0,0,0];
      $$('.opt').forEach(function(x,k){ if(k%3===0) x.classList.add('on'); });
      go('quiz');
    } else if(qs.shot==='time1'){
      $('#s-time').classList.add('half'); go('time');
    } else if(qs.shot==='time2'){
      $('#s-time').classList.add('half2'); go('time');
    } else if(qs.shot==='guide'){
      go('guide');
    } else if(qs.shot==='article'){
      go('article');
    } else if(qs.shot==='cover'){
      go('poster');
    } else { go(qs.shot); }
  }
})();
