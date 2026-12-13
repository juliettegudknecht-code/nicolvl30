'use strict';
const stops = [
  {
    "name": "Squirtle",
    "legacy": "Tidefin",
    "type": "Water",
    "place": "Mote Aquarium",
    "x": 83,
    "y": 24,
    "clue": "Remember our selfie at Mote? Look who’s by the pier.",
    "note": "remember when Mote was just a date spot for us?",
    "keepsake": "Our Mote selfie",
    "artVersion": 88,
    "goldArt": "Nico and Juliette take an aquarium selfie with Squirtle.",
    "shinyArt": "A green-shelled Squirtle sits beside Nico and Juliette as they watch a manatee through the aquarium glass."
  },
  {
    "name": "Charmander",
    "legacy": "Emberkit",
    "type": "Fire",
    "place": "Hibachi Corner",
    "x": 33,
    "y": 51,
    "clue": "Babe, you know what I forgot at hibachi?",
    "note": "next time we get hibachi, remind me about my purse.",
    "keepsake": "Hibachi date",
    "artVersion": 88,
    "goldArt": "An orange Charmander joins Nico and Juliette at the hibachi grill. Juliette’s purse hangs on a chair.",
    "shinyArt": "A golden Charmander points out Juliette’s purse on a chair as she and Nico turn from the hibachi grill."
  },
  {
    "name": "Rayquaza",
    "legacy": "Rayquaza",
    "type": "Dragon / Flying",
    "place": "Tiki Hut Lookout",
    "x": 14,
    "y": 66,
    "clue": "Remember our date at the tiki hut on the beach? Look up, Nico.",
    "note": "same tiki hut next time?",
    "keepsake": "Our tiki hut date",
    "artVersion": 88,
    "goldArt": "Nico and Juliette watch a green Rayquaza circle over the beach from a tiki hut at sunset.",
    "shinyArt": "Under the tiki hut’s string lights, Nico and Juliette watch a black Rayquaza fly over the moonlit water."
  }
];
const get=id=>document.getElementById(id);
let caught=[];
try {
  const saved=JSON.parse(sessionStorage.getItem('nico-bay-guide') || '[]');
  if(Array.isArray(saved)) caught=stops.filter(s=>(saved.includes(s.name)||saved.includes(s.legacy))).map(s=>s.name);
} catch {}
let active=Math.max(0,stops.findIndex(s=>!caught.includes(s.name)));
let clock=0, started=0, finished=false, attempts=0, reviewingCard=false, fromDex=false;
const spriteBounds={Squirtle:[29,29,38,39],Charmander:[30,29,38,42],Rayquaza:[4,6,89,83]};
const sprites=new Map();
function drawCreature(canvas,stop){
  const [x,y,w,h]=spriteBounds[stop.name];
  const file=stop.name.toLowerCase()+(shinyCards.has(stop.name)?'-shiny':'');
  let sprite=sprites.get(file);
  if(!sprite){sprite=new Image();sprite.src='./'+file+'.png';sprites.set(file,sprite)}
  canvas.dataset.sprite=file;canvas.width=w;canvas.height=h;
  function draw(){
    if(canvas.dataset.sprite===file && sprite.naturalWidth)canvas.getContext('2d').drawImage(sprite,x,y,w,h,0,0,w,h);
  }
  if(sprite.complete)draw();else sprite.addEventListener('load',draw,{once:true});
}
const cosmoCard={
  name:'Cosmo',type:'Normal',place:'Birthday Bay',keepsake:'Nico’s birthday pack',
  note:'one treat. that’s all it took.',
  artVersion:87,
  goldArt:'Cosmo wears his green harness beside Nico and Juliette at the aquarium.',
  shinyArt:'Cosmo wears his orange harness beside Nico and Juliette at the aquarium.'
};
const fieldDexCards=[...stops,cosmoCard];
const binderKey='birthday-bay-foil-binder';
const collected=new Set(caught);
try {
  const saved=JSON.parse(localStorage.getItem(binderKey)||'[]');
  if(Array.isArray(saved)) saved.forEach(name=>collected.add(name));
  if(sessionStorage.getItem('nico-cosmo-caught')==='yes' || localStorage.getItem('birthday-bay-couple-card')==='yes')collected.add('Cosmo');
}catch{}
const shinyKey='nico-shiny-binder';
let shinyCards=new Set();
try{const names=JSON.parse(sessionStorage.getItem(shinyKey)||'[]');if(Array.isArray(names))shinyCards=new Set(names)}catch{}
const encounterCards={
  Jigglypuff:{place:'St. Pete Country Fest',note:'hotel cheese board: yes. festival noodles: never again lol.',goldArt:'Juliette and Nico smiling together under the festival lights, with Jigglypuff beside them.'},
  Manatees:{place:'Mote Aquarium',note:'you get to call these two your coworkers.',goldArt:'Nico and Juliette watch a mother manatee and her calf.'},
  Naruto:{place:'Lantern Ramen Stand',note:'this is why i got you those pajamas.',goldArt:'Nico and Juliette share ramen with Naruto.'},
  Frieren:{place:'Moonflower Shore',note:'the first anime we watched together.',goldArt:'Frieren lights up the shore beside Nico and Juliette.'}
};
function encounterPrint(button,name,earned=false,continueButton){
  const first=earned && !collected.has(name);
  if(earned)earnEncounterCard(name);
  button.hidden=!collected.has(name);
  button.textContent='View '+name+' card';
  button.onclick=()=>{
    openDexCard({name,...encounterCards[name]},Object.keys(encounterCards).indexOf(name)+5,false);
    const dialog=get('binderView'),next=document.createElement('button');
    next.type='button';next.className='primary encounterContinue';
    next.textContent=continueButton?continueButton.textContent:'Back to encounter';
    next.onclick=()=>{dialog.close();if(continueButton)continueButton.click()};
    get('binderSlot').append(next);
  };
  if(first){button.focus();button.click()}
}
function earnEncounterCard(name){
  try{localStorage.setItem('birthday-bay-card-'+name,'yes')}catch{}
  collected.add(name);updateDexCount();
}
for(const name of Object.keys(encounterCards)){
  try{if(localStorage.getItem('birthday-bay-card-'+name)==='yes')collected.add(name)}catch{}
}
function updateDexCount(){
  const count=[...fieldDexCards.map(stop=>stop.name),...Object.keys(encounterCards)].filter(name=>collected.has(name)).length;
  get('total').textContent=count+'/8';
  get('binderCount').textContent=count+' / 8';
}
function openDexCard(stop,number,fromDex=true){
  const dialog=get('binderView'),slot=get('binderSlot');
  const cards=[...fieldDexCards,...Object.entries(encounterCards).map(([name,details])=>({name,...details}))];
  const owned=cards.filter(card=>collected.has(card.name));
  const close=dialog.querySelector('.close');
  close.setAttribute('aria-label',fromDex?'Back to Field Dex':'Back to encounter');
  function display(card,index){
    renderFieldCard(slot,card,index);
    dialog.setAttribute('aria-label',card.name+' card');
  }
  display(stop,number);
  if(fromDex && owned.length>1){
    const nav=document.createElement('nav');
    nav.className='cardPaging';nav.setAttribute('aria-label','Browse collected cards');
    let current=owned.findIndex(card=>card.name===stop.name);
    const position=document.createElement('span');position.setAttribute('role','status');
    const showPosition=()=>{position.textContent=(current+1)+' / '+owned.length};
    for(const [label,step] of [['‹ Previous',-1],['Next ›',1]]){
      const button=document.createElement('button');button.type='button';button.textContent=label;
      button.onclick=()=>{
        current=(current+step+owned.length)%owned.length;
        const next=owned[current];display(next,cards.indexOf(next)+1);
        slot.append(nav);showPosition();button.focus({preventScroll:true});
      };
      if(step===1)nav.append(position);
      nav.append(button);
    }
    showPosition();slot.append(nav);
  }
  dialog.showModal();dialog.scrollTop=0;
}
function cardFile(stop,shiny=false){
  return 'cards/'+stop.name.toLowerCase()+(shiny?'-shiny':'')+'.jpg?v='+stop.artVersion;
}
function collectCard(stop){
  collected.add(stop.name);
  updateDexCount();
  try{localStorage.setItem(binderKey,JSON.stringify([...collected]))}catch{}
}
function twirlShinyCard(face){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  face.animate([
    {transform:'perspective(900px) rotateY(0deg) scale(1)'},
    {transform:'perspective(900px) rotateY(180deg) scale(.9)'},
    {transform:'perspective(900px) rotateY(360deg) scale(1)'}
  ],{duration:850,easing:'ease-in-out'});
}
function renderFieldCard(slot,stop,number){
  const guest=Object.hasOwn(encounterCards,stop.name);
  if(!guest)collectCard(stop);
  const card=get('fieldCardTemplate').content.firstElementChild.cloneNode(true);
  const art=card.querySelector('.foilPrint'),back=card.querySelector('.foilBack');
  card.dataset.species=stop.name.toLowerCase();
  back.querySelector('.postmark span').textContent=stop.place;
  back.querySelector('p').textContent=stop.note;
  const sleeve=card.querySelector('.foilFace');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    sleeve.addEventListener('pointermove',event=>{
      const bounds=sleeve.getBoundingClientRect();
      sleeve.style.setProperty('--glint',Math.round((event.clientX-bounds.left)/bounds.width*100)+'%');
    });
  }
  const flip=card.querySelector('.flip'),save=card.querySelector('.savePrint');
  const edition=card.querySelector('.editionSwitch'),spark=card.querySelector('.huntSpark');
  let shiny=false,hits=0,shareFile=null;
  function showEdition(value,reveal=false){
    shiny=value;
    art.src=guest?'cards/'+stop.name.toLowerCase()+'.jpg?v=105':cardFile(stop,shiny);
    const description=shiny?stop.shinyArt:stop.goldArt;
    art.alt=guest?description:stop.name+', '+stop.type+' type at '+stop.place+', '+(shiny?'shiny':'gold')+' card. '+description;
    save.href=art.src;save.download='Birthday-Bay-'+stop.name+(shiny?'-Shiny':'')+'.jpg';
    shareFile=null;
    if(navigator.canShare){
      const url=art.src,filename=save.download;
      fetch(url).then(async response=>{
        if(!response.ok)return;
        const file=new File([await response.blob()],filename,{type:'image/jpeg'});
        if(art.src===url && navigator.canShare({files:[file]}))shareFile=file;
      }).catch(()=>{});
    }
    edition.textContent=shiny?'Show original':shinyCards.has(stop.name)?'✦ Show shiny':'✦ Hunt shiny';
    card.classList.toggle('shinyEdition',shiny);
    if(shiny && reveal)art.decode().then(()=>{
      if(shiny && sleeve.isConnected && back.hidden)twirlShinyCard(sleeve);
    }).catch(()=>{});
  }
  edition.hidden=guest;
  showEdition(!guest && shinyCards.has(stop.name));
  const spots=[[24,24],[70,47],[43,36]];
  function nextSpark(){
    const [x,y]=spots[(hits+number-1)%spots.length];
    spark.style.left=x+'%';spark.style.top=y+'%';
    spark.setAttribute('aria-label','Catch sparkle '+(hits+1)+' of 3');
    edition.textContent='Tap the sparkle ('+hits+'/3)';
  }
  edition.onclick=()=>{
    if(!back.hidden)flip.click();
    if(shinyCards.has(stop.name)){showEdition(!shiny,true);return}
    hits=0;flip.disabled=true;edition.disabled=true;spark.hidden=false;nextSpark();spark.focus({preventScroll:true});
  };
  spark.onclick=()=>{
    if(++hits<3){nextSpark();return}
    spark.hidden=true;flip.disabled=false;edition.disabled=false;shinyCards.add(stop.name);
    try{sessionStorage.setItem(shinyKey,JSON.stringify([...shinyCards]))}catch{}
    refreshMapEditions();showEdition(true,true);renderBinder();edition.focus({preventScroll:true});
  };
  if(navigator.canShare)save.onclick=async event=>{
    if(!shareFile)return;
    event.preventDefault();
    try{await navigator.share({files:[shareFile]});return}
    catch(error){if(error.name==='AbortError')return}
    const download=document.createElement('a');download.href=save.href;download.download=save.download;document.body.append(download);download.click();download.remove();
  };
  flip.onclick=()=>{
    const showing=back.hidden;back.hidden=!showing;art.hidden=showing;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      sleeve.animate([{transform:'perspective(700px) rotateY(12deg)'},{transform:'none'}],{duration:220});
    }
    flip.setAttribute('aria-pressed',String(showing));flip.textContent=showing?'Show card front':'Read the back ♡';
  };
  slot.replaceChildren(card);
}
function renderBinder(){
  const grid=get('binderGrid');
  grid.replaceChildren();updateDexCount();
  fieldDexCards.forEach((stop,i)=>{
    const known=collected.has(stop.name),tile=document.createElement(known?'button':'span');
    tile.className='binderTile';
    if(known && shinyCards.has(stop.name))tile.classList.add('shinyPocket');
    if(known){
      const img=new Image();img.src=cardFile(stop,shinyCards.has(stop.name));img.alt='';
      tile.append(img);tile.setAttribute('aria-label','Open collected '+stop.name+' card');
      tile.onclick=()=>openDexCard(stop,i+1);
    }else{
      tile.classList.add('emptyPocket');
      const number=document.createElement('span');
      number.textContent=String(i+1).padStart(3,'0');
      number.setAttribute('aria-hidden','true');
      tile.append(number);tile.setAttribute('role','img');
      tile.setAttribute('aria-label','Empty card pocket '+(i+1)+' of '+(fieldDexCards.length+Object.keys(encounterCards).length));
    }
    grid.append(tile);
  });
  Object.entries(encounterCards).forEach(([name,details],i)=>{
    const known=collected.has(name),file='cards/'+name.toLowerCase()+'.jpg?v=105';
    const tile=document.createElement(known?'button':'span');
    tile.className='binderTile';
    if(known){
      const picture=new Image();picture.src=file;picture.alt=name+' card';tile.append(picture);
      tile.onclick=()=>openDexCard({name,...details},i+5);
    }else{
      tile.classList.add('emptyPocket');tile.textContent=String(i+5).padStart(3,'0');
      tile.setAttribute('aria-label','Undiscovered '+name+' card');
    }
    grid.append(tile);
  });
}
// The first unfinished note is the only stop that can advance the birthday trail.
const notes=[
  {key:'Squirtle',kind:'catch',from:'Tucked into Cosmo’s collar',riddle:'Nico, start at our selfie pier at Mote. Look for a little blue shell by the manatees.'},
  {key:'Naruto',kind:'charm',from:'Under Squirtle’s shell',riddle:'Head to the hibachi grill. See anyone in orange who matches those anime pajamas I got you?'},
  {key:'Charmander',kind:'catch',from:'Tied to the ramen charm',riddle:'Stay by the grill. I left my purse there, but somebody else left tiny fiery footprints lol.'},
  {key:'Frieren',kind:'charm',from:'Beside Charmander’s footprints',riddle:'Look for silver hair on the path. Remember the first anime we watched together? That’s Frieren.'},
  {key:'Rayquaza',kind:'catch',from:'Folded around Frieren’s staff charm',riddle:'Meet me at our beach-date tiki hut. Look up! That green tail hanging off the roof is your next catch.'},
  {key:'letter',from:'Caught under a green scale',riddle:'You caught all three! Open the envelope marked “For Nico.” You know my handwriting. ♡'},
  {key:'cosmo',from:'Slipped inside your letter',riddle:'Nico, check Cosmo’s mouth lol. Try offering him a treat for that gold wrapper.'},
  {key:'card',from:'Caught in the gold wrapper',riddle:'Open the gold wrapper. I made this card from our aquarium photo.'},
  {key:'date',from:'Tucked behind your card',riddle:'Peek behind our card on December 24. You pick our next date AND our trip. Key West maybe?? 🌴'},
  {key:'done',from:'One last scrap of paper',riddle:'Let me know what you picked. I’ll put it on the calendar.'}
];
let charms=new Set();
try{charms=new Set(JSON.parse(sessionStorage.getItem('nico-charms')||'[]'))}catch{}
// Midnight on Nico’s birthday in Bradenton (Eastern Standard Time).
const birthdayMidnight=Date.parse('2026-12-24T00:00:00-05:00');
let openedEarly=false;
try{openedEarly=localStorage.getItem('nico-birthday-early')==='yes'}catch{}
// The binder is permanent. Level progression belongs to this adventure.
const levelPieces=[
  {key:'Squirtle',name:'Squirtle'},
  {key:'Naruto',name:'Ramen charm',icon:'🍜'},
  {key:'Charmander',name:'Charmander'},
  {key:'Frieren',name:'Staff charm',icon:'🪄'},
  {key:'Rayquaza',name:'Rayquaza'},
  {key:'letter',name:'Juliette’s letter',icon:'✉'},
  {key:'cosmo',name:'Cosmo’s pack',icon:'🎁'}
];
function hasPiece(piece){
  if(piece.key==='letter')return sessionStorage.getItem('nico-read-letter')==='yes';
  if(piece.key==='cosmo')return sessionStorage.getItem('nico-cosmo-caught')==='yes';
  return caught.includes(piece.key) || charms.has(piece.key);
}
function atGiftLevel(){return levelPieces.every(hasPiece)}
function paintPieces(row){
  const firstPaint=!row.children.length;
  if(firstPaint){
    for(const piece of levelPieces){
      const slot=document.createElement('li');
      if(piece.icon)slot.textContent=piece.icon;
      else{
        const canvas=document.createElement('canvas');slot.append(canvas);
        drawCreature(canvas,stops.find(stop=>stop.name===piece.key));
      }
      row.append(slot);
    }
  }
  Array.from(row.children).forEach((slot,i)=>{
    const piece=levelPieces[i],earned=hasPiece(piece);
    if(earned && !firstPaint && row.id==='ticketPunches' && !slot.classList.contains('earned') &&
       !matchMedia('(prefers-reduced-motion: reduce)').matches){
      slot.animate([{transform:'scale(.82)'},{transform:'scale(1.10)'},{transform:'none'}],{duration:320});
    }
    slot.classList.toggle('earned',earned);
    slot.title=piece.name+(earned?', collected':', missing');
    slot.setAttribute('aria-label',slot.title);
  });
}
function birthdayTimeOpen(){return openedEarly || Date.now()>=birthdayMidnight}
function birthdayOpen(){return atGiftLevel() && birthdayTimeOpen()}
function birthdayPicks(){
  try{return JSON.parse(localStorage.getItem('birthday-bay-plans')||'{}')||{}}catch{return {}}
}
function saveBirthdayPick(key,value){
  if(!birthdayOpen())return false;
  localStorage.setItem('birthday-bay-plans',JSON.stringify({...birthdayPicks(),[key]:value}));
  return true;
}
function currentNote(){
  const flags={letter:'read-letter',cosmo:'cosmo-caught',card:'card-open',date:'date'};
  return notes.find(note=>{
    if(note.kind==='catch')return !caught.includes(note.key);
    if(note.kind==='charm')return !charms.has(note.key);
    if(note.key==='date')return !birthdayOpen() || !birthdayPicks().date || !birthdayPicks().trip;
    if(note.key==='done')return true;
    try{return !sessionStorage.getItem('nico-'+flags[note.key])}catch{return true}
  });
}
function stampNote(note){
  const previous=notes[notes.indexOf(note)-1];
  const stamp=get('noteStamp');stamp.replaceChildren();
  let drawing;
  if(previous?.kind==='catch'){
    drawing=get('pins').children[stops.findIndex(stop=>stop.name===previous.key)].querySelector('canvas');
  }else if(previous?.kind==='charm'){
    drawing=get('charms').querySelector('[data-charm="'+previous.key+'"] canvas');
  }
  if(drawing){
    const copy=document.createElement('canvas');copy.width=drawing.width;copy.height=drawing.height;
    copy.getContext('2d').drawImage(drawing,0,0);stamp.append(copy);
  }else if(!previous || previous.key==='cosmo'){
    const pug=document.createElement('img');pug.src='../cosmo.webp';pug.alt='';stamp.append(pug);
  }
}
let markedClue=null;
try{markedClue=sessionStorage.getItem('nico-map-flag')}catch{}
function clueDestination(note){
  if(note.kind==='catch')return get('pins').children[stops.findIndex(stop=>stop.name===note.key)];
  if(note.kind==='charm')return get('cameos').querySelector('[data-cameo="'+note.key+'"]');
  return null;
}
function syncClueFlag(note){
  const previous=document.querySelector('.clueFlag');
  const target=markedClue===note.key?clueDestination(note):null;
  if(previous && previous.parentElement===target)return;
  if(previous){
    previous.parentElement.removeAttribute('aria-describedby');
    previous.remove();
  }
  if(!target)return;
  const flag=document.createElement('i');flag.className='clueFlag';
  flag.textContent=String(notes.indexOf(note)+1);
  flag.setAttribute('aria-hidden','true');
  target.setAttribute('aria-describedby','markedByJuliette');target.append(flag);
}
get('markClue').onclick=()=>{
  const note=currentNote(),target=clueDestination(note);
  if(!target)return;
  markedClue=note.key;
  try{sessionStorage.setItem('nico-map-flag',markedClue)}catch{}
  syncClueFlag(note);
  get('markClue').closest('dialog').close();
  if(get('trailDock').classList.contains('bagOpen'))get('bagToggle').click();
  target.focus({preventScroll:true});
};
const stepActions={
  Squirtle:'Catch Squirtle at Mote',Naruto:'Meet Naruto',Charmander:'Catch Charmander at hibachi',
  Frieren:'Meet Frieren',Rayquaza:'Catch Rayquaza at the tiki hut',letter:'Read your letter',
  cosmo:'Give Cosmo a treat',card:'Open your birthday card',done:'View your date ticket'
};
function stepAction(note){
  if(note.key!=='date')return stepActions[note.key];
  if(!birthdayTimeOpen())return 'Check your birthday gift';
  return birthdayPicks().date?'Pick your trip':'Pick your date';
}
function continueTrail(){
  if(currentNote().key==='done'){openDates();return}
  followNote();
}
function showNote(){
  const note=currentNote();
  const sheet=get('noteSheet'),index=notes.indexOf(note);
  const scenes=['81% 17%','28% 54%','38% 48%','52% 34%','16% 68%','62% 30%','36% 66%','73% 32%','18% 64%','44% 55%'];
  sheet.style.setProperty('--view',scenes[index]);
  get('noteKind').textContent=note.kind==='charm'?'Pokémon Tool':note.kind==='catch'?'Supporter':note.key==='done'?'Special Illustration':'Item';
  get('noteNumber').textContent=note.key==='done'?'P.S.':'Clue '+(index+1)+' of 9';
  stampNote(note);get('noteOrigin').textContent=note.from;
  get('noteWords').textContent=note.riddle;
  get('followClue').textContent=note.key==='done'?'Back to the bay':stepAction(note)+' →';
  get('markClue').hidden=!clueDestination(note);
  if(get('rewardScene').open){
    get('rewardNote').append(get('noteSheet'));rewardPanel('rewardNote');
  }else{
    get('riddleNote').append(get('noteSheet'));get('riddleNote').showModal();
  }
}
function followNote(){
  if(get('riddleNote').open)get('riddleNote').close();
  const note=currentNote();
  if(note.kind==='catch'){
    select(stops.findIndex(stop=>stop.name===note.key));
    document.querySelector('.terrain').scrollIntoView({block:'nearest'});
    visitStop(active);
  }else if(note.kind==='charm'){
    document.querySelector('[data-cameo="'+note.key+'"]').click();
  }else if(note.key==='letter')get('envelope').click();
  else if(note.key==='cosmo')openCosmo();
  else if(note.key==='card')openBirthdayCard();
  else if(note.key==='date')openDates();
  else if(note.key==='done' && get('rewardScene').open)get('rewardScene').close();
}
get('nextClue').onclick=continueTrail;
get('followClue').onclick=followNote;
function surpriseProgress(){
  const note=currentNote(),count=notes.indexOf(note);
  syncClueFlag(note);
  get('trainerLevel').textContent=atGiftLevel()?'Lv. 30':'Lv. 29';
  const pieces=levelPieces.filter(hasPiece).length;
  updateDexCount();get('questCount').textContent=pieces+' / '+levelPieces.length;get('questBar').value=pieces;
  get('biscuits').hidden=note.key==='done';
  get('ticketEarned').hidden=note.key!=='done';
  paintPieces(get('ticketPunches'));
  if(atGiftLevel())paintPieces(get('milestonePieces'));
  const nextPiece=levelPieces.find(piece=>!hasPiece(piece));
  get('pieceHint').textContent=nextPiece?'Next piece: '+nextPiece.name:'All seven pieces collected!';
  const stepLabel=note.key==='done'?'Trail complete':'Next · Step '+(count+1)+' of 9';
  get('noteTag').textContent=stepLabel;
  get('foldedTitle').textContent=stepAction(note);
  get('nextClue').setAttribute('aria-label',stepLabel+'. '+stepAction(note));
  get('dateNav').textContent=note.key==='done'?'Our plans ♡':'Birthday gifts';

  const phases=[['Trail',5],['Letter',6],['Cosmo',7],['Card',8],['Date',9]];
  get('questSteps').replaceChildren(...phases.map(([name,goal])=>{
    const li=document.createElement('li'),done=count>=goal;
    li.textContent=(done?'✓ ':'')+name;li.classList.toggle('done',done);return li;
  }));
  const last=notes[count-1];
  const keepsake=last && stops.find(stop=>stop.name===last.key);
  get('place').textContent=last?(keepsake?keepsake.keepsake:last.kind==='charm'?(last.key==='Naruto'?'Ramen charm':'Staff charm'):({letter:'Juliette’s letter',cosmo:'Cosmo’s birthday pack',card:'Nico’s gold card',date:'It’s a date ♡'})[last.key]):'Cosmo & Pikachu';
  get('hint').textContent=last?(keepsake?'Caught '+keepsake.name+' at '+keepsake.place:last.kind==='charm'?'From '+last.key:''):'Tap Juliette to read your clue.';
  document.querySelector('.gift strong').textContent=count>=7?'My card':count>=6?'Find Cosmo':'Sealed pack';
  get('envelope').querySelector('strong').textContent=caught.length===3?'Read my letter':'Sealed letter';
}
function showQuestHelp(){
  const note=currentNote();
  get('questHelpText').textContent=note.riddle;
  get('findNext').textContent=stepAction(note)+' →';
  get('questHelp').showModal();
}
get('findNext').onclick=()=>{get('questHelp').close();continueTrail()};
const packScene=get('packScene'),packHost=get('packHost');
function openPack(screen){
  if(screen==='dates'){openDates();return}
  const url=new URL('../',document.baseURI);url.searchParams.set('pack','1');url.searchParams.set('inmap','1');
  url.hash=screen;
  const frame=document.createElement('iframe');frame.title='Nico’s birthday games';frame.allow='autoplay';frame.src=url;
  if(get('paperLetter').open)get('paperLetter').close();
  packHost.replaceChildren(frame);packScene.showModal();
  if(!history.state?.birthdayGame)history.pushState({birthdayGame:true},'',location.href);
}
document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>openPack(b.dataset.game));
packScene.querySelector('.backMap').onclick=()=>packScene.close();
packScene.addEventListener('close',()=>{packHost.replaceChildren();surpriseProgress();
  if(history.state?.birthdayGame)history.back()});
window.addEventListener('popstate',()=>{if(packScene.open&&!history.state?.birthdayGame)packScene.close()});
get('letterChase').onclick=()=>{get('paperLetter').close();showNote()};
window.addEventListener('message',event=>{
  if(event.origin!==location.origin || event.source!==packHost.firstElementChild?.contentWindow)return;
  const action=event.data;
  if(!['nico-return-map','nico-return-letter','nico-return-note'].includes(action))return;
  packScene.close();
  if(action==='nico-return-letter')get('envelope').click();
  else if(action==='nico-return-note')showNote();
});
document.querySelector('.gift').onclick=event=>{
  event.preventDefault();
  const step=currentNote().key;
  if(step==='cosmo')openCosmo();
  else if(['card','date','done'].includes(step))openBirthdayCard();
  else if(step==='letter')get('envelope').click();
  else showQuestHelp();
};
function select(i){
  active=i;const s=stops[i],found=caught.includes(s.name);
  get('pins').querySelectorAll('button').forEach((b,n)=>{
    b.setAttribute('aria-pressed',String(i===n));b.classList.toggle('registered',caught.includes(stops[n].name));
  });

  get('xp').textContent=caught.length*100+' XP';surpriseProgress();
}
stops.forEach((s,i)=>{
  const b=document.createElement('button');b.className='pin';b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label',s.place);
  const sprite=document.createElement('canvas');sprite.width=22;sprite.height=18;drawCreature(sprite,s);b.append(sprite,document.createElement('span'));b.lastChild.textContent=s.place;
  const dust=document.createElement('i');
  dust.className='shinyDust';dust.setAttribute('aria-hidden','true');b.append(dust);
  b.onclick=()=>{select(i);visitStop(i)};get('pins').append(b);
});
function refreshMapEditions(){
  stops.forEach((stop,index)=>{
    const pin=get('pins').children[index],shiny=shinyCards.has(stop.name);
    pin.classList.toggle('shinyPin',shiny);
    pin.setAttribute('aria-label',shiny?stop.place+', shiny '+stop.name:stop.place);
    const canvas=pin.querySelector('canvas');
    const file=stop.name.toLowerCase()+(shiny?'-shiny':'');
    if(canvas.dataset.sprite!==file)drawCreature(canvas,stop);
  });
  const shinyPug=shinyCards.has('Cosmo'),buddy=get('buddy');
  buddy.classList.toggle('shinyPin',shinyPug);
  buddy.setAttribute('aria-label',shinyPug?'Hear shiny Cosmo woof':'Hear Cosmo woof');
  buddy.querySelector('img').src=shinyPug?'cosmo-shiny.webp':'../cosmo.webp';
}
refreshMapEditions();
function phase(now){return (1+Math.cos((now-started)*Math.PI/1100))/2}
function animate(now){
  get('ring').style.setProperty('--scale',(.54+.46*phase(now)).toFixed(3));
  clock=requestAnimationFrame(animate);
}
function showCaptureCard(stop,first){
  const index=stops.indexOf(stop);
  finished=true;cancelAnimationFrame(clock);
  get('enc').classList.add('caught');
  get('throw').removeAttribute('aria-describedby');
  ignoreClick=false;
  get('enc').setAttribute('aria-label',stop.name+' field card');
  get('encXP').hidden=!first;
  renderFieldCard(get('caughtCard'),stop,index+1);
  get('throw').textContent=first?'Next clue →':fromDex?'Back to Dex':'Back to map';
}
let throwTimer;
function resetThrow(){
  clearTimeout(throwTimer);
  get('enc').classList.remove('ballHit','ballMiss');
  get('throw').disabled=false;
}
function startEncounter(index,dex=false){
  if(document.querySelector('dialog[open]'))return;
  if(!caught.includes(stops[index].name) && currentNote().key!==stops[index].name){showQuestHelp();return}
  cancelAnimationFrame(clock);resetThrow();select(index);
  const s=stops[active];finished=false;attempts=0;fromDex=dex;reviewingCard=caught.includes(s.name);
  get('enc').dataset.element=({Water:'tide',Fire:'ember','Dragon / Flying':'sky'})[s.type];drawCreature(get('critter'),s);get('speciesType').textContent='WILD '+s.type.toUpperCase()+' TYPE';get('species').textContent=s.name;
  get('enc').classList.remove('caught');get('enc').setAttribute('aria-label',s.name+' encounter');get('encXP').hidden=true;get('result').textContent=s.place;get('throw').textContent='Throw Poké Ball';
  get('throw').setAttribute('aria-describedby','throwHint');
  get('enc').showModal();
  if(reviewingCard){showCaptureCard(s,false);return}
  started=performance.now();animate(started);
}
function visitStop(index){
  if(!caught.includes(stops[index].name) && currentNote().key!==stops[index].name){showQuestHelp();return}
  document.querySelector('.terrain').dispatchEvent(new CustomEvent('walk-to-encounter',{detail:index}));
}
function throwBall(flick=false){
  if(finished || get('throw').disabled)return;
  const s=stops[active];attempts++;
  if(!flick && attempts===1 && phase(performance.now())>0.78){
    get('enc').classList.add('ballMiss');get('throw').disabled=true;
    get('result').textContent=s.name+' dodged it! Try another Poké Ball.';
    throwTimer=setTimeout(resetThrow,450);return;
  }
  finished=true;cancelAnimationFrame(clock);
  const first=!caught.includes(s.name);
  if(first){playCatchVoice(s.name);collectCard(s);caught.push(s.name);try{sessionStorage.setItem('nico-bay-guide',JSON.stringify(caught))}catch{}}
  get('enc').classList.add('ballHit');get('throw').disabled=true;
  get('result').textContent='Gotcha, '+s.name+'!';
  select(active);
  throwTimer=setTimeout(()=>{
    resetThrow();showCaptureCard(s,first);get('throw').focus({preventScroll:true});
  },matchMedia('(prefers-reduced-motion: reduce)').matches?300:1050);
};
const encounter=get('enc'),ballButton=get('throw');
let press=null,ignoreClick=false;
ballButton.onclick=event=>{
  if(event.detail && ignoreClick)return;
  if(!finished){throwBall();return}
  if(!encounter.classList.contains('caught'))return;
  encounter.close();
  if(!reviewingCard)showNote();else if(fromDex)get('openLog').click();
};
encounter.addEventListener('pointerdown',event=>{
  if(finished || ballButton.disabled || !event.isPrimary || event.button!==0 || event.target.closest('.close'))return;
  ignoreClick=false;
  press={id:event.pointerId,x:event.clientX,y:event.clientY,ball:ballButton.contains(event.target)};
  (press.ball?ballButton:encounter).setPointerCapture(event.pointerId);
});
encounter.addEventListener('pointerup',event=>{
  if(press?.id!==event.pointerId)return;
  const {x,y,ball}=press;press=null;
  const up=y-event.clientY,side=Math.abs(event.clientX-x);
  if(up>=16 && up>=side*.45){ignoreClick=true;throwBall(true);return}
  if(Math.max(Math.abs(up),side)>12){ignoreClick=true;return}
  if(ball)return;
  const target=get('ring').getBoundingClientRect(),pad=16;
  if(event.clientX>=target.left-pad && event.clientX<=target.right+pad &&
     event.clientY>=target.top-pad && event.clientY<=target.bottom+pad)throwBall();
});
encounter.addEventListener('pointercancel',()=>{press=null});
encounter.addEventListener('close',()=>{if(encounter.open)return;cancelAnimationFrame(clock);resetThrow();press=null;ignoreClick=false});
get('restartGame').onclick=()=>{
  for(const key of Object.keys(sessionStorage)){
    if(key.startsWith('nico-'))sessionStorage.removeItem(key);
  }
  localStorage.removeItem('birthday-bay-app-save');
  location.replace(new URL('./?launch=map-v25',location.href));
};
get('openLog').onclick=()=>{
  get('restartGame').closest('details').open=false;
  get('coupleFeature').hidden=localStorage.getItem('birthday-bay-couple-card')!=='yes' && sessionStorage.getItem('nico-card-open')!=='yes';
  renderBinder();
  get('entries').replaceChildren();
  stops.forEach((s,i)=>{
    const known=collected.has(s.name),row=document.createElement(known?'button':'div'),canvas=document.createElement('canvas'),details=document.createElement('div');
    row.className='entry';
    if(known){
      row.type='button';row.setAttribute('aria-label','View '+s.name+' card');
      row.onclick=()=>openDexCard(s,i+1);
    }
    canvas.width=22;canvas.height=18;canvas.className='specimen'+(known?'':' unknown');drawCreature(canvas,s);
    const title=document.createElement('strong'),where=document.createElement('span');
    title.textContent=known?s.name:'Unknown creature';where.textContent=known?s.keepsake+' — '+s.note:s.place;
    details.append(title,where);row.append(canvas,details);get('entries').append(row);
  });
  const foundPug=collected.has('Cosmo');
  const row=document.createElement(foundPug?'button':'div');row.className='entry';
  const art=document.createElement('img');art.src=shinyCards.has('Cosmo')?'cosmo-shiny.webp':'../cosmo.webp';art.alt='';art.className='specimen'+(foundPug?'':' unknown');
  const name=document.createElement('strong');name.textContent=foundPug?'Cosmo':'One more friend…';row.append(art,name);
  if(foundPug){row.type='button';row.setAttribute('aria-label','View Cosmo card');row.onclick=()=>openDexCard(cosmoCard,4)}
  get('entries').append(row);get('log').showModal();
};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let callTimer;
const pikaHint=get('pikaHint');
function showBuddyHint(){
  try{
    if(sessionStorage.getItem('nico-pika-hint'))return;
    sessionStorage.setItem('nico-pika-hint','yes');
  }catch{}
  pikaHint.hidden=false;
  setTimeout(()=>pikaHint.hidden=true,8500);
}
function speakOnMap(voice,words){
  pikaHint.hidden=true;
  const bubble=get('pikaLine');
  bubble.textContent=words;
  voice().catch(()=>{}); // The speech bubble also works with device audio muted.
  clearTimeout(callTimer);
  callTimer=setTimeout(()=>bubble.textContent='',1800);
}
get('buddy').onclick=()=>{
  speakOnMap(playWoof,'Cosmo: Woof woof!');
  if(currentNote().key==='cosmo')openCosmo();
};
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event});
function showInstallHelp(safari){
  get('safariSteps').hidden=!safari;
  get('howInstall').hidden=safari;
  if(!safari){
    get('howInstall').textContent=/Android/i.test(navigator.userAgent)
      ?'In Chrome, open the three-dot menu and tap Add to home screen or Install app.'
      :'In Safari on Mac, choose File → Add to Dock. In Chrome or Edge, open the browser menu and choose the install option.';
  }
  get('installInfo').showModal();
}
get('welcomeInstall').onclick=()=>showInstallHelp(true);
get('dismissInstall').onclick=()=>get('installInfo').close();
get('installGame').onclick=async()=>{
  if(installPrompt){await installPrompt.prompt();installPrompt=null;return}
  const appleMobile=/iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  showInstallHelp(appleMobile);
};
select(active);
if('serviceWorker' in navigator && location.protocol==='https:'){
  navigator.serviceWorker.register('../sw.js',{scope:'../'}).catch(()=>{});
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
}

get('trailPika').onclick=()=>speakOnMap(playPika,'Pikachu: Pika!');
get('talk').onclick=showNote;
async function loadKeepsakes(){
  try{
    const response=await fetch('../birthday-template.txt');
    if(!response.ok)return;
    const template=document.createElement('template');template.innerHTML=await response.text();
    const original=template.content.querySelector('#birthdayLetter');
    if(original){
      personalizeBirthdayLetter(original);
      const copy=document.createDocumentFragment();
      for(const child of original.children){
        const part=document.createElement(child.tagName);
        part.textContent=child.classList.contains('signature')?'Juliette':child.textContent;
        if(child.classList.contains('signature'))part.className='signature';
        copy.append(part);
      }
      get('letterBody').replaceChildren(copy);
    }
    for(const name of ['Nico','Juliette']){
      const source=template.content.querySelector('img.crewface[alt="'+name+'"]')?.getAttribute('src');
      if(source?.startsWith('data:image/webp;base64,')){
        document.querySelectorAll('[data-portrait="'+name+'"]').forEach(image=>{image.src=source;image.hidden=false});
      }
    }
  }catch{}
}
const keepsakes=loadKeepsakes();
let letterPage=0;
function displayLetterPage(){
  const body=get('letterBody');
  const paragraphs=[...body.querySelectorAll('p:not(.signature)')];
  if(!paragraphs.length)return;
  const last=letterPage===paragraphs.length-1;
  get('paperLetter').scrollTop=0;
  for(const child of body.children){
    child.hidden=child.matches('h2')?letterPage!==0:
      paragraphs.includes(child)?child!==paragraphs[letterPage]:!last;
  }
  document.querySelector('.moteMemory').hidden=letterPage!==1;
  get('prevLetter').disabled=letterPage===0;
  get('nextLetter').hidden=last;
  get('pageLabel').textContent=(letterPage+1)+' / '+paragraphs.length;
  get('letterChase').hidden=!last;
}
get('prevLetter').onclick=()=>{letterPage--;displayLetterPage()};
get('nextLetter').onclick=()=>{letterPage++;displayLetterPage()};
get('bagToggle').onclick=()=>{
  const expanded=get('trailDock').classList.toggle('bagOpen');
  get('bagToggle').setAttribute('aria-expanded',String(expanded));
  get('bagToggle').textContent=expanded?'Close bag':'Bag';
};

get('envelope').onclick=async()=>{
  if(caught.length!==3){showQuestHelp();return}
  const letter=get('paperLetter');
  letter.showModal();letter.scrollTop=0;try{sessionStorage.setItem('nico-read-letter','yes')}catch{}surpriseProgress();
  await keepsakes;
  if(!get('letterBody').children.length){await loadKeepsakes();if(!get('letterBody').children.length)get('letterBody').textContent='Reconnect to open your letter.'}
  letterPage=0;displayLetterPage();
};


window.addEventListener('pageshow',surpriseProgress);

function openIntro(){
  const scene=get('opening');
  const advance=get('advanceOpening');
  let seen=false;
  try{seen=!!sessionStorage.getItem('nico-intro-seen')}catch{}
  if(seen || notes.indexOf(currentNote())>0){showBuddyHint();return}
  advance.onclick=()=>{
    if(scene.dataset.beat==='chase'){scene.close('follow');return}
    scene.dataset.beat='chase';
    get('openingWords').textContent='Pikachu went after him lol. Check Cosmo’s collar when you catch up. I tucked your first note in there <3';
    advance.textContent='Follow Cosmo';
  };
  get('skipOpening').onclick=()=>scene.close('skip');
  scene.addEventListener('close',()=>{
    try{sessionStorage.setItem('nico-intro-seen','yes')}catch{}
    if(scene.returnValue==='follow'){showNote();return}
    get('nextClue').focus({preventScroll:true});
    showBuddyHint();
  },{once:true});
  scene.showModal();
}

document.addEventListener('DOMContentLoaded',async ()=>{
  const welcome=get('bayWelcome');
  if(welcome){
    const enter=get('enterBay');
    let returning=false;
    try{returning=!!sessionStorage.getItem('nico-intro-seen')}catch{}
    if(returning){
      get('welcomeTitle').textContent='Welcome back, Nico!';
      get('welcomeLetter').textContent='Cosmo’s right where you left him. Tap Next to pick up where you left off.';
    }
    const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
    const map=get('map');
    const decoded=map.decode ? map.decode().catch(()=>{}) : Promise.resolve();
    await Promise.race([decoded,delay(4000)]);
    const tapped=new Promise(resolve=>enter.addEventListener('click',resolve,{once:true}));
    enter.textContent=returning?'Continue adventure':'Start with Cosmo →';
    enter.disabled=false;
    await tapped;
    welcome.remove();
    document.querySelector("main").inert=false;
  }
  const linkedScene=location.hash.slice(1);
  if(['card','quests','party','dates'].includes(linkedScene)){
    history.replaceState(null,'',location.pathname+location.search);
    if(linkedScene==='card')document.querySelector('.gift').click();
    else openPack(linkedScene);
    return;
  }
  openIntro();
});

const displayMode=matchMedia('(display-mode: standalone)');
function syncShell(){document.documentElement.classList.toggle('installed',displayMode.matches||navigator.standalone===true || location.protocol==='capacitor:')}
syncShell();displayMode.addEventListener('change',syncShell);
const appDock=get('appDock');
const dockHome=appDock.parentElement;
const dockScreens={dex:get('log'),clue:get('riddleNote')};
function syncDock(){
  const key=Object.keys(dockScreens).find(key=>dockScreens[key].open);
  const host=key && document.documentElement.classList.contains('installed')?dockScreens[key]:dockHome;
  if(appDock.parentElement!==host)host.append(appDock);
  for(const button of appDock.querySelectorAll('button')){
    if(button.dataset.tab===(key||'map'))button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
}
const dockObserver=new MutationObserver(syncDock);
for(const panel of Object.values(dockScreens))dockObserver.observe(panel,{attributes:true,attributeFilter:['open']});
displayMode.addEventListener('change',syncDock);
syncDock();
appDock.addEventListener('click',event=>{
  const tab=event.target.closest('button')?.dataset.tab;
  if(!tab || dockScreens[tab]?.open)return;
  for(const panel of Object.values(dockScreens))if(panel.open)panel.close();
  if(tab==='dex')get('openLog').click();
  if(tab==='clue')showNote();
  if(tab==='map'){
    get('pins').querySelector('button')?.focus({preventScroll:true});
    document.querySelector('.atlas').scrollIntoView({block:'nearest'});
  }
  syncDock();
});
