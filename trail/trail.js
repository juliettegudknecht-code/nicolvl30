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
    "note": "We came to Mote for a date, and now you work here with the manatees. I’m so proud of you, Nico. <3",
    "keepsake": "Our Mote selfie",
    "rows": [
      "     kkkkk",
      "    kccccck",
      "   kccwkkcck",
      "   kccckccck",
      "    kccccck",
      "     kccck",
      "   kclllllbk",
      "  kcllllllbbk",
      "   kllbllbbbk",
      "   kcllllbbbk  kkk",
      "    kccclbbk  kcck",
      "    kccccckkkccck",
      "    kcck kccccck",
      "    kkk   kkkk"
    ]
  },
  {
    "name": "Charmander",
    "legacy": "Emberkit",
    "type": "Fire",
    "place": "Hibachi Corner",
    "x": 33,
    "y": 51,
    "clue": "Babe, you know what I forgot at hibachi?",
    "note": "I left hibachi without my purse lol. I’d still pick the seat next to you every time. <3",
    "keepsake": "Hibachi date",
    "rows": [
      "     kkkkk",
      "    koooook",
      "   koowkoook",
      "   koookoook",
      "   kooooollk",
      "    kooollk",
      "     koook     y",
      "    koollok   yoy",
      "   koolllook  ryr",
      "   koollllok  oor",
      "    koollokk ook",
      "    kooooookook",
      "    kook koook",
      "   kllk  kllk"
    ]
  },
  {
    "name": "Rayquaza",
    "legacy": "Rayquaza",
    "type": "Dragon / Flying",
    "place": "Tiki Hut Lookout",
    "x": 14,
    "y": 66,
    "clue": "Remember our date at the tiki hut on the beach? Look up, Nico.",
    "note": "Remember our beach date at the tiki hut? I want another one of those with you.",
    "keepsake": "Our tiki hut date",
    "rows": [
      "        g     g    ",
      "       gGg   gG   R",
      "      gGGGGggGg  RR",
      "     gGyGGGyGGGgRR ",
      "    gGGeGGGGeGGGrr ",
      "   gGGGGGGGGGGg    ",
      "    ggwwwrrwgg    g",
      "      ggGGg      gG",
      "    ggGGYGGg    gYG",
      "  rgGGYGGggg   gGGg",
      " rGGGGgg     ggGGg ",
      "  gGGGGgg  ggGYGg  ",
      "   ggGYGGggGGGgg   ",
      "     ggGYGGGGg     ",
      "       ggggg       "
    ]
  }
];
const get=id=>document.getElementById(id);
let caught=[];
try {
  const saved=JSON.parse(sessionStorage.getItem('nico-bay-guide') || '[]');
  if(Array.isArray(saved)) caught=stops.filter(s=>(saved.includes(s.name)||saved.includes(s.legacy))).map(s=>s.name);
} catch {}
let active=Math.max(0,stops.findIndex(s=>!caught.includes(s.name)));
let callTimer;
let clock=0, started=0, finished=false, attempts=0, reviewingCard=false, fromDex=false;
function drawCreature(canvas,stop){
  const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);
  const colors={k:'#332f43',y:'#f7c83f',b:'#a86a37',r:'#e6644a',o:'#ed9254',c:'#7bbcca',l:'#ffdfa1',w:'#fffaf0',g:'#145447',G:'#37ac70',Y:'#ffd75f',e:'#ffee8d',R:'#ee6859'};
  stop.rows.forEach((row,y)=>Array.from(row).forEach((pixel,x)=>{
    if(colors[pixel]){c.fillStyle=colors[pixel];c.fillRect(x+2,y+1,1,1)}
  }));
}
// Confetti lives inside the open dialog so it lands on top of the scene being celebrated.
const calmMotion=matchMedia('(prefers-reduced-motion:reduce)');
function buzz(pattern){try{navigator.vibrate?.(pattern)}catch{}}
function celebrate(){
  if(calmMotion.matches)return;
  const host=document.querySelector('dialog[open]')||document.body;
  const canvas=document.createElement('canvas'),ratio=Math.min(devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
  canvas.className='confetti';canvas.setAttribute('aria-hidden','true');canvas.width=w*ratio;canvas.height=h*ratio;
  host.append(canvas);
  const c=canvas.getContext('2d');c.scale(ratio,ratio);
  const colors=['#ffd75f','#ee6859','#7bbcca','#37ac70','#fff7db','#f29fb5'];
  const bits=Array.from({length:90},(_,i)=>({x:w/2+(Math.random()-.5)*w*.25,y:h*.48,vx:(Math.random()-.5)*Math.min(w,700)*1.3,vy:-320-Math.random()*520,size:5+Math.random()*6,spin:Math.random()*6,turn:(Math.random()-.5)*14,color:colors[i%colors.length],heart:i%9===0}));
  const begun=performance.now();let last=begun;
  (function fall(now){
    const dt=Math.min((now-last)/1000,.05),age=(now-begun)/1000;last=now;
    c.clearRect(0,0,w,h);
    if(age>2.4||!canvas.isConnected){canvas.remove();return}
    c.globalAlpha=Math.min(1,(2.4-age)/.5);
    for(const b of bits){
      b.vy+=900*dt;b.vx*=1-dt*.9;b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=b.turn*dt;
      c.save();c.translate(b.x,b.y);c.fillStyle=b.color;
      if(b.heart){c.font=(b.size*2.4)+'px serif';c.fillText('♥',0,0)}
      else{c.rotate(b.spin);c.fillRect(-b.size/2,-b.size/4,b.size,b.size/2)}
      c.restore();
    }
    requestAnimationFrame(fall);
  })(begun);
}
// Cosmo’s reward for clearing every biscuit on the trail.
function biscuitFeast(){
  celebrate();buzz([30,40,30,40,80]);
  get('pikaLine').textContent='Every biscuit found! Cosmo is one happy pug.';
  clearTimeout(callTimer);callTimer=setTimeout(()=>get('pikaLine').textContent='',4500);
}
// The first unfinished note is the only stop that can advance the birthday trail.
const notes=[
  {key:'Squirtle',kind:'catch',from:'Tucked into Cosmo’s collar',riddle:'Our selfie spot has a pier, and your new coworkers come up for air. Who’s the little blue guy borrowing their dock?'},
  {key:'Naruto',kind:'charm',from:'Under Squirtle’s shell',riddle:'Your favorite show made it all the way onto the pajamas I got you lol. Who’s waiting by the grill in orange?'},
  {key:'Charmander',kind:'catch',from:'Tied to the ramen charm',riddle:'I walked out of our hibachi date without my purse. Who’s still there keeping the grill warm with his tail?'},
  {key:'Frieren',kind:'charm',from:'Beside Charmander’s footprints',riddle:'Our first anime together, remember? Look for the girl with silver hair. If we let her pick the route, we might be here another thousand years lol.'},
  {key:'Rayquaza',kind:'catch',from:'Folded around Frieren’s staff charm',riddle:'Remember our date at the tiki hut on the beach? Look above the roof. That long green shadow is definitely not a seagull.'},
  {key:'letter',from:'Caught under a green scale',riddle:'All three are here. Somewhere on this map is a little envelope with your name in my handwriting. Who else would put a heart on the flap?'},
  {key:'cosmo',from:'Slipped inside your letter',riddle:'Four paws, one curly tail, absolutely no poker face. Who stole your birthday pack, and what would he do for a biscuit?'},
  {key:'card',from:'Caught in the gold wrapper',riddle:'Cosmo gave it up! Gold on the outside, your face on the inside. What did I make for your thirtieth?'},
  {key:'date',from:'Tucked behind your card',riddle:'Last level, birthday boy. Same sizzling grill where I left my purse, or somewhere only you have in mind? You get to pick our next date. <3'},
  {key:'done',from:'One last scrap of paper',riddle:'You found everything, Nico. Now come tell me which date you picked and collect the first of those 30 kisses. ♡ Juliette'}
];
let charms=new Set();
try{charms=new Set(JSON.parse(sessionStorage.getItem('nico-charms')||'[]'))}catch{}
function currentNote(){
  const flags={letter:'read-letter',cosmo:'cosmo-caught',card:'card-open',date:'date'};
  return notes.find(note=>{
    if(note.kind==='catch')return !caught.includes(note.key);
    if(note.kind==='charm')return !charms.has(note.key);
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
function showNote(){
  const note=currentNote();
  get('noteNumber').textContent=note.key==='done'?'P.S.':('Note '+(notes.indexOf(note)+1)+' of 9');
  stampNote(note);get('noteOrigin').textContent=note.from;
  get('noteWords').textContent=note.riddle;
  get('followClue').textContent=note.key==='done'?'Back to the bay':'Follow this clue ▸';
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
get('nextClue').onclick=showNote;
get('followClue').onclick=followNote;
function surpriseProgress(){
  const note=currentNote(),count=notes.indexOf(note);
  get('questCount').textContent=count+' / 9';get('questBar').value=count;
  get('noteTag').textContent=note.key==='done'?'P.S. for Nico':'Note '+(notes.indexOf(note)+1)+' of 9';
  get('foldedTitle').textContent=note.from;
  if(note.key==='done')get('dateNav').textContent='Our date ♡';

  const phases=[['Trail',5],['Letter',6],['Cosmo',7],['Card',8],['Date',9]];
  get('questSteps').replaceChildren(...phases.map(([name,goal])=>{
    const li=document.createElement('li'),done=count>=goal;
    li.textContent=(done?'✓ ':'○ ')+name;li.classList.toggle('done',done);return li;
  }));
  const last=notes[count-1];
  const keepsake=last && stops.find(stop=>stop.name===last.key);
  get('place').textContent=last?(keepsake?keepsake.keepsake:last.kind==='charm'?(last.key==='Naruto'?'Ramen charm':'Staff charm'):({letter:'Juliette’s letter',cosmo:'Cosmo’s birthday pack',card:'Nico’s gold card',date:'It’s a date ♡'})[last.key]):'Cosmo & Pikachu';
  get('hint').textContent=last?(keepsake?'Caught '+keepsake.name+' · '+keepsake.place:last.kind==='charm'?'From '+last.key:'Birthday Bay · Nico, Lv. 30'):'Tap a biscuit path to walk. Open my little note when you’re ready. ♡';
  document.querySelector('.gift strong').textContent=count>=7?'My card':count>=6?'Find Cosmo':'Sealed pack';
  get('envelope').querySelector('strong').textContent=caught.length===3?'Read my letter ▸':'Sealed letter';
}
function showQuestHelp(){
  get('questHelpText').textContent='There’s another stop first, Nico. The little note you’re carrying will get you there. ♡';
  get('questHelp').showModal();
}
get('findNext').onclick=()=>{get('questHelp').close();showNote()};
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

  get('xp').textContent=caught.length*100+' XP';get('total').textContent=caught.length+'/3';surpriseProgress();
}
stops.forEach((s,i)=>{
  const b=document.createElement('button');b.className='pin';b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label',s.place);
  const sprite=document.createElement('canvas');sprite.width=22;sprite.height=18;drawCreature(sprite,s);b.append(sprite,document.createElement('span'));b.lastChild.textContent=s.place;
  b.onclick=()=>{select(i);visitStop(i)};get('pins').append(b);
});
function phase(now){return (1+Math.cos((now-started)*Math.PI/1100))/2}
function animate(now){
  get('ring').style.setProperty('--scale',(.54+.46*phase(now)).toFixed(3));
  clock=requestAnimationFrame(animate);
}
function showCaptureCard(stop,first,grade){
  const index=stops.indexOf(stop);
  finished=true;cancelAnimationFrame(clock);
  get('enc').classList.add('caught');
  get('speciesType').textContent='Birthday Bay · '+String(index+1).padStart(2,'0')+' / 03';
  get('species').textContent=first?stop.name+' caught!':stop.name;
  get('encXP').textContent='+100 XP'+(grade?' · '+grade:'');get('encXP').hidden=!first;
  get('capturePlace').textContent=stop.place;
  get('captureType').textContent=stop.type;
  get('cardFacts').hidden=false;
  get('result').textContent='Keepsake · '+stop.keepsake;
  get('throw').textContent=first?'Unfold my clue':fromDex?'Back to Dex':'Back to map';
}
function startEncounter(index,dex=false){
  if(document.querySelector('dialog[open]'))return;
  if(!caught.includes(stops[index].name) && currentNote().key!==stops[index].name){showQuestHelp();return}
  select(index);
  const s=stops[active];finished=false;attempts=0;fromDex=dex;reviewingCard=caught.includes(s.name);
  get('enc').dataset.element=({Water:'tide',Fire:'ember','Dragon / Flying':'sky'})[s.type];drawCreature(get('critter'),s);get('speciesType').textContent='WILD '+s.type.toUpperCase()+' TYPE';get('species').textContent=s.name;
  get('enc').classList.remove('caught');get('encXP').hidden=true;get('cardFacts').hidden=true;get('result').textContent='Flick up or toss when the ring shrinks.';get('throw').textContent='Toss a treat';
  get('enc').showModal();get('throw').focus({preventScroll:true});
  if(reviewingCard){showCaptureCard(s,false);return}
  started=performance.now();animate(started);
}
function visitStop(index){
  if(!caught.includes(stops[index].name) && currentNote().key!==stops[index].name){showQuestHelp();return}
  document.querySelector('.terrain').dispatchEvent(new CustomEvent('walk-to-encounter',{detail:index}));
}
get('throw').onclick=()=>{
  if(finished){get('enc').close();if(!reviewingCard)showNote();else if(fromDex)get('openLog').click();return}
  const s=stops[active];attempts++;
  const treat=document.createElement('i');treat.className='flyingTreat';document.querySelector('.habitat').append(treat);treat.animate([{bottom:'4%',transform:'rotate(-30deg) scale(1.6)'},{bottom:'65%',transform:'rotate(100deg) scale(.95)',offset:.7},{bottom:'49%',transform:'rotate(150deg) scale(.55)'}],{duration:430,easing:'ease-out'}).finished.then(()=>treat.remove());
  const sky=s.name==='Rayquaza';
  const catchWindow=sky ? 0.30 : 0.42;
  const maxThrows=sky ? 4 : 3;
  const size=phase(performance.now());
  if(size>catchWindow && attempts<maxThrows){
    buzz(15);get('result').textContent=attempts===maxThrows-1?'Cosmo has its attention! Toss one more treat.':'Missed! Toss when the ring shrinks.';return;
  }
  finished=true;cancelAnimationFrame(clock);
  const first=!caught.includes(s.name);
  if(first){caught.push(s.name);try{sessionStorage.setItem('nico-bay-guide',JSON.stringify(caught))}catch{}}
  const grade=size>catchWindow?'Cosmo assist':size<.06?'Perfect throw!':attempts===1?'First try!':'Nice throw!';
  showCaptureCard(s,first,grade);select(active);
  if(first){celebrate();buzz([30,40,70])}
};
let swipeStart=null;
const arena=document.querySelector('.habitat');
arena.addEventListener('pointerdown',event=>{if(finished)return;swipeStart={id:event.pointerId,y:event.clientY};arena.setPointerCapture(event.pointerId)});
arena.addEventListener('pointerup',event=>{if(swipeStart?.id===event.pointerId && swipeStart.y-event.clientY>26 && !finished)get('throw').click();swipeStart=null});
arena.addEventListener('pointercancel',()=>{swipeStart=null});
get('enc').addEventListener('close',()=>cancelAnimationFrame(clock));
get('enc').addEventListener('keydown',event=>{
  if(event.key==='ArrowUp'&&!finished&&!event.repeat){event.preventDefault();get('throw').click()}
});
get('openLog').onclick=()=>{
  get('entries').replaceChildren();
  stops.forEach((s,i)=>{
    const known=caught.includes(s.name),row=document.createElement(known?'button':'div'),canvas=document.createElement('canvas'),details=document.createElement('div');
    row.className='entry';
    if(known){
      row.type='button';row.setAttribute('aria-label','View '+s.name+' card');
      row.onclick=()=>{get('log').close();startEncounter(i,true)};
    }
    canvas.width=22;canvas.height=18;canvas.className='specimen'+(known?'':' unknown');drawCreature(canvas,s);
    const title=document.createElement('strong'),where=document.createElement('span');
    title.textContent=known?s.name:'Unknown creature';where.textContent=known?s.keepsake+' — '+s.note:s.place;
    details.append(title,where);row.append(canvas,details);get('entries').append(row);
  });
  const tally=get('biscuits').textContent.match(/(\d+) \/ (\d+)/);
  if(tally)get('treats').textContent=tally[1]===tally[2]?'★ Cosmo’s biscuits · '+tally[0]+' · every last crumb':'Cosmo’s biscuits · '+tally[0];
  get('log').showModal();
};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
const pikaHint=get('pikaHint');
let hintSeen=false;
try{hintSeen=sessionStorage.getItem('nico-pika-hint')==='yes'}catch{}
if(!hintSeen){pikaHint.hidden=false;setTimeout(()=>pikaHint.hidden=true,8500);try{sessionStorage.setItem('nico-pika-hint','yes')}catch{}}
get('buddy').onclick=()=>{pikaHint.hidden=true;pikaCall(get('pikaLine'));clearTimeout(callTimer);callTimer=setTimeout(()=>get('pikaLine').textContent='',2200)};
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();installPrompt=event});
get('installGame').onclick=async()=>{
  if(installPrompt){await installPrompt.prompt();installPrompt=null;return}
  get('howInstall').textContent=/iPhone|iPad/.test(navigator.userAgent)?'In Safari, open Share, choose Add to Home Screen, then tap Add.':'In Chrome or Edge, open the browser menu and choose the install option. In Safari on Mac, choose File → Add to Dock.';
  get('installInfo').showModal();
};
select(active);
if('serviceWorker' in navigator && location.protocol==='https:'){
  navigator.serviceWorker.register('../sw.js',{scope:'../'}).catch(()=>{});
  navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
}

get('trailPika').onclick=()=>get('buddy').click();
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
get('envelope').onclick=async()=>{
  if(caught.length!==3){showQuestHelp();return}
  const letter=get('paperLetter');
  letter.showModal();letter.scrollTop=0;try{sessionStorage.setItem('nico-read-letter','yes')}catch{}surpriseProgress();
  await keepsakes;
  if(!get('letterBody').children.length){await loadKeepsakes();if(!get('letterBody').children.length)get('letterBody').textContent='Reconnect to open your letter.'}
};


window.addEventListener('pageshow',surpriseProgress);

document.addEventListener('DOMContentLoaded',()=>{
const linkedScene=location.hash.slice(1);
if(['card','quests','party','dates'].includes(linkedScene)){
  history.replaceState(null,'',location.pathname+location.search);
  if(linkedScene==='card')document.querySelector('.gift').click();
  else openPack(linkedScene);
}
});
