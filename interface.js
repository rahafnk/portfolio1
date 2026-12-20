const root=document.documentElement;
function readPref(k){try{return localStorage.getItem(k)}catch{return null}}
function savePref(k,v){try{localStorage.setItem(k,v)}catch{}}
const en=(new URLSearchParams(location.search).get('lang')||readPref('rahaf-lang'))==='en';
root.lang=en?'en':'ar';root.dir=en?'ltr':'rtl';
const mainPage=!!document.querySelector('#world');
const labels={"رهف":"Rahaf","الأتمتة":"Automation","الألعاب":"Games","صفحات الروابط":"Link pages","المجتمع":"Community","تواصل معي":"Contact me","أهلًا، أنا رهف":"Hi, I’m Rahaf","أطوّر حلول الذكاء الاصطناعي وأؤتمت تواصل المشاريع مع عملائها. وأصنع ألعاب متصفح وصفحات روابط بهوية خاصة.":"I build AI tools and automate customer conversations. I also make browser games and personal link pages.","شوف أعمالي ↓":"See my work ↓","✦ اضغط هنا":"✦ Tap here","من أول رسالة":"From first message","إلى متابعة العميل.":"to follow-up.","أربط نموذج الطلب بقناة التواصل، وأجهّز ردًا حسب الخدمة المطلوبة. جرّب كيف يحوّل بوت الإرسال بيانات بسيطة إلى رسالة جاهزة للمراجعة.":"I connect inquiry forms to messaging channels and tailor replies to the service requested. Try the composer below.","تجهيز رسالة واتساب":"Try the message composer","الاسم":"Name","الخدمة":"Service","أتمتة التواصل":"Customer automation","تطوير لعبة":"Game development","صفحة روابط":"Link page","مساعد ذكي":"AI assistant","استقبال":"Receive","تخصيص":"Personalize","مراجعة":"Review","تجهيز الرسالة":"Prepare message","فتح محادثة رهف ↗":"Chat with Rahaf ↗","تُرسل الرسالة فقط بعد تأكيدك في واتساب.":"Review and send your message in WhatsApp.","خذ جولة في ألعابي.":"Play my games.","كل روابطك في صفحة.":"Your links, one page.","أصمّم صفحات روابط مخصّصة لهوية الأفراد والعلامات التجارية، تجمع المتجر وحسابات التواصل والحجوزات في مكان واحد.":"I design custom pages that bring storefronts, social profiles and bookings together.","جرّب القالب الوردي ↗":"Try the pink template ↗","اسمك هنا":"Your name","رابطي الرئيسي ↗":"Main link ↗","مشاريعي ↗":"My work ↗","تواصل معي ↗":"Get in touch ↗","أنا مؤسسة مشاركة ونائبة المديرة في مجتمع Techno Repos. أشارك في تحويل أفكار الفعاليات إلى تجارب تفاعلية تجمع التعلّم واللعب.":"I’m co-founder and deputy director of Techno Repos. I help turn community events into interactive experiences that mix learning and play.","زيارة المجتمع ↗":"Visit the community ↗","تذكرتك مع Techno وRevo وSimo ↗":"Your ticket with Techno, Revo & Simo ↗","تحدّي ليلة الروبوت ↗":"Robot Night challenge ↗","عندك فكرة؟ خلّينا نتكلم.":"Have an idea? Let’s talk.","اسأل روفي":"Ask Rovi","روفي · مساعد رهف":"Rovi · Rahaf’s assistant","حيّاك! أنا روفي، اسألني عن مشاريع رهف.":"Hi! I’m Rovi. Ask me about Rahaf’s projects.","ألعاب":"Games","صفحات الروابط":"Link pages","التواصل":"Contact","إرسال":"Send"};
Object.assign(labels,{'←':'→','→ العودة':'← Back','+ إضافة صورة':'+ Add photo','اسمك هنا':'Your name','نبذة قصيرة عنك وتخصصك':'Your bio or role','خصّص صفحتك واحفظها':'Customize and save','أدخل بياناتك والروابط التي تريد إظهارها. ستختفي الحقول الفارغة عند التنزيل. تبقى الصورة في متصفحك وتُضمَّن في الملف الذي تنزّله.':'Add your details and links. Empty fields are hidden on export. Your photo stays in this browser and is embedded in your download.','الاسم بالإنجليزية':'Name in English','المسمى أو النبذة':'Role or bio','+ رابط إضافي':'+ Add link','إزالة الصورة':'Remove photo','تنزيل صفحتي':'Download page','مشاريعي':'My projects','تواصل معي':'Contact me','لإكمال تصميمك تواصل مع رهف ↗':'Contact Rahaf to finish your design ↗'});
if(en){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while(node=walker.nextNode()){const k=node.data.trim();if(k&&typeof labels[k]==='string')node.data=node.data.replace(k,labels[k])}
 document.title=mainPage?'Rahaf Alnakhebi | AI, automation and games':'Personal link page';
}
const langButton=document.querySelector('#lang'),themeButton=document.querySelector('#theme');
langButton.textContent=en?'عربي':'EN';langButton.lang=en?'ar':'en';
const scrollKey='rahaf-lang-scroll:'+location.pathname;
langButton.onclick=()=>{
 const l=en?'ar':'en',u=new URL(location.href);
 savePref('rahaf-lang',l);
 u.searchParams.set('lang',l);
 u.hash='';
 const sections=[...document.querySelectorAll('header,main>section,footer')];
 const index=sections.findIndex(el=>el.getBoundingClientRect().bottom>0);
 const top=sections[index]?.getBoundingClientRect().top;
 try{sessionStorage.setItem(scrollKey,JSON.stringify({url:u.href,index,top,y:scrollY}))}catch{}
 history.scrollRestoration='manual';
 location.replace(u.href);
};
try{
 const saved=JSON.parse(sessionStorage.getItem(scrollKey));
 sessionStorage.removeItem(scrollKey);
 if(saved && saved.url===location.href){
  history.scrollRestoration='manual';
  window.addEventListener('load',()=>{
   const el=document.querySelectorAll('header,main>section,footer')[saved.index];
   const y=saved.index===0||saved.y<2?0:el?scrollY+el.getBoundingClientRect().top-saved.top:saved.y;
   window.scrollTo({top:y,behavior:'instant'});
   requestAnimationFrame(()=>{window.scrollTo({top:y,behavior:'instant'});history.scrollRestoration='auto'});
  },{once:true});
 }
}catch{}
function mode(m){root.dataset.mode=m;const day=m==='light';themeButton.textContent=day?'☾':'☀';themeButton.title=day?(en?'Dark mode':'الوضع الداكن'):(en?'Light mode':'الوضع الفاتح');themeButton.setAttribute('aria-label',themeButton.title);document.dispatchEvent(new Event('modechange'))}
mode(readPref('rahaf-mode')||(mainPage||document.querySelector('#about,.catalog')?'dark':'light'));themeButton.onclick=()=>{mode(root.dataset.mode==='light'?'dark':'light');savePref('rahaf-mode',root.dataset.mode)};
if(mainPage){
if(en){document.querySelector('#chat input').placeholder='Ask a question…';document.querySelector('#chat input').setAttribute('aria-label','Your question');document.querySelector('#close').setAttribute('aria-label','Close')}
}
const effectiveLang=en?'en':'ar';
if(location.search.includes('lang='))savePref('rahaf-lang',effectiveLang);

const navigation = document.querySelector('header nav');
if (navigation) {
  const toggle = document.createElement('button');
  const compact = matchMedia('(max-width: 1000px)');
  navigation.id = 'main-nav';
  toggle.className = 'menu-toggle';
  toggle.setAttribute('aria-controls', navigation.id);
  toggle.setAttribute('aria-label', en ? 'Menu' : 'القائمة');
  navigation.before(toggle);
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.hidden = compact.matches && !open;
  }
  setMenu(false);
  toggle.onclick = () => setMenu(navigation.hidden);
  compact.onchange = () => setMenu(false);
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (event.target !== toggle && !navigation.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
}

if (en) document.querySelectorAll('[data-en]').forEach(el => el.textContent = el.dataset.en);

// Keep external links readable on devices without diagonal arrow glyphs.
document.querySelectorAll('.events a,footer a').forEach(link => {
  if (link.textContent.endsWith(' ↗')) link.textContent = link.textContent.slice(0,-2);
});
