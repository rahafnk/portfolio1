const $=s=>document.querySelector(s);
let typing;
function welcome(){
 clearInterval(typing);const out=$('#hello'),msg='حيّاك في عالمي! أنا روفي، كيف أقدر أساعدك؟';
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
[/اتمت|ارسال|بوت|ذكاء|عميل|عملاء|automation|\bai\b/,'تطوّر رهف مسارات تستقبل الطلب وتخصص الرد حسب نوع الخدمة. جرّب نموذج الإرسال هنا.','#automation'],
[/لينك|روابط|رابط|linktree/,'رهف تصمم صفحات تجمع حساباتك وخدماتك بهوية واحدة. هذا قالب وردي للتجربة.','links/index.html'],
[/تكنو|تيكنو|ريبو|مجتمع|techno/,'رهف مؤسسة مشاركة ونائبة المديرة في مجتمع تكنو ريبوس.','https://link-technorepos.netlify.app/'],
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

