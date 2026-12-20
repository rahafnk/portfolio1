(() => {
 const $=s=>document.querySelector(s);
 if(en)document.title='Projects | Rahaf Alnakhebi';
const games=[['mario','Super Mario Run'],['chess','الشطرنج'],['bike-rider','سباق الدراجات'],['zoo','حارس الحديقة'],['rock-paper-scissors','حجر، ورقة، مقص'],['flappy-bird','Flappy Bird']];
for(const [id,title] of games){
 const card=document.createElement('a');card.href='games/'+id+'/index.html';
 card.innerHTML=(id==='mario'?'<div class="scene"></div>':'<img loading="lazy" alt="" src="images/projects/'+id+'.jpg">')+(en?({chess:'Chess',zoo:'Zoo Keeper','bike-rider':'Bike Rider','rock-paper-scissors':'Rock Paper Scissors'}[id]||title):title)+' ↗';$('.arcade').append(card);
}

 const labels=en?['Projects','Game demos']:['أعمال منفّذة','تجارب الألعاب'];
 const search=$('#find'), filters=$('#categories'), status=$('#results');
 if(en) search.placeholder='Search projects';
 search.setAttribute('aria-label',search.placeholder);
 const rows=[...document.querySelectorAll('.showcase article,.arcade a')];
 const names=['تذكرة ورشة flutter ticket technorepos','ليلة الروبوت robot night technorepos','mario ماريو','chess شطرنج','bike دراجات','zoo حديقة','rock paper scissors حجر ورقة مقص','flappy bird طائر'];
 const clean=t=>t.toLowerCase().replace(/[ًَُِّْ]/g,'').replace(/[أإآ]/g,'ا').trim();
 const records=rows.map((el,i)=>({el,group:i<2?0:1,words:clean(el.textContent+' '+names[i])}));
 let category=0;
 function update(){
   const q=clean(search.value);
   let count=0;
   for(const {el,group,words} of records){
     el.hidden=!((category===group)&&words.includes(q));
     if(!el.hidden)count++;
   }
   [...filters.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(category===i)));
   $('.showcase').hidden=!$('.showcase article:not([hidden])');
   $('#gameList').hidden=!$('.arcade a:not([hidden])');
   status.textContent=count?(en?'Showing '+count+' of '+records.filter(r=>r.group===category).length:'المعروض '+count+' من '+records.filter(r=>r.group===category).length):(en?'No results. Try another search or category.':'ما فيه نتائج. جرّب كلمة ثانية أو غيّر التصنيف.');
 }
 labels.forEach((label,i)=>{
   const b=document.createElement('button');
   b.textContent=label;
   b.onclick=()=>{category=i;search.value='';update()};
   filters.append(b);
 });
 search.oninput=()=>{update()};
 function showGames(){
   if(location.hash!=='#projects')return;
   search.value='';category=1;update();
   $('#selected').scrollIntoView();
 }
 window.addEventListener('hashchange',showGames);
 document.addEventListener('click',e=>{if(e.target.closest('a[href="#projects"]') && location.hash==='#projects')showGames()});
 update();showGames();
})();
