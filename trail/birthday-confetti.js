// On Nico's birthday the welcome screen throws confetti and the first tap starts Katy Perry's "Birthday".
(() => {
 const start=Date.parse('2026-12-24T00:00:00-05:00');
 const forced=new URLSearchParams(location.search).has('confetti');
 // Florida time, with a few late-night hours so the party doesn't stop at midnight.
 if(!forced && (Date.now()<start || Date.now()>=start+27*36e5))return;
 const welcome=document.getElementById('bayWelcome');
 if(!welcome)return;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const colors=['#ff3b3b','#ff8a1f','#ffd91a','#3ed35f','#22b8f0','#5b6cff','#b44dff','#ff4fb0'];
 let canvas,ctx,bits=[],frame=0,last=0;
 function size(){
   const ratio=Math.min(devicePixelRatio||1,2);
   canvas.width=innerWidth*ratio;canvas.height=innerHeight*ratio;
   ctx.setTransform(ratio,0,0,ratio,0,0);
 }
 function tick(now){
   const dt=Math.min((now-last)/1000,.05);last=now;
   ctx.clearRect(0,0,innerWidth,innerHeight);
   bits=bits.filter(bit=>bit.y<innerHeight+30);
   for(const bit of bits){
     bit.vy=Math.min(bit.vy+520*dt,bit.fall);
     bit.vx*=1-1.6*dt;
     bit.x+=(bit.vx+Math.sin(now/260+bit.sway)*38)*dt;bit.y+=bit.vy*dt;
     bit.spin+=bit.turn*dt;
     ctx.save();ctx.translate(bit.x,bit.y);ctx.rotate(bit.spin);
     ctx.scale(1,Math.cos(now/140+bit.sway));
     ctx.fillStyle=bit.color;
     if(bit.round){ctx.beginPath();ctx.arc(0,0,bit.w/2,0,7);ctx.fill()}
     else ctx.fillRect(-bit.w/2,-bit.h/2,bit.w,bit.h);
     ctx.restore();
   }
   if(bits.length)frame=requestAnimationFrame(tick);
   else{frame=0;canvas.remove();canvas=null}
 }
 function throwConfetti(count,pop){
   if(calm)return;
   if(!canvas){
     canvas=document.createElement('canvas');
     canvas.setAttribute('aria-hidden','true');
     canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;padding:0;background:none;z-index:10001;pointer-events:none';
     ctx=canvas.getContext('2d');
     document.body.append(canvas);size();
   }
   // The top layer keeps the confetti in front of the opening scene's dialog.
   if(canvas.showPopover){
     canvas.popover='manual';
     try{if(canvas.matches(':popover-open'))canvas.hidePopover();canvas.showPopover()}catch{}
   }
   for(let n=0;n<count;n++){
     const side=n%2?1:-1;
     bits.push(pop?{
       x:innerWidth/2+side*innerWidth*.42,y:innerHeight*.72,
       vx:-side*(120+Math.random()*innerWidth*.9),vy:-(420+Math.random()*620)
     }:{
       x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.9,vx:0,vy:60+Math.random()*120
     });
     Object.assign(bits.at(-1),{
       fall:130+Math.random()*150,w:7+Math.random()*7,h:4+Math.random()*5,round:Math.random()<.22,
       spin:Math.random()*7,turn:(Math.random()-.5)*9,sway:Math.random()*7,
       color:colors[Math.floor(Math.random()*colors.length)]
     });
   }
   if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 addEventListener('resize',()=>{if(canvas)size()});

 // Runs after the map's own welcome copy is set.
 document.addEventListener('DOMContentLoaded',()=>{
   const title=document.getElementById('welcomeTitle'),letter=document.getElementById('welcomeLetter');
   const returning=title.textContent.startsWith('Welcome back');
   title.textContent='Happy Birthday, Nico!';
   letter.textContent=returning
     ?'I’m so proud of you. Turn your sound up, then tap below. Cosmo’s right where you left him.'
     :'I’m so proud of you. I made you a game for your birthday :) Turn your sound up. Cosmo has your first clue.';
   // Party mode: a rainbow sweeps the welcome screen and the greeting.
   const paint=document.createElement('style');
   paint.textContent=`
#bayWelcome.party{background:linear-gradient(90deg,#ff5b5bd9,#ffa53dd9,#ffe14ad9,#5fdc7cd9,#45c3f5d9,#7d83ffd9,#c66bffd9,#ff6fc0d9,#ff5b5bd9) 0 0/300% 100%,url(birthday-bay.webp) center/cover;animation:partyWash 9s linear infinite}
#bayWelcome.party h2{background:linear-gradient(90deg,#e0142c,#e86a00,#b88a00,#12933a,#0a7fc4,#4a3fe0,#a022d6,#e0142c) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:partySweep 4s linear infinite}
#bayWelcome.party h2 span{-webkit-text-fill-color:initial;color:initial}
@keyframes partyWash{to{background-position:-150% 0,center}}
@keyframes partySweep{to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){#bayWelcome.party,#bayWelcome.party h2{animation:none}}`;
   document.head.append(paint);
   welcome.classList.add('party');
   const popper=document.createElement('span');popper.textContent=' 🎉';title.append(popper);
   throwConfetti(170,false);
 });

 document.getElementById('enterBay').addEventListener('click',()=>{
   setTimeout(()=>throwConfetti(220,true));
   const song=document.getElementById('giftTune');
   if(!song || !window.setGiftMusic)return;
   // The tap lets Safari start the song. The map theme comes back when it ends.
   window.setGiftMusic(true);
   // Play it straight from the tap too, so it starts even when the map music was switched off.
   if(song.paused)song.play().catch(()=>{});
   song.addEventListener('ended',()=>{
     if(!document.querySelector('dialog[open] #giftMusic'))window.setGiftMusic(false);
   },{once:true});
 },{once:true});
})();
