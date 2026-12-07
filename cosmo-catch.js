(() => {
 const byId=id=>document.getElementById(id);
 byId('lock').inert=false;
 let collection=[];try{const saved=JSON.parse(sessionStorage.getItem('nico-bay-guide')||'[]');if(Array.isArray(saved))collection=saved}catch{}
 const required=['Squirtle','Charmander','Rayquaza'];
 const missing=required.filter(name=>!collection.includes(name));
 const complete=missing.length===0;
 const lockedText=(3-missing.length)+' of 3 Pokémon caught. Find '+missing.join(', ')+' before opening your letter and chasing Cosmo.';
 function showLock(){
   const block=byId('birthdayLetter');block.hidden=false;block.scrollIntoView({block:'center'});
 }
 if(!complete){
   const block=byId('birthdayLetter');block.replaceChildren();
   const title=document.createElement('h2'),note=document.createElement('p'),link=document.createElement('a');
   title.textContent='Nico’s surprise';note.textContent=lockedText;link.href='./trail/';link.textContent='Return to the trail ▸';
   block.append(title,note,link);
   byId('readLetter').onclick=()=>{byId('gift').hidden=true;byId('levelScene').hidden=false;showLock()};
 }
 const storageKey='nico-cosmo-caught';
 let caught=false;
 try{caught=sessionStorage.getItem(storageKey)==='yes'}catch{}
 const dialog=document.createElement('dialog');
 dialog.id='cosmoEncounter';
 dialog.setAttribute('aria-labelledby','catchTitle');
 dialog.innerHTML='<button type="button" class="leaveCatch" aria-label="Leave encounter">×</button><div class="catchHabitat"><div class="catchAura"></div><img class="pikaPal leftPal" src="./pika.png" alt="Pikachu"><img class="pikaPal rightPal" src="./pika.png" alt="Pikachu"><img src="./cosmo.webp" alt="Cosmo in his green vest"></div><section><small>BIRTHDAY ENCOUNTER</small><h2 id="catchTitle">Cosmo has your card!</h2><p role="status">Toss a biscuit when the ring turns gold.</p><button type="button" class="tossBiscuit">Toss a biscuit</button></section>';
 document.body.append(dialog);
 const style=document.createElement('link');style.rel='stylesheet';style.href='./cosmo-catch.css?v=23';document.head.append(style);
 const paper=document.createElement('link');paper.rel='stylesheet';paper.href='./letter.css';document.head.append(paper);
 const sign=document.querySelector('#birthdayLetter .signature');if(sign)sign.textContent='Juliette';
 const toggle=document.createElement('button');toggle.id='trainerSound';toggle.className='subtle';toggle.textContent='♫ Sound';document.querySelector('header').append(toggle);
 const dateNotes={hibachi:'Hibachi again? Remind me to grab my purse before we leave this time lol. Save me the seat next to you. <3',aquarium:'Another Mote selfie, same pose? This time you can introduce me to your manatee coworkers. <3'};
 for(const choice of Object.keys(dateNotes)){
   byId(choice).addEventListener('click',()=>{byId('dateMsg').textContent=dateNotes[choice]});
   if(byId(choice).getAttribute('aria-pressed')==='true')byId('dateMsg').textContent=dateNotes[choice];
 }
 const back=document.createElement('a');back.href='./trail/';back.textContent='‹ Trail map';back.className='trailReturn';document.querySelector('header').prepend(back);
 const toss=dialog.querySelector('.tossBiscuit'),feedback=dialog.querySelector('[role=status]'),aura=dialog.querySelector('.catchAura');
 let frame=0,start=0,tries=0;
 const progress=now=>(1+Math.cos((now-start)*Math.PI/1150))/2;
 const target=()=>Math.min(.86,.40+tries*.12);
 function tick(now){
   const value=progress(now);aura.style.transform='translate(-50%,-50%) scale('+(.58+.42*value)+')';
   aura.classList.toggle('gold',value<=target());frame=requestAnimationFrame(tick);
 }
 const openCard=byId('view').onclick;
 const reveal=()=>{openCard();try{sessionStorage.setItem('nico-card-open','yes')}catch{}};
 byId('view').onclick=()=>{
   if(!complete){byId('readLetter').click();return}
   if(caught){reveal();return}
   tries=0;start=performance.now();feedback.textContent='Toss a biscuit when the ring turns gold.';
   dialog.showModal();tick(start);toss.focus();
 };
 if(!complete){byId('view').textContent='See surprise progress';document.querySelector('.tear').textContent='Catch all three Pokémon first ▸'}
 else if(!caught){byId('view').textContent='Find Cosmo to open your card';document.querySelector('.tear').textContent='Cosmo has the pack. Catch him! ▸'}
 toss.onclick=()=>{
   if(caught){dialog.close();reveal();return}
   if(progress(performance.now())>target() && tries<5){
     tries++;feedback.textContent=tries===1?'He dodged it! Wait for the gold ring.':'Cosmo is getting closer. Try another biscuit.';return;
   }
   caught=true;if(window.pikaCall)window.pikaCall();try{sessionStorage.setItem(storageKey,'yes')}catch{}
   cancelAnimationFrame(frame);aura.classList.add('gold');dialog.classList.add('caught');
   byId('catchTitle').textContent='Caught Cosmo!';feedback.textContent='Piiiiikaaaa! The pug dropped something shiny. What’s hiding in the foil?';
   toss.textContent='Open my birthday card';byId('view').textContent='Reveal your Pokémon card';document.querySelector('.tear').textContent='Open your birthday card ▸';
 };
 dialog.querySelector('.leaveCatch').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>cancelAnimationFrame(frame));

 if(new URLSearchParams(location.search).get('chase')==='1'){
   const gift=byId('gift');
   const observer=new MutationObserver(()=>{
     if(gift.hidden)return;
     observer.disconnect();
     byId('view').click();
   });
   observer.observe(gift,{attributes:true,attributeFilter:['hidden']});
 }
 if(window.parent!==window && new URLSearchParams(location.search).has('inmap')){
   document.addEventListener('click',event=>{
     const link=event.target.closest('a');if(!link||link.origin!==location.origin||!link.pathname.endsWith('/trail/'))return;
     event.preventDefault();parent.postMessage('nico-return-map',location.origin);
   });
   if(sessionStorage.getItem('nico-level')==='30'){
     const starter=sessionStorage.getItem('nico-starter');
     const choice=[...document.querySelectorAll('input[name=starter]')].find(input=>input.value===starter);
     if(choice){choice.checked=true;byId('word').value='Nico';byId('gate').requestSubmit()}
   }
 }
})();
