const $=s=>document.querySelector(s);
let typing;
function welcome(){
 clearInterval(typing);const out=$('#hello'),msg='حيّاك في عالمي! اختر تجربة وابدأ اللعب.';
 out.textContent='';let i=0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){out.textContent=msg;return}
 typing=setInterval(()=>{out.textContent+=msg[i++];if(i>=msg.length)clearInterval(typing)},45);
}
$('#run').onclick=welcome;welcome();
const games=[['mario','Super Mario Run'],['chess','الشطرنج'],['bike-rider','سباق الدراجات'],['zoo','حارس الحديقة'],['rock-paper-scissors','حجر، ورقة، مقص'],['flappy-bird','Flappy Bird']];
for(const [id,title] of games){
 const card=document.createElement('a');card.href='games/'+id+'/index.html';
 card.innerHTML=(id==='mario'?'<div class="scene"></div>':'<img loading="lazy" alt="" src="images/projects/'+id+'.jpg">')+title+' ↗';$('.arcade').append(card);
}
const wa='https://wa.me/966553781638';
const bot=$('#bot'), send=$('#send'), reply=$('#reply');
let pending=[];
bot.oninput=()=>{pending.forEach(clearTimeout);send.hidden=true;reply.textContent='';bot.querySelectorAll('i').forEach(el=>el.classList.remove('on'))};
bot.onsubmit=e=>{
 e.preventDefault();bot.oninput();
 const name=bot.customer.value.trim(),service=bot.service.value;
 if(!name){reply.textContent='أدخل الاسم أولًا';return}
 const detail={'تطوير لعبة':'فكرة اللعبة والفئة العمرية','صفحة روابط':'الألوان والروابط المطلوبة','مساعد ذكي':'الأسئلة التي تتكرر عند العملاء','أتمتة التواصل':'قنوات التواصل وخطوات المتابعة'}[service];
 bot.querySelectorAll('i').forEach((el,i)=>pending.push(setTimeout(()=>{
 el.classList.add('on');if(i===2){
 reply.textContent='معاينة الرد على العميل — أهلًا '+name+'! شكرًا لاهتمامك بخدمة '+service+'. ممكن ترسل لنا تفاصيل عن '+detail+'؟';
 send.href=wa+'?text='+encodeURIComponent('مرحبًا رهف، أنا '+name+' وأرغب في '+service+'.');send.hidden=false;
 }},i*320)));
};
const box=$('aside'),field=$('#chat input'),log=$('#log');
function show(on){box.hidden=!on;$('.float').setAttribute('aria-expanded',String(on));if(on)field.focus();else $('.float').focus()}
document.querySelectorAll('.ask').forEach(b=>b.onclick=()=>show(box.hidden));$('#close').onclick=()=>show(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)show(false)});
const rules=[
[/كم سعر|سعر|اسعار|تكلف|ميزاني|بكم|cost|price/,'السعر والمدة حسب تفاصيل المشروع. ارسل نوع المشروع والموعد المطلوب لرهف عشان تحدد لك عرضًا مناسبًا.',wa],
[/تواصل|واتس|ايميل|بريد|رقم|contact|email/,'راسل رهف على rahafalnakhibi@gmail.com أو واتساب.',wa],
[/لعب|لعاب|ماريو|شطرنج|game|mario/,'رهف تطوّر ألعاب متصفح. جرّب ماريو أو الشطرنج وبقية الألعاب من الاستوديو.','#projects'],
[/ربط|اتمت|ارسال|بوت|ذكاء|عميل|عملاء|automation|\bai\b/,'تطوّر رهف مسارات تستقبل الطلب وتخصص الرد حسب نوع الخدمة. جرّب نموذج الإرسال هنا.','#automation'],
[/لينك|روابط|linktree/,'رهف تصمم صفحات تجمع حساباتك وخدماتك بهوية واحدة. هذا قالب وردي للتجربة.','links/index.html'],
[/تكنو|تيكنو|ريبو|مجتمع|techno/,'رهف مؤسسة مشاركة ونائبة المديرة في مجتمع Techno Repos.','https://link-technorepos.netlify.app/'],
[/github|جيت|قيت/,'هذه مشاريع رهف العامة على GitHub.','https://github.com/rahafnk'],
[/روفي|كيف تعمل/,'أنا روفي، مساعد محلي بإجابات معدّة مسبقًا. ما أحفظ محادثتك ولا أرسلها لخدمة خارجية.'],
[/هلا|مرحبا|سلام|رهف|خدمات|hello/,'أهلًا! رهف متخصصة في الذكاء الاصطناعي والأتمتة وتصميم الألعاب وصفحات الروابط. وش يهمك؟']
];
function say(s,cls='',url){
 const p=document.createElement('p');p.textContent=s;p.className=cls;
 if(url){let a=document.createElement('a');a.href=url;a.textContent=url===wa?' فتح واتساب ↗':' عرض المزيد ↗';a.onclick=()=>show(false);p.append(a)}
 log.append(p);log.scrollTop=log.scrollHeight;
}
function ask(q){q=q.trim();if(!q)return;say(q,'user');field.value='';
 const normalized=q.toLowerCase().replace(/[إأآ]/g,'ا').replace(/[ً-ْـ]/g,'');
 const [,answer,url]=rules.find(([r])=>r.test(normalized))||[null,'ما عندي إجابة مؤكدة لهذا السؤال. تقدر تسأل رهف مباشرة.',wa];say(answer,'',url)}
$('#chat').onsubmit=e=>{e.preventDefault();ask(field.value)};$('#topics').onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)};
const world=document.querySelector('#world'),ctx=world.getContext('2d');
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
let seed=56;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function paintWorld(t){
seed=56;const g=ctx.createLinearGradient(0,0,0,158);
['#100929','#2e1465','#7535c5','#f585d8','#ffa499'].forEach((c,i)=>g.addColorStop(i/4,c));ctx.fillStyle=g;ctx.fillRect(0,0,256,208);
for(let i=0;i<118;i++){let x=rnd()*256,y=rnd()*94;rect(x,y,1,1,Math.sin(t*2+i)>.1?'#fff9fb':'#bfa1fb77');if(i%14===0){rect(x-1,y,3,1,'#fff');rect(x,y-1,1,3,'#fff')}}
for(let j=-30;j<=30;j++){let w=Math.floor(Math.sqrt(900-j*j));if(j<5||j%4!==0)rect(183-w,73+j,w*2,1,j<0?'#fff2ce':'#ffccb6')}
function cloud(x,y,c){for(let i=0;i<8;i++){let h=2+Math.floor(rnd()*5);rect(x+i*6,y-h,8,h,c)}}
for(let i=0;i<10;i++)cloud((rnd()*320+t*1.6)%320-60,54+rnd()*58,'#ffb3e655');
for(let layer=0;layer<3;layer++){let c=['#9a50bd','#63379e','#42217b'][layer];for(let x=0;x<256;x+=2){let y=Math.floor((104+layer*19+Math.sin(x*.058+layer)*13+Math.sin(x*.16)*5+rnd()*4)/2)*2;rect(x,y,2,208-y,c)}}
for(let i=0;i<63;i++){let x=rnd()*256,y=135+rnd()*51,w=5+Math.floor(rnd()*12);rect(x,y,w,208-y,'#25134f');for(let k=0;k<4;k++)rect(x+2,y+4+k*5,2,2,rnd()<.5?'#cc68fc':'#5636a2')}
function island(x,y,n){for(let i=0;i<n;i++){let a=x+i*6,h=Math.floor((1-Math.abs(2*i/n-1))*n*.49+rnd()*4)+1;for(let j=h;j>0;j--){rect(a,y+j*4,6,5,['#231340','#381956','#482472','#26124d'][Math.floor(rnd()*4)]);if(rnd()<.1)rect(a+2,y+j*4,1,3,'#a55bff')}rect(a,y,6,5,'#803fe2');rect(a,y,6,2,'#e79aff');rect(a,y+2,4,2,'#b05aff');if(rnd()<.4)rect(a,y-2,1,2,'#fd9dff')}}
island(-6,110,8);island(213,121,9);island(48,141,26);
function pine(x,y,h){rect(x-2,y-12,4,12,'#201537');for(let k=0;k<h;k+=3){let w=2+Math.floor(k/4)-(k%12===0?2:0);rect(x-w,y-h-5+k,2*w,4,'#241243');rect(x,y-h-5+k,w,3,k%9===0?'#bc69f2':'#6435aa')}}
pine(14,110,37);pine(29,110,24);pine(236,121,42);pine(222,121,21);pine(73,141,39);pine(89,141,23);pine(179,141,32);pine(164,141,18);
for(let i=0;i<7;i++){rect(99+i*4%10,141+i*7,3,7,'#58eeff');rect(102+i*4%10,141+i*7,3,7,'#3988ed')}
for(let y=0;y<57;y++){let w=y<22?Math.round(Math.sqrt(484-(22-y)**2)/2)*2:22;rect(128-w,81+y,2*w,1,'#1d103a');if(w>4)rect(132-w,81+y,2*w-8,1,'#96ffed');if(w>6)rect(134-w,81+y,2*w-12,1,'#203077')}
for(let j=0;j<5;j++)rect(108-j*3,132+j*2,40+j*6,2,j%2?'#8151d1':'#fedaff');
ctx.fillStyle='#8affeb';ctx.font='bold 17px monospace';ctx.direction='ltr';ctx.textAlign='center';ctx.fillText('R_',128,119);
for(let [x,y] of [[58,61],[192,111],[127,65],[36,149]]){let h=y+Math.sin(t*2+x)*3;for(let i=-7;i<=7;i++){let w=Math.floor((8-Math.abs(i))*.7);rect(x-w,h+i,w,1,'#ccfff5');rect(x,h+i,w,1,'#51edc7')}}
for(let i=0;i<42;i++)rect(rnd()*256,203-(rnd()*116+t*(2+i%4))%116,1,2,'#fff8b6');
}
paintWorld(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let time=0;setInterval(()=>{if(!document.hidden&&world.getBoundingClientRect().bottom>0)paintWorld(time+=.09)},90)}


