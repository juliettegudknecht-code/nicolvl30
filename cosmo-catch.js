// Rewards live on the trail. Closing any of these dialogs leaves Cosmo where he was.
const chaseDialog=get('cosmoEncounter'),biscuit=chaseDialog.querySelector('.tossBiscuit');
const aura=chaseDialog.querySelector('.catchAura'),chaseText=chaseDialog.querySelector('[role=status]');
let milestoneTimer;
let chaseFrame=0,chaseStart=0,hasPack=false;
const reward=get('rewardScene');
// Short original reward sounds use the same mute preference as the theme.
let rewardAudio;
function rewardChime(notes, delay=0){
  try {
    if(document.hidden || localStorage.getItem('birthday-bay-music')==='off')return;
    const Audio=window.AudioContext || window.webkitAudioContext;
    if(!Audio)return;
    rewardAudio ||= new Audio();
    const play=()=>{
      if(rewardAudio.state!=='running' || document.hidden || !reward.open)return;
      const start=rewardAudio.currentTime+delay;
      notes.forEach(([pitch,offset,length])=>{
        const tone=rewardAudio.createOscillator(), gain=rewardAudio.createGain();
        const t=start+offset;
        tone.type='sine';tone.frequency.value=pitch;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(.065,t+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,t+length);
        tone.connect(gain);gain.connect(rewardAudio.destination);
        tone.start(t);tone.stop(t+length);
        tone.onended=()=>{tone.disconnect();gain.disconnect()};
      });
    };
    if(rewardAudio.state==='running')play();
    else rewardAudio.resume().then(play).catch(()=>{});
  }catch{}
}
const wishCake=get('wishCake'), candles=[...wishCake.querySelectorAll('.cakeTop button')];
const wishes=[
  'I hope you get to see the calf at work today.',
  'Next time we go to Country Fest, let’s get the cheese board again.',
  'I hope we get a day off together for the beach soon.'
];
candles.forEach((candle,index)=>{
  candle.onclick=()=>{
    candle.disabled=true;
    const finished=candles.every(item=>item.disabled);
    get('wishWords').textContent=wishes[index]+(finished?' Happy 30th, Nico!':'');
    wishCake.classList.toggle('allOut',finished);
    get('relightCake').hidden=!finished;
    if(finished)rewardChime([[523,0,.15],[659,.14,.18],[784,.31,.3]]);
  };
});
get('relightCake').onclick=()=>{
  for(const candle of candles)candle.disabled=false;
  wishCake.classList.remove('allOut');
  get('wishWords').textContent='Another round? Pick a candle.';
  get('relightCake').hidden=true;
  candles[0].focus();
};
function rewardPanel(id){
  for(const panel of reward.children)panel.hidden=panel.id!==id;
  reward.dataset.panel=id;
  window.setCosmoMusic?.(id==='cosmoEncounter');
  const giftHost={birthdaySeal:'.birthdayMessage',dateReveal:'.invitationTicket',dateScene:'section',card:'.card-actions'}[id];
  if(giftHost){
    const host=get(id).querySelector(giftHost);
    if(id==='card')host.before(wishCake);
    else host.append(wishCake);
  }
  window.setGiftMusic?.(Boolean(giftHost));
  if(id==='trainerMilestone'){
    const flight=get('trainerMilestone').querySelector('.pieceFlight');
    flight.replaceChildren();
    Array.from(get('milestonePieces').children).forEach((piece,i)=>{
      const token=document.createElement('span'), icon=piece.querySelector('canvas');
      if(icon){
        const copy=icon.cloneNode();
        copy.getContext('2d').drawImage(icon,0,0);
        token.append(copy);
      }else token.textContent=piece.textContent;
      const angle=(i/7)*Math.PI*2;
      token.style.setProperty('--x',(Math.cos(angle)*125)+'px');
      token.style.setProperty('--y',(Math.sin(angle)*77)+'px');
      token.style.animationDelay=(i*.09)+'s';
      flight.append(token);
    });
  }
  if(!reward.open)reward.showModal();
  reward.scrollTop=0;
  if(id==='trainerMilestone')rewardChime([[392,0,.16],[494,.19,.16],[587,.38,.2],[784,.62,.45],[988,.65,.45]],.58);
  if(id==='dateReveal')rewardChime([[523,0,.3],[659,.16,.35],[880,.36,.6]],.12);
  const heading=get(id).querySelector('h2');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
reward.addEventListener('close', () => { if(!reward.open){window.setCosmoMusic?.(false);window.setGiftMusic?.(false)} });
function ringSize(now){return (1+Math.cos((now-chaseStart)*Math.PI/1150))/2}
function inRange(now){return ringSize(now)<=.7}
function drawChase(now){
  aura.style.transform='translate(-50%,-50%) scale('+(.58+.42*ringSize(now))+')';
  aura.classList.toggle('gold',inRange(now));
  chaseFrame=requestAnimationFrame(drawChase);
}
function openCosmo(){
  if(currentNote().key!=='cosmo'){showQuestHelp();return}
  cancelAnimationFrame(chaseFrame);
  hasPack=false;chaseStart=performance.now();
  chaseDialog.classList.remove('caught');biscuit.disabled=false;
  get('catchTitle').textContent='Cosmo';
  chaseDialog.querySelector('.catchCosmo').src=shinyCards.has('Cosmo')?'cosmo-shiny.webp':'../cosmo.webp';
  chaseText.textContent='Cosmo has your birthday pack! Flick a treat up to him, or tap to toss.';biscuit.textContent='Toss a treat';
  rewardPanel('cosmoEncounter');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)drawChase(chaseStart);biscuit.focus({preventScroll:true});
}
function giveTreat(){
  if(hasPack)return;
  const levelUp=!atGiftLevel();
  hasPack=true;playCatchVoice('Cosmo');collectCard(cosmoCard);sessionStorage.setItem('nico-cosmo-caught','yes');surpriseProgress();
  cancelAnimationFrame(chaseFrame);chaseDialog.classList.add('caught');
  get('catchTitle').textContent='Gotcha, Cosmo!';
  refreshBirthday();
  chaseText.textContent='That did it. Cosmo dropped the pack and kept the treat.';
  biscuit.textContent='See Cosmo’s card';
  if(levelUp && atGiftLevel()){
    sessionStorage.setItem('nico-milestone-pending','yes');
    biscuit.disabled=true;
    milestoneTimer=setTimeout(()=>{
      if(reward.open && reward.dataset.panel==='cosmoEncounter')rewardPanel('trainerMilestone');
    },750);
  }
}
biscuit.onclick=()=>{if(hasPack)openPugCard(false);else giveTreat()};
let treatPress=null, suppressPointerClick=false;
chaseDialog.addEventListener('pointerdown',event=>{
  if(hasPack || !event.isPrimary || event.button!==0 || event.target.closest('.close,.pugMusic'))return;
  suppressPointerClick=false;
  treatPress={id:event.pointerId,x:event.clientX,y:event.clientY};
  const target=event.target.closest('button') || chaseDialog;
  target.setPointerCapture(event.pointerId);
});
chaseDialog.addEventListener('pointerup',event=>{
  if(treatPress?.id!==event.pointerId)return;
  const up=treatPress.y-event.clientY,side=Math.abs(event.clientX-treatPress.x);
  treatPress=null;
  suppressPointerClick=Math.hypot(up,side)>=16;
  if(up>=16 && up>=side*.45)giveTreat();
});
chaseDialog.addEventListener('click',event=>{
  if(suppressPointerClick && event.detail>0 && !event.target.closest('.close')){
    event.stopImmediatePropagation();
    event.preventDefault();
  }
  suppressPointerClick=false;
},true);
chaseDialog.addEventListener('pointercancel',()=>{treatPress=null});
get('milestoneNext').onclick=()=>{
  sessionStorage.removeItem('nico-milestone-pending');
  openPugCard(false);
};
function openPugCard(dex){
  if(sessionStorage.getItem('nico-cosmo-caught')!=='yes')return;
  renderFieldCard(get('pugCardSlot'),cosmoCard,4);rewardPanel('cosmoFieldCard');
  const next=get('pugNext');next.textContent=dex?'Back to Dex':'Next clue →';
  next.onclick=()=>{if(dex){reward.close();get('openLog').click()}else showNote()};
}
chaseDialog.querySelector('.cosmoTarget').onclick=giveTreat;
reward.addEventListener('close',()=>{if(reward.open)return;clearTimeout(milestoneTimer);cancelAnimationFrame(chaseFrame);treatPress=null;suppressPointerClick=false});
function openBirthdayCard(){
  if(atGiftLevel() && sessionStorage.getItem('nico-milestone-pending')==='yes'){rewardPanel('trainerMilestone');return}
  if(!['card','date','done'].includes(currentNote().key)){showQuestHelp();return}
  get('card').querySelector('img').src='../Nico-Lv-30.png';
  updateDuoLabels();
  localStorage.setItem('birthday-bay-couple-card','yes');
  sessionStorage.setItem('nico-card-open','yes');surpriseProgress();rewardPanel('card');
}
get('cardNote').onclick=()=>{showNote()};
get('card').querySelector('.closeCard').onclick=()=>reward.close();
get('coupleFeature').onclick=()=>{
  const image=new Image();image.src='../Nico-Lv-30.png';image.alt='Nico and Juliette’s gold birthday card';image.className='dexCoupleArt';
  const save=document.createElement('a');save.href=image.src;save.download='Nico-Lv-30.png';save.textContent='Save our card ↓';save.className='dexCoupleSave';
  const hunt=document.createElement('button');hunt.type='button';hunt.className='duoLaunch';hunt.textContent=duoLabel();hunt.onclick=openDuoGame;
  get('binderView').setAttribute('aria-label','Nico and Juliette card');
  get('binderView').querySelector('.close').setAttribute('aria-label','Back to Field Dex');
  get('binderSlot').replaceChildren(image,hunt,save);get('binderView').showModal();
};
get('dexPlans').onclick=()=>{get('log').close();openDates()};
function showGiftPage(page,focus=false){
  get('dateScene').dataset.view=page;
  get('datePage').setAttribute('aria-pressed',String(page==='date'));
  get('tripPage').setAttribute('aria-pressed',String(page==='trip'));
  if(focus)get(page==='date'?'datePage':'tripPage').focus({preventScroll:true});
}
get('datePage').onclick=()=>showGiftPage('date');
get('tripPage').onclick=()=>showGiftPage('trip');
function openDates(){
  if(!birthdayOpen()){rewardPanel('birthdaySeal');tickGiftClock();return}
  const picks=birthdayPicks();
  if(!picks.date && !sessionStorage.getItem('nico-date-ticket-open')){
    rewardPanel('dateReveal');return;
  }
  if(picks.date)displayDate(picks.date.kind,picks.date.place,'Our next date is picked!!');
  renderTrip(picks.trip);
  showGiftPage(picks.date && !picks.trip?'trip':'date');
  rewardPanel('dateScene');
  syncLastNote();
}
get('claimDateTicket').onclick=()=>{
  sessionStorage.setItem('nico-date-ticket-open','yes');
  openDates();
};
let giftClockTimer;
function tickGiftClock(){
  clearTimeout(giftClockTimer);
  if(!reward.open || reward.dataset.panel!=='birthdaySeal')return;
  if(birthdayOpen()){openDates();return}
  get('giftLevelHint').textContent=atGiftLevel()?'Lv. 30 reached!':'Collect all seven pieces to reach Lv. 30. Cosmo has the last one!';
  get('earlyEntry').hidden=birthdayTimeOpen();
  get('giftCountdown').hidden=birthdayTimeOpen();
  get('giftClockLabel').textContent=birthdayTimeOpen()?'Reach Lv. 30 to open your gift':'Opens at midnight, Florida time';
  if(birthdayTimeOpen())return;
  const seconds=Math.ceil((birthdayMidnight-Date.now())/1000);
  const days=Math.floor(seconds/86400),hours=Math.floor(seconds/3600)%24;
  const minutes=Math.floor(seconds/60)%60;
  const pad=value=>String(value).padStart(2,'0');
  get('giftCountdown').textContent=days+'d  '+pad(hours)+'h  '+pad(minutes)+'m  '+pad(seconds%60)+'s';
  giftClockTimer=setTimeout(tickGiftClock,Math.max(30,(birthdayMidnight-Date.now())%1000+5));
}
reward.addEventListener('close',()=>clearTimeout(giftClockTimer));
get('earlyForm').onsubmit=event=>{
  event.preventDefault();
  const input=get('earlyCode');
  if(input.value.trim().toLowerCase()!=='early'){
    get('earlyError').textContent='That password didn’t open the chest. Try again?';
    input.select();return;
  }
  openedEarly=true;
  try{localStorage.setItem('nico-birthday-early','yes')}catch{}
  input.value='';get('earlyError').textContent='';
  clearTimeout(giftClockTimer);refreshBirthday();surpriseProgress();
};
function refreshBirthday(){
  get('dexPlans').textContent=!atGiftLevel()?'Reach Lv. 30 for your birthday gifts':birthdayOpen()?'Open your date & trip picks 🌴':'Birthday gifts open Dec 24 🌴';
  if(reward.open && reward.dataset.panel==='birthdaySeal')tickGiftClock();
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshBirthday()});
function watchBirthday(){
  refreshBirthday();
  if(!birthdayTimeOpen())setTimeout(watchBirthday,Math.min(2147483647,Math.max(1,Date.parse('2026-12-24T00:00:00-05:00')-Date.now())));
}
watchBirthday();
function syncLastNote(){get('dateNote').hidden=currentNote().key!=='done'}
function renderTrip(place){
  get('tripOptions').hidden=!!place;get('tripForm').hidden=true;get('editTrip').hidden=!place;
  get('tripChoice').textContent=place?'✈  Nico & Juliette → '+place:'';
  get('ticketTrip').hidden=!place;
  get('ticketTrip').textContent=place?'Trip for two to '+place:'';
}
function chooseTrip(place){
  if(!place || !saveBirthdayPick('trip',place))return;
  renderTrip(place);surpriseProgress();syncLastNote();showGiftPage('date',true);
}
get('keyWest').onclick=()=>chooseTrip('Key West');
get('otherTrip').onclick=()=>{get('tripForm').hidden=false;get('tripPlace').focus()};
get('tripForm').onsubmit=event=>{
  event.preventDefault();const input=get('tripPlace');
  if(!input.value.trim()){input.value='';input.reportValidity();return}
  chooseTrip(input.value.trim());
};
get('editTrip').onclick=()=>{renderTrip('');get('keyWest').focus()};
function chooseDate(choice,message){
  const place=choice==='hibachi'?'Hibachi for two':get('datePlace').value.trim()||'Nico’s surprise date';
  if(!saveBirthdayPick('date',{kind:choice,place}))return;
  sessionStorage.setItem('nico-date',choice);
  displayDate(choice,place,message);
  if(!birthdayPicks().trip)showGiftPage('trip',true);
  const seal=get('dateTicket').querySelector('.pugSeal');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    seal.animate([{transform:'translateY(-4px) scale(.92) rotate(-8deg)',opacity:0},{transform:'scale(1.02) rotate(-2deg)',opacity:1,offset:.72},{transform:'rotate(-4deg)'}],{duration:360});
  }
  rewardChime([[659,0,.17],[880,.12,.33]]);
  surpriseProgress();syncLastNote();
}
function displayDate(choice,place,message){
  get('dateIdea').hidden=true;
  get('hibachi').setAttribute('aria-pressed',String(choice==='hibachi'));
  get('customDate').setAttribute('aria-pressed',String(choice==='custom'));
  get('dateTitle').textContent='It’s a date ♡';
  get('ticketPlace').textContent=place;
  get('dateTicket').hidden=false;get('editDate').hidden=false;
  get('dateScene').classList.add('hasTicket');
  const party=get('dateTicket').querySelector('.ticketParty');
  party.replaceChildren();
  for(const stop of stops){
    const sprite=document.createElement('canvas');drawCreature(sprite,stop);party.append(sprite);
  }
  const pug=new Image();pug.src='../cosmo.webp';pug.alt='';party.append(pug);
  get('dateMsg').textContent=message;
}
get('hibachi').onclick=()=>chooseDate('hibachi','Hibachi it is!! Save me the seat next to you. And remind me to grab my purse before we leave this time lol. <3');
get('customDate').onclick=()=>{
  get('dateIdea').hidden=false;get('dateNote').hidden=true;get('dateMsg').textContent='';
  get('datePlace').focus();
};
get('dateIdea').onsubmit=event=>{
  event.preventDefault();
  const place=get('datePlace').value.trim();
  chooseDate('custom',place?'“'+place+'” it is. You plan this one, I’ll be ready. <3':'A surprise date?? Okay, keeping my calendar open for you. <3');
};
get('editDate').onclick=()=>{
  get('dateScene').classList.remove('hasTicket');
  get('dateTicket').hidden=true;get('editDate').hidden=true;get('dateNote').hidden=true;
  get('dateMsg').textContent='Where should we go?';get('dateTitle').textContent='Your pick, Nico.';
  get('hibachi').focus();
};
get('dateNote').onclick=()=>{showNote()};

get('saveTicket').onclick=async ()=>{
  const canvas=document.createElement('canvas');canvas.width=900;canvas.height=500;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#243644';ctx.fillRect(0,0,900,500);
  ctx.fillStyle='#ffe6ac';ctx.fillRect(16,16,868,468);
  ctx.textAlign='center';ctx.fillStyle='#543c37';
  ctx.font='600 33px GameLabel,sans-serif';ctx.fillText('BIRTHDAY BAY   /   ADMIT TWO',450,80);
  const title=get('ticketPlace').textContent;
  let size=52;
  ctx.font='italic 700 '+size+'px CardTitle,sans-serif';
  while(ctx.measureText(title).width>790 && size>20)ctx.font='italic 700 '+(--size)+'px CardTitle,sans-serif';
  const lines=[''];
  for(const char of title){
    const i=lines.length-1;
    if(ctx.measureText(lines[i]+char).width>790)lines.push(char);else lines[i]+=char;
  }
  lines.forEach((line,i)=>ctx.fillText(line,450,160+i*30));
  ctx.font='38px NicoHand,sans-serif';ctx.fillText('Nico & Juliette',450,252);
  ctx.imageSmoothingEnabled=false;
  Array.from(document.querySelector('.ticketParty').children).forEach((img,i)=>{
    if(img.tagName==='IMG'&&!img.naturalWidth)return;
    const ratio=(img.naturalWidth||img.width)/(img.naturalHeight||img.height);
    const w=Math.min(90,80*ratio);ctx.drawImage(img,247+i*105+(90-w)/2,362-w/ratio,w,w/ratio);
  });
  ctx.save();ctx.translate(750,294);ctx.rotate(-.14);ctx.fillStyle='#765043';
  for(const [x,y,r] of [[0,13,13],[-16,0,5],[-6,-9,6],[7,-9,6],[17,0,5]]){
    ctx.beginPath();ctx.ellipse(x,y,r,r*.88,0,0,Math.PI*2);ctx.fill();
  }
  ctx.font='23px NicoHand,sans-serif';ctx.fillText('Cosmo approves',0,54);ctx.restore();
  const trip=birthdayPicks().trip;
  if(trip){
    ctx.font='600 25px GameLabel,sans-serif';ctx.fillText('Our trip: '+trip,450,399,790);
  }
  ctx.font='600 27px GameLabel,sans-serif';ctx.fillText('Christmas     /     Nico Lv. 30',450,trip?447:433);
  const name='Nico-and-Juliette-date-ticket.png',data=canvas.toDataURL('image/png');
  // iPhone Safari and the Home Screen app can't download a picture, so offer the share sheet's Save Image first.
  // The file is built without waiting so the tap still counts when the sheet opens.
  try{
    const bytes=Uint8Array.from(atob(data.split(',')[1]),letter=>letter.charCodeAt(0));
    const file=new File([bytes],name,{type:'image/png'});
    if(navigator.canShare?.({files:[file]})){
      try{await navigator.share({files:[file]});return}
      catch(error){if(error.name==='AbortError')return}
    }
  }catch{}
  const link=document.createElement('a');link.download=name;link.href=data;document.body.append(link);link.click();link.remove();
};
