(()=>{const player=document.getElementById("player");
const hero=document.querySelector('.intro'),artboard=hero.querySelector('.world'),trigger=document.createElement('button');
trigger.className='meet';trigger.innerHTML=en?'✦ Meet my avatar':'✦ قابل شخصيتي';trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls','player');
artboard.after(trigger);
const exit=document.createElement('button');exit.className='exitAvatar';exit.textContent='×';exit.setAttribute('aria-label',en?'Close avatar':'إغلاق الشخصية');exit.hidden=true;trigger.after(exit);
function toggleAvatar(open){
 hero.classList.toggle('reveal',open);exit.hidden=!open;trigger.hidden=open;trigger.setAttribute('aria-expanded',String(open));player.hidden=!open;
 if(open){player.focus({preventScroll:true});player.click()}else trigger.focus({preventScroll:true})
}
trigger.onclick=()=>toggleAvatar(true);exit.onclick=()=>toggleAvatar(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hero.classList.contains('reveal'))toggleAvatar(false)});
hero.querySelector('small').textContent=en?'AI  /  AUTOMATION  /  GAME DEVELOPMENT':'RAHAF ALNAKHEBI';
hero.querySelector('h1').innerHTML=en?'Rahaf Alnakhebi<span>.</span>':'أهلًا، أنا رهف<span>.</span>';
hero.querySelector('p').textContent=en?'Explore my web projects, from a WhatsApp message composer to an arcade with six games.':'جرّب مشاريعي، من أداة تجهّز لك رسالة واتساب إلى صالة فيها ست ألعاب تشتغل من المتصفح.';
if(en)document.querySelector('nav a[href="about.html"]').textContent='About';
})();