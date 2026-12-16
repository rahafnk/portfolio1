// Character rig in the original 1024 × 1536 illustration coordinates.
(() => {
 const pad=document.querySelector('#player'), photo=pad.querySelector('img');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 async function start(){
 await photo.decode();
 const layer=()=>{const c=document.createElement('canvas');c.width=1024;c.height=1536;return c};
 const body=layer(),b=body.getContext('2d'),stage=layer(),c=stage.getContext('2d');
 const path=d=>new Path2D(d);
 const hand=path('M705 418 Q697 396 699 379 Q701 365 692 345 Q691 334 701 337 Q710 338 717 366 L720 369 L747 308 Q755 294 762 300 Q768 302 763 316 L751 351 L775 305 Q784 294 791 302 Q795 306 789 317 L769 353 L795 319 Q804 310 810 318 Q814 325 805 338 L784 371 L807 350 Q817 343 822 350 Q826 355 817 365 L789 391 Q778 413 755 433 Q728 432 705 418 Z');
 const kitten=path('M358 506 Q343 497 342 479 L349 460 Q333 438 335 405 Q355 400 387 407 Q412 393 431 394 Q453 368 471 359 Q488 373 492 410 Q527 437 518 473 Q513 497 476 503 Q394 533 358 506Z');
 b.drawImage(photo,0,0);
 function clearJoint(shape,color,width){
 b.save();b.globalCompositeOperation='destination-out';b.lineWidth=width;b.stroke(shape);b.fill(shape);b.restore();
 b.save();b.globalCompositeOperation='destination-over';b.fillStyle=color;b.fillRect(325,352,210,175);b.restore()
 }
 clearJoint(kitten,'#1b1020',2);
 b.save();b.globalCompositeOperation='destination-over';b.fillStyle='#edc6b1';b.fill(path('M366 504L483 488L492 508L380 525Z'));b.restore();
 b.save();b.globalCompositeOperation='destination-out';b.lineWidth=4;b.stroke(hand);b.fill(hand);b.restore();
 b.save();b.globalCompositeOperation='destination-over';
 const hair=b.createLinearGradient(686,370,785,350);hair.addColorStop(0,'#190e17');hair.addColorStop(.55,'#402130');hair.addColorStop(1,'#663549');b.fillStyle=hair;
 b.fill(path('M680 283Q750 326 772 404L785 440L679 438Z'));b.restore();
 // Skin and fur shading for the closed eyelids.
 function blend(x,y,rx,ry,color){
 c.save();c.translate(x,y);c.scale(rx,ry);const g=c.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,color);g.addColorStop(.72,color);g.addColorStop(1,color+'00');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
 }
 function stroke(d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke(path(d))}
 function eyelid(x,y,angle,side,cat,joy){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(side,1);
 if(cat){blend(0,0,25,19,'#fff0db');stroke('M-12 2 Q0 12 14 0','#583338',3.5)}
 else{
 c.save();c.clip(path('M-38 -33L41 -36L55 -18L48 22L24 33L-34 33Z'));
 blend(4,-2,58,42,side<0?'#f9b7a7':'#ffb9aa');blend(0,3,40,21,'#ffd0b9');c.restore();
 stroke(joy?'M-28 7Q-2 -19 32 0L40 -5':'M-29 5Q-2 23 33 3L40 -3','#2c111c',6);
 stroke(joy?'M26 -2l6 -7':'M28 6l8 2','#32101e',3)
 }c.restore()
 }
 function mouth(open,surprise){
 c.save();c.translate(534,318);c.rotate(-.19);blend(0,0,50,29,'#ffb7a7');
 if(surprise){c.fillStyle='#862734';c.beginPath();c.ellipse(0,0,11,9+open*7,0,0,7);c.fill()}
 else{
 const h=5+open*20;c.fillStyle='#7a1726';c.fill(path('M-32 -6Q0 1 32 -6Q0 '+h*1.8+' -32 -6'));
 if(open>.3){stroke('M-18 -2Q0 2 18 -2','#fff8ee',4);stroke('M-8 '+h*.59+'q8 3 16 0','#ff848d',5)}
 }c.restore()
 }
 function joint(shape,x,y,angle,dy,inside){
 c.save();c.translate(x,y+dy);c.rotate(angle);c.translate(-x,-y);c.clip(shape);c.drawImage(photo,0,0);if(inside)inside();c.restore()
 }
 let seen=true,clickTime=-99,phase=-1,last=-1,raf=0;
 const startAt=performance.now()/1000;
 const moods=['welcome','wink','delight','surprise','kitten','smile'];
 function draw(t){
 const elapsed=t-clickTime,active=elapsed<1.85,kind=active?moods[phase]:'idle';
 c.clearRect(0,0,1024,1536);c.drawImage(body,0,0);
 let wave=active?elapsed:t%7.8;
 let angle=wave<1.65?Math.sin(wave*12)*.33*Math.sin(Math.PI*wave/1.65):0;
 if(kind==='kitten')angle*=.25;
 c.fillStyle='#e5a292';c.fill(path('M711 402L754 409L755 430Q733 430 710 420Z'));
 joint(hand,732,421,angle,0);
 // Keep the sleeve in front of the moving wrist.
 c.save();c.clip(path('M696 412Q738 438 767 424L764 454L691 450Z'));c.drawImage(photo,0,0);c.restore();
 const happy=kind==='delight'||kind==='smile',blink=t%4.2>3.99||t%9.1>8.95;
 if(blink||kind==='wink'&&elapsed<.83||happy&&elapsed<.65)eyelid(462,257,-.19,-1,false,happy||kind==='wink');
 if(blink||happy&&elapsed<.65)eyelid(579,233,-.28,1,false,happy);
 if(active){
 if(happy||kind==='kitten'){blend(439,301,31,14,'#ff9194');blend(606,265,23,11,'#ff9194')}
 mouth(elapsed<1.55?.5+.5*Math.sin(elapsed*21):.36,kind==='surprise'&&elapsed<.7);
 }
 const excitement=kind==='kitten'?1:0;
 joint(kitten,442,506,.055*Math.sin(t*1.9)+(active?.09*Math.sin(elapsed*4):0)+excitement*.09*Math.sin(elapsed*7),-2-3*Math.sin(t*2.5)-excitement*5*Math.abs(Math.sin(elapsed*6)),()=>{
 if(t%3.7>3.43||kind==='kitten'&&elapsed<.72){eyelid(412,466,-.28,-1,true);eyelid(467,445,-.32,1,true)}
 });
 if(active&&elapsed<1.25){
 c.save();c.globalAlpha=Math.min(1,(1.25-elapsed)*3);c.fillStyle=kind==='kitten'?'#ff99d2':'#fff6a0';c.font='bold 66px Arial';c.fillText(kind==='kitten'?'♥':'✦',224,452-85*elapsed);c.restore()
 }
 }
 function frame(ms){if(!seen||document.hidden||reduce.matches){raf=0;return}
 if(ms-last>=32){draw(ms/1000-startAt);last=ms}raf=requestAnimationFrame(frame)}
 function sync(){stage.hidden=reduce.matches;photo.style.visibility=reduce.matches?'visible':'hidden';if(!raf&&!reduce.matches&&seen&&!document.hidden)raf=requestAnimationFrame(frame)}
 stage.className='character';stage.setAttribute('aria-hidden','true');pad.insertBefore(stage,photo.nextSibling);
 pad.addEventListener('click',()=>{phase=(phase+1)%moods.length;clickTime=performance.now()/1000-startAt;pad.dataset.expression=moods[phase]});
 new IntersectionObserver(([entry])=>{seen=entry.isIntersecting;sync()}).observe(pad);
 reduce.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);draw(0);sync()
 }
 start().catch(()=>{photo.style.visibility='visible';pad.querySelector('.character')?.remove()})
})();
