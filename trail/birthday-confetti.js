// On Nico's birthday the welcome screen throws a rainbow party and the first tap starts Katy Perry's "Birthday".
(() => {
 // Cosmo's rainbow harness is a keepsake: once unlocked he wears it on every visit.
 const harnessKey='birthday-bay-rainbow-harness';
 const rainbowArt=new URL('cosmo-rainbow.webp',document.currentScript.src).href;
 let harness=false;
 try{harness=localStorage.getItem(harnessKey)==='yes'}catch{}
 const plainArt=document.currentScript.src.replace(/trail\/[^/]*$/,'cosmo.webp');
 function wearHarness(){
   // Every picture of Cosmo in his green vest: welcome, intro, map, catch scene and ticket.
   for(const art of document.querySelectorAll('img')){
     if(art.getAttribute('src')==='../cosmo.webp' && !art.closest('.harnessReveal'))art.src=rainbowArt;
   }
 }
 function keepHarness(){
   wearHarness();
   // The game adds and swaps Cosmo pictures as it goes. Shiny Cosmo keeps his own look.
   new MutationObserver(wearHarness).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 }
 if(harness)document.addEventListener('DOMContentLoaded',keepHarness);

 const start=Date.parse('2026-12-24T00:00:00-05:00');
 const forced=new URLSearchParams(location.search).has('confetti');
 // Florida time, with a few late-night hours so the party doesn't stop at midnight.
 if(!forced && (Date.now()<start || Date.now()>=start+27*36e5))return;
 const welcome=document.getElementById('bayWelcome');
 if(!welcome)return;
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const colors=['#ff3b3b','#ff8a1f','#ffd91a','#3ed35f','#22b8f0','#5b6cff','#b44dff','#ff4fb0'];
 const pick=list=>list[Math.floor(Math.random()*list.length)];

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
 // Each piece starts from the position and speed that make(n) returns.
 function throwConfetti(count,make){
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
     bits.push({
       ...make(n),
       fall:130+Math.random()*150,w:7+Math.random()*7,h:4+Math.random()*5,round:Math.random()<.22,
       spin:Math.random()*7,turn:(Math.random()-.5)*9,sway:Math.random()*7,color:pick(colors)
     });
   }
   if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
 }
 const rain=()=>({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.9,vx:0,vy:60+Math.random()*120});
 const cannons=n=>{
   const side=n%2?1:-1;
   return {x:innerWidth/2+side*innerWidth*.42,y:innerHeight*.72,vx:-side*(120+Math.random()*innerWidth*.9),vy:-(420+Math.random()*620)};
 };
 function puff(x,y,count){
   throwConfetti(count,()=>{
     const angle=Math.random()*7,speed=90+Math.random()*330;
     return {x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-160};
   });
 }
 addEventListener('resize',()=>{if(canvas)size()});

 // Little chiptune songs. They are made in the browser, so they also play offline.
 const happy=[[67,.75],[67,.25],[69,1],[67,1],[72,1],[71,2],[67,.75],[67,.25],[69,1],[67,1],[74,1],[72,2],
   [67,.75],[67,.25],[79,1],[76,1],[72,1],[71,1],[69,2],[77,.75],[77,.25],[76,1],[72,1],[74,1],[72,3]];
 const jolly=[[67,1],[76,2],[76,1],[76,1],[74,1],[76,1],[77,3],[76,2],[76,1],[74,2],[74,1],[74,1],[72,1],[74,1],[76,3],[72,2],[74,1],
   [76,2],[76,1],[76,1],[74,1],[76,1],[77,3],[81,2],[81,1],[79,1],[81,1],[79,1],[77,2],[74,1],[72,5]];
 const songs=[['Happy Birthday',happy,.4],['Jolly Good Fellow',jolly,.2]];
 // Each tune is rendered to a small WAV and played as ordinary audio.
 // Safari plays that from a tap even when the iPhone's silent switch is on.
 const rate=22050,clips=new Map();
 function clip(name,notes,beat){
   if(clips.has(name))return clips.get(name);
   let seconds=0;
   for(const [,beats] of notes)seconds+=beats*beat;
   const pcm=new Float32Array(Math.ceil((seconds+.5)*rate));
   let at=0;
   for(const [midi,beats] of notes){
     const length=beats*beat*.92,from=Math.floor(at*rate),count=Math.floor((length+.12)*rate);
     const pitch=440*2**((midi-69)/12);
     for(let n=0;n<count;n++){
       const t=n/rate,fade=Math.min(t/.012,1)*Math.exp(-5.5*t/length);
       const square=Math.sin(2*Math.PI*pitch*t)>=0?1:-1;
       const triangle=4*Math.abs((pitch/2*t)%1-.5)-1;
       pcm[from+n]+=(square*.13+triangle*.24)*fade;
     }
     at+=beats*beat;
   }
   const wav=new DataView(new ArrayBuffer(44+pcm.length*2));
   const text=(offset,word)=>[...word].forEach((letter,n)=>wav.setUint8(offset+n,letter.charCodeAt(0)));
   text(0,'RIFF');wav.setUint32(4,36+pcm.length*2,true);text(8,'WAVEfmt ');
   wav.setUint32(16,16,true);wav.setUint16(20,1,true);wav.setUint16(22,1,true);
   wav.setUint32(24,rate,true);wav.setUint32(28,rate*2,true);wav.setUint16(32,2,true);wav.setUint16(34,16,true);
   text(36,'data');wav.setUint32(40,pcm.length*2,true);
   pcm.forEach((level,n)=>wav.setInt16(44+n*2,Math.max(-1,Math.min(1,level))*32767,true));
   const made={url:URL.createObjectURL(new Blob([wav],{type:'audio/wav'})),seconds};
   clips.set(name,made);
   return made;
 }
 function play(name,notes,beat){
   try{
     const made=clip(name,notes,beat),player=new Audio(made.url);
     player.play().catch(()=>{});
     return made.seconds;
   }catch{return 0}
 }
 let popped=0;
 function popNote(){
   const midi=happy[popped++%happy.length][0];
   play('pop'+midi,[[midi,1]],.5);
 }
 // Quiet the map's music while a chiptune plays, then hand it back.
 function hush(seconds){
   const theme=document.getElementById('trainerSound'),katy=document.getElementById('giftTune');
   const katyOn=katy && !katy.paused,themeOn=!katyOn && theme?.getAttribute('aria-pressed')==='true';
   if(katyOn)katy.pause();
   if(themeOn)theme.click();
   setTimeout(()=>{
     if(katyOn)katy.play().catch(()=>{});
     if(themeOn && theme.getAttribute('aria-pressed')!=='true')theme.click();
   },seconds*1000);
 }
 function playSong([name,notes,beat]){
   const seconds=play(name,notes,beat);
   hush(seconds+.4);
   return seconds;
 }

 const goal=3;
 let hint;
 function unlockHarness(){
   if(harness)return;
   harness=true;
   try{localStorage.setItem(harnessKey,'yes')}catch{}
   revealHarness();
   keepHarness();
   if(hint){
     hint.textContent='🌈 You unlocked Cosmo’s rainbow harness!';
     hint.classList.add('won');
   }
   throwConfetti(200,cannons);
   play('fanfare',[[60,2.5],[72,.7],[76,.7],[79,.7],[84,4]],.18);
 }
 // Zoom in on Cosmo and pop the new harness on, so the change can't be missed.
 function revealHarness(){
   const scene=document.createElement('div');
   scene.className='harnessReveal';scene.setAttribute('role','status');
   const stage=document.createElement('div'),before=new Image(),after=new Image(),words=document.createElement('b'),close=document.createElement('small');
   before.src=plainArt;before.alt='';
   after.src=rainbowArt;after.alt='Cosmo in his rainbow harness';after.className='newHarness';
   words.textContent='🌈 Rainbow harness unlocked!';close.textContent='Tap to keep going';
   stage.append(before,after);scene.append(stage,words,close);
   document.body.append(scene);
   const done=()=>scene.remove();
   scene.addEventListener('click',done);
   setTimeout(done,6500);
 }
 function partyHat(host,className){
   const hat=document.createElement('i');
   hat.className='partyHat '+className;hat.setAttribute('aria-hidden','true');
   host.append(hat);
   return hat;
 }
 function balloons(){
   const sky=document.createElement('div');
   sky.className='partySky';sky.setAttribute('aria-hidden','true');
   for(let n=0;n<7;n++){
     const balloon=document.createElement('i');
     balloon.style.left=3+n*14+Math.random()*5+'%';
     balloon.style.setProperty('--c',colors[n%colors.length]);
     balloon.style.animationDuration=10+Math.random()*7+'s';
     balloon.style.animationDelay=-Math.random()*12+'s';
     balloon.addEventListener('animationiteration',()=>balloon.classList.remove('popped'));
     sky.append(balloon);
   }
   welcome.append(sky);
   // Balloons never cover the buttons. A tap near one pops it and plays the next note.
   welcome.addEventListener('click',event=>{
     if(event.target.closest('button,a'))return;
     const {clientX:x,clientY:y}=event;
     const hit=[...sky.children].find(balloon=>{
       if(balloon.classList.contains('popped'))return false;
       const box=balloon.getBoundingClientRect();
       return x>box.left-10 && x<box.right+10 && y>box.top-10 && y<box.bottom+10;
     });
     if(hit){
       hit.classList.add('popped');puff(x,y,26);popNote();
       if(!harness){
         if(popped>=goal)unlockHarness();
         else hint.textContent='🎈 '+(goal-popped)+' more to unlock Cosmo’s rainbow harness!';
       }
     }
     else puff(x,y,9);
   });
 }
 function partyButton(){
   const foot=document.querySelector('.mapfoot');
   if(!foot)return;
   const button=document.createElement('button');
   button.type='button';button.id='partyButton';button.textContent='🎂 Party';
   button.setAttribute('aria-label','Play a birthday song');
   let turn=0;
   button.onclick=()=>{
     const song=songs[turn++%songs.length];
     throwConfetti(150,cannons);
     button.disabled=true;button.textContent='♫ '+song[0];
     // Without balloons, the party button is the way to the harness.
     if(calm)unlockHarness();
     setTimeout(()=>{button.disabled=false;button.textContent='🎂 Party'},playSong(song)*1000+400);
   };
   foot.append(button);
 }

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
.partyHint{position:fixed;z-index:2;left:50%;top:max(10px,env(safe-area-inset-top));width:max-content;max-width:calc(100vw - 28px);box-sizing:border-box;margin:0;padding:9px 16px;border:2px solid #fff;border-radius:22px;background:#4b2d5c;box-shadow:0 4px 0 #2d1838,0 8px 18px #0005;color:#fff;font:600 16px/1.25 GameLabel,sans-serif;text-align:center;pointer-events:none;transform:translateX(-50%);animation:hintPop .6s cubic-bezier(.3,1.6,.5,1) .9s both,hintBob 2.4s ease-in-out 1.6s infinite}
.harnessReveal{position:fixed;inset:0;z-index:10002;display:grid;place-content:center;justify-items:center;gap:10px;padding:20px;background:radial-gradient(circle,#fff8e6f2 0 30%,#4b2d5ce6 75%);text-align:center;animation:revealIn .35s ease-out both}
.harnessReveal div{position:relative;width:min(74vw,52vh,360px);aspect-ratio:720/686;animation:revealZoom .9s cubic-bezier(.3,1.5,.5,1) both}
.harnessReveal div:before{content:'';position:absolute;inset:-18%;z-index:-1;border-radius:50%;background:conic-gradient(#ff3b3b,#ff8a1f,#ffd91a,#3ed35f,#22b8f0,#5b6cff,#b44dff,#ff4fb0,#ff3b3b);filter:blur(14px);opacity:0;animation:revealGlow 6s linear 1.1s both}
.harnessReveal img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.harnessReveal .newHarness{opacity:0;animation:harnessPop .7s cubic-bezier(.3,1.9,.5,1) 1.1s both}
.harnessReveal b{color:#fff;font:italic 700 clamp(24px,7vw,36px)/1.1 CardTitle,Georgia,serif;text-shadow:0 2px 0 #2d1838,0 0 14px #2d1838;opacity:0;animation:harnessPop .6s cubic-bezier(.3,1.9,.5,1) 1.3s both}
.harnessReveal small{color:#fff;font:600 14px GameLabel,sans-serif;text-shadow:0 1px 3px #000;opacity:0;animation:revealIn .5s 2.4s both}
@keyframes revealIn{from{opacity:0}to{opacity:1}}
@keyframes revealZoom{from{transform:scale(.15)}}
@keyframes revealGlow{from{opacity:0;rotate:0deg}8%{opacity:.85}to{opacity:.85;rotate:360deg}}
@keyframes harnessPop{from{opacity:0;transform:scale(1.5)}to{opacity:1;transform:none}}
.partyHint.won{background:linear-gradient(90deg,#e0142c,#e86a00,#12933a,#0a7fc4,#a022d6)}
@keyframes hintPop{from{opacity:0;transform:translateX(-50%) scale(.4)}}
@keyframes hintBob{50%{translate:0 4px}}
.partySky{position:fixed;inset:0;z-index:1;overflow:hidden;pointer-events:none}
.partySky i{position:absolute;bottom:-100px;width:40px;height:50px;border-radius:50% 50% 47% 47%;background:radial-gradient(circle at 32% 27%,#fffc 0 9%,transparent 30%),var(--c);box-shadow:inset -4px -5px 8px #0002;opacity:.93;animation:balloonRise linear infinite}
.partySky i:before{content:'';position:absolute;left:50%;top:98%;margin-left:-4px;border:4px solid transparent;border-top:0;border-bottom:6px solid var(--c)}
.partySky i:after{content:'';position:absolute;left:50%;top:calc(100% + 5px);width:1px;height:40px;background:#5b405399}
.partySky i.popped{visibility:hidden}
@keyframes balloonRise{25%{margin-left:9px}50%{margin-left:-7px}75%{margin-left:6px}to{transform:translateY(calc(-100vh - 220px))}}
.partyHat{position:absolute;z-index:3;width:0;height:0;border:solid transparent;border-width:0 7px 17px;border-bottom-color:#ff4fb0;pointer-events:none;filter:drop-shadow(0 1px 0 #fff8) drop-shadow(0 1px 1px #0005)}
.partyHat:before{content:'';position:absolute;left:-4px;top:-5px;width:8px;height:8px;border-radius:50%;background:#ffd91a}
.partyHat:after{content:'';position:absolute;left:-5px;top:9px;width:10px;height:3px;background:#22b8f0;transform:skewY(-12deg)}
.partyHat.onWelcome{scale:1.5;transform-origin:50% 100%}
.partyHat.onMap{left:calc(35% - 7px);top:calc(5% - 13px);z-index:30}
.partyHat.onPika{left:12%;top:-22%;scale:.8;rotate:-8deg}
.west .partyHat.onMap{left:auto;right:calc(35% - 7px)}
.walking .partyHat.onMap{animation:trot .22s steps(2,end) infinite}
#partyButton{min-height:32px;padding:3px 10px;border:1px solid #ffd91a;border-radius:16px;background:linear-gradient(90deg,#ff4fb0,#b44dff,#22b8f0);color:#fff;font:600 13px GameLabel,sans-serif;text-shadow:0 1px 1px #0006;white-space:nowrap}
#partyButton:disabled{opacity:.85}
@media (prefers-reduced-motion:reduce){#bayWelcome.party,#bayWelcome.party h2{animation:none}.harnessReveal *,.harnessReveal div:before{animation-duration:.01s;animation-delay:0s}}`;
   document.head.append(paint);
   welcome.classList.add('party');
   const popper=document.createElement('span');popper.textContent=' 🎉';title.append(popper);
   // Sit the hat upright on the top of Cosmo's head, wherever his photo lands.
   const pug=welcome.querySelector('.welcomeCosmo'),topper=partyHat(pug.parentNode,'onWelcome');
   const seat=()=>{
     const box=pug.getBoundingClientRect(),frame=pug.parentNode.getBoundingClientRect();
     topper.style.left=box.left-frame.left+box.width*.35-7+'px';
     topper.style.top=box.top-frame.top+box.height*.05-15+'px';
   };
   seat();pug.addEventListener('load',seat);addEventListener('resize',seat);
   partyHat(document.getElementById('buddy'),'onMap');
   partyHat(document.getElementById('trailPika'),'onPika');
   partyButton();
   if(!calm){
     // A popup over the welcome screen says how to earn the harness.
     hint=document.createElement('p');
     hint.className='partyHint';hint.setAttribute('role','status');
     hint.textContent=harness?'🎈 Pop the balloons for a birthday tune!':'🎈 Pop '+goal+' balloons to unlock Cosmo’s rainbow harness!';
     welcome.append(hint);
     balloons();
   }
   throwConfetti(170,rain);
 });

 document.getElementById('enterBay').addEventListener('click',()=>{
   setTimeout(()=>throwConfetti(220,cannons));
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
