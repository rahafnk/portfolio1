(()=>{
const section=document.querySelector('.inquiries'),form=section.querySelector('form'),status=form.querySelector('output'),button=form.querySelector('button');
if(en){
 section.querySelector('h2').textContent='Tell me about your project';
 section.querySelector('p').textContent='What would you like to build? Share a few details and I’ll get back to you by email.';
 section.querySelector('a').textContent='Prefer WhatsApp? Message me ↗';
 form.querySelectorAll('label span').forEach((s,i)=>s.textContent=['Name','Email','Project type','Project details'][i]);
 form.querySelectorAll('option').forEach((o,i)=>o.textContent=['Select a service','Customer automation','Game development','Link page','AI assistant','Other collaboration'][i]);
 form.querySelector('p').textContent='By submitting, you agree to storage on Netlify so I can follow up by email. Do not include passwords or sensitive information.';
 button.textContent='Send inquiry';
}
const offline=location.protocol==='file:';
if(offline)status.textContent=en?'Local preview. Submissions require an active Netlify deployment.':'معاينة محلية فقط. استقبال الطلبات يتطلب نشر الموقع وتفعيل النموذج في Netlify.';
const message=form.elements.message;
message.oninput=()=>message.setCustomValidity(message.value.trim()?'':(en?'Describe your project.':'اكتب تفاصيل مشروعك.'));
form.onsubmit=async e=>{
 e.preventDefault();message.oninput();
 if(!form.reportValidity()||offline||button.disabled)return;
 button.disabled=true;status.textContent=en?'Sending…':'جارٍ الإرسال…';
 try{
 const response=await fetch(form.action,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});
 if(!response.ok||!(await response.text()).includes('data-inquiry-received'))throw Error();
 form.reset();status.textContent=en?'Thank you. Your request has been submitted.':'شكرًا لك، تم إرسال طلبك.';
 }catch{
 status.textContent=en?'Submission could not be confirmed. Your text is still here. Contact me via WhatsApp.':'تعذّر تأكيد الإرسال. احتفظنا بالنص في النموذج، ويمكنك التواصل عبر واتساب.';
 }finally{button.disabled=false}
};
})();