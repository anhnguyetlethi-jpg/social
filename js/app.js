var HOST="chủ tiệc",EVENT="Noel Master Chef",TARGET=new Date("2026-12-22T18:30:00+07:00").getTime();
var $=function(i){return document.getElementById(i)};

var box=$('giftBox');
function openGift(){
  $('gift').classList.add('open');
  setTimeout(function(){$('gift').style.display='none';$('card').classList.add('show');window.scrollTo(0,0)},1100);
}
box.addEventListener('click',openGift);
box.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openGift()}});

function tick(){
  var diff=Math.max(0,TARGET-Date.now());
  $('d').textContent=Math.floor(diff/864e5);
  $('h').textContent=Math.floor(diff%864e5/36e5);
  $('m').textContent=Math.floor(diff%36e5/6e4);
  $('s').textContent=Math.floor(diff%6e4/1e3);
}
tick();setInterval(tick,1000);

function norm(s){
  s=s.toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  return s.replace(/[^a-z0-9]/g,'');
}
async function sha(t){
  var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));
  return Array.from(new Uint8Array(b));
}
async function lookup(name){
  var n=norm(name);if(!n)return null;
  var k=(await sha('k|'+n)).map(function(x){return x.toString(16).padStart(2,'0')}).join('');
  var m=(await sha('m|'+n))[0]&15;
  for(var i=0;i<ROSTER.length;i++){if(ROSTER[i].k===k)return {v:ROSTER[i].v^m,i:ROSTER[i].i}}
  return null;
}

var secret=null,busy=false;
function show(text,isErr){var p=$('resText');p.textContent=text;p.className=isErr?'err':'';$('result').style.display='block'}
document.querySelectorAll('[data-a]').forEach(function(b){
  b.addEventListener('click',async function(){
    var n=$('name').value.trim();
    if(!n){$('name').focus();$('name').placeholder='Nhập tên của bạn trước nhé';return}
    var yes=b.getAttribute('data-a')==='yes';
    $('numWrap').style.display='none';$('num').textContent='?';$('draw').style.display='';
    if(yes){
      var v;try{v=await lookup(n)}catch(e){v=null}
      if(v===null){$('env').style.display='none';secret=null;show('Mình chưa tìm thấy tên này. Nếu tên bị trùng (như hai bạn Trúc), hãy nhập đầy đủ hơn, ví dụ "Phương Trúc" hoặc "Trúc Quyên". Cần thì hỏi '+HOST+' nhé.',true);$('out').value='';return}
      secret=v.v;$('tName').textContent=DISPLAY[v.i];$('env').style.display='block';
      show('Tuyệt vời '+DISPLAY[v.i]+'! Thiệp mời của bạn đây, kéo xuống cuối thiệp để bóc số bí mật.');
      $('out').value='Mình là '+n+', mình sẽ đến dự "'+EVENT+'" lúc 18:30 ngày 22/12 nhé! Hẹn gặp mọi người.';
    }else{
      secret=null;$('env').style.display='none';
      show('Cảm ơn '+n+' đã báo trước. Gửi tin nhắn dưới đây cho '+HOST+' nhé.');
      $('out').value='Mình là '+n+', tiếc quá mình không đến được "'+EVENT+'". Chúc cả team một đêm Noel thật vui!';
    }
  });
});

$('draw').addEventListener('click',function(){
  if(busy||secret===null)return;busy=true;
  var el=$('num'),t=0;$('draw').style.display='none';$('numWrap').style.display='block';
  var iv=setInterval(function(){
    el.textContent=1+Math.floor(Math.random()*9);t++;
    if(t>14){clearInterval(iv);el.textContent=secret;el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');busy=false}
  },90);
});
$('hide').addEventListener('click',function(){$('num').textContent='?';$('numWrap').style.display='none';$('draw').style.display='';$('draw').textContent='Xem lại số của mình'});

$('copy').addEventListener('click',function(){
  var o=$('out');o.select();
  function ok(){$('copy').textContent='Đã sao chép'}
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(o.value).then(ok,function(){document.execCommand('copy');ok()})}else{document.execCommand('copy');ok()}}catch(e){}
});

(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var c=$('snow'),x=c.getContext('2d'),W,H,f=[];
  function size(){W=c.width=innerWidth;H=c.height=innerHeight}
  size();addEventListener('resize',size);
  for(var i=0;i<70;i++)f.push({x:Math.random()*2000,y:Math.random()*1200,r:Math.random()*2.4+.8,v:Math.random()*.7+.3,s:Math.random()*6.28});
  (function loop(){
    x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.8)';
    f.forEach(function(p){p.y+=p.v;p.s+=.01;p.x+=Math.sin(p.s)*.4;
      if(p.y>H){p.y=-5;p.x=Math.random()*W}
      x.beginPath();x.arc(p.x%W,p.y,p.r,0,6.3);x.fill()});
    requestAnimationFrame(loop);
  })();
})();
