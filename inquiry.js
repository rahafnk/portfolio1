(() => {
 const form=document.querySelector('#inquiry');
 const {service,client,timing}=form.elements;
 const holder=form.querySelector('#questions'),draft=form.querySelector('#draft');
 const prompts=en?{
  auto:['Which channel do customers use today?','What should happen automatically when a request arrives?'],
  game:['What is the event and who will play?','What should players do or learn?'],
  links:['What is your brand or business called?','Which links, colors and visual elements should the page include?']
 }:{
  auto:['وين تستقبل طلبات العملاء حاليًا؟','وش الخطوة اللي تبيها تصير تلقائيًا بعد وصول الطلب؟'],
  game:['وش نوع الفعالية ومين المشاركين؟','وش تبي اللاعب يسوي أو يتعلّم؟'],
  links:['وش اسم مشروعك أو علامتك؟','وش الروابط والألوان وتفاصيل الهوية اللي تبيها في الصفحة؟']
 };
 function clear(){draft.hidden=true;draft.querySelector('a').removeAttribute('href')}
 for(const [key,questions] of Object.entries(prompts)){
  const fields=document.createElement('div');
  fields.dataset.key=key;
  for(const question of questions){
   const label=document.createElement('label'),area=document.createElement('textarea');
   area.maxLength=380;area.rows=2;area.required=true;
   area.oninput=()=>area.setCustomValidity(area.value.trim()?'':(en?'Please enter details.':'اكتب تفاصيل طلبك.'));
   label.append(question,area);fields.append(label);
  }
  holder.append(fields);
 }
 function refresh(){
  clear();
  for(const fields of holder.children){
   fields.hidden=fields.dataset.key!==service.value;
   fields.querySelectorAll('textarea').forEach(area=>area.disabled=fields.hidden);
  }
 }
 service.onchange=refresh;form.oninput=clear;
 document.querySelectorAll('[data-service]').forEach(link=>link.onclick=()=>{
  service.value=link.dataset.service;refresh();
 });
 refresh();
 if(location.hash==='#automation'){service.value='auto';refresh();location.replace('#contact')}
 form.onsubmit=e=>{
  e.preventDefault();
  const lines=[(en?'Hi Rahaf, I’m ':'مرحبًا رهف، معك ')+client.value.trim(),(en?'Service: ':'الخدمة المطلوبة: ')+service.selectedOptions[0].textContent];
  holder.querySelectorAll('textarea:enabled').forEach((a,i)=>lines.push(prompts[service.value][i]+'\n'+a.value.trim()));
  if(timing.value.trim())lines.push((en?'Timing: ':'الموعد المطلوب: ')+timing.value.trim());
  const text=lines.join('\n\n');
  draft.querySelector('output').textContent=text;
  draft.querySelector('a').href='https://wa.me/966553781638?text='+encodeURIComponent(text);
  draft.hidden=false;draft.scrollIntoView({block:'nearest'});
 };
})();
