const $=s=>document.querySelector(s);
let typing;
function welcome(){
 clearInterval(typing);const out=$('#hello'),msg=en?'Welcome! Pick a project to explore.':'حيّاك! اختر مشروعًا وجرّبه بنفسك.';
 out.textContent='';let i=0;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){out.textContent=msg;return}
 typing=setInterval(()=>{out.textContent+=msg[i++];if(i>=msg.length)clearInterval(typing)},45);
}
$('#run').onclick=welcome;welcome();
const games=[['mario','Super Mario Run'],['chess','الشطرنج'],['bike-rider','سباق الدراجات'],['zoo','حارس الحديقة'],['rock-paper-scissors','حجر، ورقة، مقص'],['flappy-bird','Flappy Bird']];
for(const [id,title] of games){
 const card=document.createElement('a');card.href='games/'+id+'/index.html';
 card.innerHTML=(id==='mario'?'<div class="scene"></div>':'<img loading="lazy" alt="" src="images/projects/'+id+'.jpg">')+(en?({chess:'Chess',zoo:'Zoo Keeper','bike-rider':'Bike Rider','rock-paper-scissors':'Rock Paper Scissors'}[id]||title):title)+' ↗';$('.arcade').append(card);
}
const wa='https://wa.me/966553781638';
const bot=$('#bot'), send=$('#send'), reply=$('#reply');
let pending=[];
bot.oninput=()=>{pending.forEach(clearTimeout);send.hidden=true;reply.textContent='';bot.querySelectorAll('i').forEach(el=>el.classList.remove('on'))};
bot.onsubmit=e=>{
 e.preventDefault();bot.oninput();
 const name=bot.customer.value.trim(),service=bot.service.value;
 if(!name){reply.textContent=en?'Enter your name.':'أدخل الاسم أولًا';return}
 const detail={'تطوير لعبة':'فكرة اللعبة والفئة العمرية','صفحة روابط':'الألوان والروابط المطلوبة','مساعد ذكي':'الأسئلة التي تتكرر عند العملاء','أتمتة التواصل':'قنوات التواصل وخطوات المتابعة'}[service];
 bot.querySelectorAll('i').forEach((el,i)=>pending.push(setTimeout(()=>{
 el.classList.add('on');if(i===2){
 reply.textContent=en?'Reply preview — Hi '+name+'! Thanks for asking about '+service+'. Could you share '+['your contact channels and current process','your game idea and intended players','your colors and links','your most frequent customer questions'][bot.service.selectedIndex]+'?':'معاينة الرد على العميل — أهلًا '+name+'! شكرًا لاهتمامك بخدمة '+service+'. ممكن ترسل لنا تفاصيل عن '+detail+'؟';
 send.href=wa+'?text='+encodeURIComponent(en?'Hi Rahaf, I’m '+name+' and I’m interested in '+service+'.':'مرحبًا رهف، أنا '+name+' وأرغب في '+service+'.');send.hidden=false;
 }},i*320)));
};
const box=$('aside'),field=$('#chat input'),log=$('#log');
function show(on){box.hidden=!on;$('.float').setAttribute('aria-expanded',String(on));if(on)field.focus();else $('.float').focus()}
document.querySelectorAll('.ask').forEach(b=>b.onclick=()=>show(box.hidden));$('#close').onclick=()=>show(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)show(false)});
const rules=[
[/كم سعر|سعر|اسعار|تكلف|ميزاني|بكم|cost|price|pricing|budget/,'السعر والمدة حسب تفاصيل المشروع. ارسل نوع المشروع والموعد المطلوب لرهف عشان تحدد لك عرضًا مناسبًا.',wa],
[/تواصل|واتس|ايميل|بريد|رقم|contact|email|whatsapp/,'راسل رهف على rahafalnakhibi@gmail.com أو واتساب.',wa],
[/لعب|لعاب|ماريو|شطرنج|game|mario/,'رهف تطوّر ألعاب متصفح. جرّب ماريو أو الشطرنج وبقية الألعاب من الاستوديو.','#projects'],
[/ربط|اتمت|ارسال|بوت|ذكاء|عميل|عملاء|automation|\bai\b/,'تطوّر رهف مسارات تستقبل الطلب وتخصص الرد حسب نوع الخدمة. جرّب نموذج الإرسال هنا.','#automation'],
[/لينك|روابط|linktree|link|bio/,'رهف تصمم صفحات تجمع حساباتك وخدماتك بهوية واحدة. هذا قالب وردي للتجربة.','links/index.html'],
[/تكنو|تيكنو|ريبو|مجتمع|techno|community/,'رهف مؤسسة مشاركة ونائبة المديرة في مجتمع Techno Repos.','https://link-technorepos.netlify.app/'],
[/github|جيت|قيت/,'هذه مشاريع رهف العامة على GitHub.','https://github.com/rahafnk'],
[/روفي|كيف تعمل|rovi/,'أنا روفي، مساعد محلي بإجابات معدّة مسبقًا. ما أحفظ محادثتك ولا أرسلها لخدمة خارجية.'],
[/هلا|مرحبا|سلام|رهف|خدمات|hello|services|rahaf|hi\b/,'أهلًا! رهف متخصصة في الذكاء الاصطناعي والأتمتة وتصميم الألعاب وصفحات الروابط. وش يهمك؟']
];
function say(s,cls='',url){
 const p=document.createElement('p');p.textContent=s;p.className=cls;
 if(url){let a=document.createElement('a');a.href=url;a.textContent=en?(url===wa?' WhatsApp ↗':' Explore ↗'):url===wa?' فتح واتساب ↗':' عرض المزيد ↗';a.onclick=()=>show(false);p.append(a)}
 log.append(p);log.scrollTop=log.scrollHeight;
}
function ask(q){q=q.trim();if(!q)return;say(q,'user');field.value='';
 const normalized=q.toLowerCase().replace(/[إأآ]/g,'ا').replace(/[ً-ْـ]/g,'');
 const [,answer,url]=rules.find(([r])=>r.test(normalized))||[null,'ما عندي إجابة مؤكدة لهذا السؤال. تقدر تسأل رهف مباشرة.',wa];say(en?(['Pricing depends on the scope. Send Rahaf your brief and deadline for a quote.','Email rahafalnakhibi@gmail.com or contact Rahaf on WhatsApp.','Play one of six browser games in the arcade.','Rahaf builds workflows that personalize customer replies. Try the message composer.','Try the customizable pink link page.','Rahaf is co-founder and deputy director of Techno Repos.','Find Rahaf’s public work on GitHub.','I use local preset answers. I don’t store your chat or send it to a server.','Hi! Ask me about automation, games or personal link pages.'][rules.findIndex(([r])=>r.test(normalized))]||'Please ask Rahaf directly about that.'):answer,'',url)}
$('#chat').onsubmit=e=>{e.preventDefault();ask(field.value)};$('#topics').onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)};
const world=document.querySelector('#world'),ctx=world.getContext('2d');
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
let seed=56;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function paintWorld(t){
seed=56;const g=ctx.createLinearGradient(0,0,0,158);
(root.dataset.mode==='light'?['#f8f5ff','#bee6ff','#d2c4ff','#ffcae5','#ffe5ad']:['#100929','#2e1465','#7535c5','#f585d8','#ffa499']).forEach((c,i)=>g.addColorStop(i/4,c));ctx.fillStyle=g;ctx.fillRect(0,0,256,208);
for(let i=0;i<118;i++){let x=rnd()*256,y=rnd()*94;rect(x,y,1,1,Math.sin(t*2+i)>.1?'#fff9fb':'#bfa1fb77');if(i%14===0){rect(x-1,y,3,1,'#fff');rect(x,y-1,1,3,'#fff')}}
for(let j=-30;j<=30;j++){let w=Math.floor(Math.sqrt(900-j*j));if(j<5||j%4!==0)rect(145-w,73+j,w*2,1,j<0?'#fff2ce':'#ffccb6')}
function cloud(x,y,c){for(let i=0;i<8;i++){let h=2+Math.floor(rnd()*5);rect(x+i*6,y-h,8,h,c)}}
for(let i=0;i<10;i++)cloud((rnd()*320+t*1.6)%320-60,54+rnd()*58,'#ffb3e655');
for(let layer=0;layer<3;layer++){let c=(root.dataset.mode==='light'?['#c69ce2','#a99adf','#8e87d1']:['#9a50bd','#63379e','#42217b'])[layer];for(let x=0;x<256;x+=2){let y=Math.floor((104+layer*19+Math.sin(x*.058+layer)*13+Math.sin(x*.16)*5+rnd()*4)/2)*2;rect(x,y,2,208-y,c)}}
for(let i=0;i<63;i++){let x=rnd()*256,y=135+rnd()*51,w=5+Math.floor(rnd()*12);rect(x,y,w,208-y,root.dataset.mode==='light'?'#7c75ba':'#25134f');for(let k=0;k<4;k++)rect(x+2,y+4+k*5,2,2,rnd()<.5?'#cc68fc':'#5636a2')}

// Rooftop skyline. Keep the silhouette readable at handheld sizes.
const day=root.dataset.mode==='light',ink=day?'#413660':'#100b2a',edge=day?'#795798':'#482574';
const glow=day?'#ffdaa6':'#ffaced';
for(let i=0;i<8;i++){
 const x=i*31+4,y=121+Math.floor(rnd()*27);
 rect(x,y,19,85,edge);rect(x+4,y-4,10,4,edge);
 rect(x+9,y-13,1,12,edge);rect(x+9,y-14,1,1,glow);
 for(let j=0;j<5;j++)for(let k=0;k<3;k++)if(rnd()>.38)rect(x+3+k*5,y+4+j*6,2,3,rnd()<.5?'#ad6df5':glow);
}
for(let j=0;j<2;j++)for(let x=0;x<23;x++){
 let yy=70+j*12+Math.sin(x/23*3.14)*4;
 rect(x,yy,1,1,ink);
}
rect(22,61,3,135,ink);rect(13,68,22,2,ink);rect(17,64,2,6,ink);rect(28,64,2,6,ink);
rect(17,82,13,10,ink);rect(20,83,2,8,edge);
rect(0,170,154,40,ink);rect(0,169,155,2,edge);rect(0,168,155,1,glow);rect(0,174,155,2,edge);
for(let x=7;x<150;x+=23)rect(x,169,1,7,ink);
// Small cat from behind. Ears, scarf, paws and curled tail.
const cx=108,cy=168;
for(let k=0;k<36;k++){
 let x=cx-9-k*.86,y=cy-2+Math.sin(k*.17)*2.7-Math.max(0,k-26)*(.85+.5*Math.sin(t*2));
 rect(x,y-3,4,4,ink);
}
const cat=['#...............#','##.............##','###...........###','####.#######.####','#################','#################','#################','#################','.###############.','..#############..','...###########...','....#########....','...###########...','...###########...','..#############..','..#############..','.###############.','.###############.','.###############.','..#############..'];
cat.forEach((row,j)=>[...row].forEach((pix,i)=>{if(pix==='#'){rect(cx+i*2-16,cy-40+2*j,2,2,ink);if(j===0||cat[j-1][i]!=='#')rect(cx+i*2-16,cy-40+2*j,2,1,glow)}}));
rect(cx-9,cy-19,20,2,'#63edd1');rect(cx+8,cy-18,4,3,'#48baa9');
for(let i=0;i<15;i++)rect(cx+11+i,cy-18+2*Math.sin(i*.38-t*2),2,2,'#63edd1');
for(let k=0;k<22;k++){let x=212-(t*36%335)+k,y=15+(212-x)*.36;if(y<78&&k%2===0)rect(x,y,2,1,k<5?'#fffbe0':'#ffffff66')}

for(let i=0;i<42;i++)rect(rnd()*256,119-(rnd()*98+t*(2+i%4))%98,1,2,'#fff8b6');
}
document.addEventListener("modechange",()=>paintWorld(0));paintWorld(0);if(!matchMedia('(prefers-reduced-motion: reduce)').matches){let time=0;setInterval(()=>{if(!document.hidden&&world.getBoundingClientRect().bottom>0)paintWorld(time+=.09)},90)}


