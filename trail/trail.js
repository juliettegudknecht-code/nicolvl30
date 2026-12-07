'use strict';
if (['#party','#quests','#dates','#card'].includes(location.hash)) location.replace('../'+location.hash);
const stops = [
  {
    "name": "Squirtle",
    "legacy": "Tidefin",
    "type": "Water",
    "place": "Mote Aquarium",
    "x": 79,
    "y": 37,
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
    "x": 20,
    "y": 81,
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
let clock=0, started=0, finished=false, attempts=0;
function drawCreature(canvas,stop){
  const c=canvas.getContext('2d');c.clearRect(0,0,canvas.width,canvas.height);
  const colors={k:'#332f43',y:'#f7c83f',b:'#a86a37',r:'#e6644a',o:'#ed9254',c:'#7bbcca',l:'#ffdfa1',w:'#fffaf0',g:'#145447',G:'#37ac70',Y:'#ffd75f',e:'#ffee8d',R:'#ee6859'};
  stop.rows.forEach((row,y)=>Array.from(row).forEach((pixel,x)=>{
    if(colors[pixel]){c.fillStyle=colors[pixel];c.fillRect(x+2,y+1,1,1)}
  }));
}
function nextRiddle(){
  const riddles={
    Squirtle:'Your new coworkers come up for air. Who’s hiding in a shell by their dock?',
    Charmander:'I left hibachi without my purse. Who stayed behind to keep the grill hot?',
    Rayquaza:'Remember the tiki hut on our beach date? Look up. What’s long, green, and flying without wings?'
  };
  const missing=stops.find(s=>!caught.includes(s.name));if(missing)return riddles[missing.name];
  try{
    if(sessionStorage.getItem('nico-card-open')==='yes')return 'Thirty candles, thirty kisses. Who owes you twenty-nine after the first one?';
    if(sessionStorage.getItem('nico-cosmo-caught')==='yes')return 'The pug dropped something shiny. What’s hiding in the foil?';
    if(sessionStorage.getItem('nico-read-letter')==='yes')return 'Four paws, a curly tail, and a stolen card. What would he trade for a biscuit?';
  }catch{}
  return 'I have your name on the outside and my handwriting on the inside. What am I?';
}
function surpriseProgress(){
  let cosmo=false;try{cosmo=caught.length===3&&sessionStorage.getItem('nico-cosmo-caught')==='yes'}catch{}
  const count=caught.length+Number(cosmo);
  get('questCount').textContent=count+' / 4';get('questBar').value=count;get('nextClue').textContent=nextRiddle();
  get('questSteps').replaceChildren(...[...stops.map(s=>s.name),'Cosmo'].map(name=>{
    const li=document.createElement('li'),done=name==='Cosmo'?cosmo:caught.includes(name);
    li.textContent=(done?'✓ ':'○ ')+name;li.classList.toggle('done',done);return li;
  }));
  document.querySelector('.gift strong').textContent=cosmo?'My card':caught.length===3?'Catch Cosmo':'Sealed pack';
  get('envelope').querySelector('strong').textContent=caught.length===3?'Read my letter ▸':'Sealed letter';
}
function showQuestHelp(){
  const missing=stops.filter(s=>!caught.includes(s.name));
  get('questHelpText').textContent=caught.length+' of 3 Pokémon caught. Find '+missing.map(s=>s.name).join(', ')+' to open Juliette’s letter. Then catch Cosmo for the card.';
  get('questHelp').showModal();
}
get('findNext').onclick=()=>{get('questHelp').close();select(stops.findIndex(s=>!caught.includes(s.name)));get('visit').click()};
const packScene=get('packScene'),packHost=get('packHost');
function openPack(screen, chase=false){
  const url=new URL('../',document.baseURI);url.searchParams.set('pack','1');url.searchParams.set('inmap','1');
  if(chase)url.searchParams.set('chase','1');url.hash=screen;
  const frame=document.createElement('iframe');frame.title='Nico’s birthday games';frame.allow='autoplay';frame.src=url;
  if(get('paperLetter').open)get('paperLetter').close();
  packHost.replaceChildren(frame);packScene.showModal();
}
document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>openPack(b.dataset.game));
packScene.querySelector('.backMap').onclick=()=>packScene.close();
packScene.addEventListener('close',()=>{packHost.replaceChildren();surpriseProgress()});
get('letterChase').onclick=()=>openPack('card',true);
window.addEventListener('message',event=>{
  if(event.origin===location.origin && event.source===packHost.firstElementChild?.contentWindow && event.data==='nico-return-map')packScene.close();
});
document.querySelector('.gift').onclick=event=>{event.preventDefault();if(caught.length!==3)showQuestHelp();else openPack('card',true)};
function select(i){
  active=i;const s=stops[i],found=caught.includes(s.name);
  get('pins').querySelectorAll('button').forEach((b,n)=>{
    b.setAttribute('aria-pressed',String(i===n));b.classList.toggle('registered',caught.includes(stops[n].name));
  });

  get('place').textContent=s.place;
  get('hint').textContent=found?'Caught '+s.name+' · '+s.keepsake:s.clue;
  document.querySelector('.mission').dataset.element=s.type.toLowerCase();get('visit').textContent=found?'Visit '+s.name:'Encounter ▸';
  get('xp').textContent=caught.length*100+' XP';get('total').textContent=caught.length+'/3';surpriseProgress();
}
stops.forEach((s,i)=>{
  const b=document.createElement('button');b.className='pin';b.style.left=s.x+'%';b.style.top=s.y+'%';b.setAttribute('aria-label',s.place);
  const sprite=document.createElement('canvas');sprite.width=22;sprite.height=18;drawCreature(sprite,s);b.append(sprite,document.createElement('span'));b.lastChild.textContent=s.place;
  b.onclick=()=>{select(i);get('visit').click()};get('pins').append(b);
});
function phase(now){return (1+Math.cos((now-started)*Math.PI/1100))/2}
function animate(now){
  get('ring').style.setProperty('--scale',(.54+.46*phase(now)).toFixed(3));
  clock=requestAnimationFrame(animate);
}
get('visit').onclick=()=>{
  const s=stops[active];finished=false;attempts=0;
  get('enc').dataset.element=({Water:'tide',Fire:'ember','Dragon / Flying':'sky'})[s.type];drawCreature(get('critter'),s);get('speciesType').textContent='WILD '+s.type.toUpperCase()+' TYPE';get('species').textContent=s.name;
  get('result').textContent='Flick up to throw.';get('throw').textContent='Toss a treat';
  get('enc').showModal();started=performance.now();animate(started);
};
get('throw').onclick=()=>{
  if(finished){get('enc').close();const next=stops.findIndex(s=>!caught.includes(s.name));if(next>=0)select(next);else get('envelope').click();return}
  const s=stops[active];attempts++;
  const treat=document.createElement('i');treat.className='flyingTreat';document.querySelector('.habitat').append(treat);treat.animate([{bottom:'4%',transform:'rotate(-30deg) scale(1.6)'},{bottom:'65%',transform:'rotate(100deg) scale(.95)',offset:.7},{bottom:'49%',transform:'rotate(150deg) scale(.55)'}],{duration:430,easing:'ease-out'}).finished.then(()=>treat.remove());
  const sky=s.name==='Rayquaza';
  const catchWindow=sky ? 0.30 : 0.42;
  const maxThrows=sky ? 4 : 3;
  if(phase(performance.now())>catchWindow && attempts<maxThrows){
    get('result').textContent=attempts===maxThrows-1?'Cosmo has its attention! Toss one more treat.':'Missed! Toss when the ring shrinks.';return;
  }
  finished=true;cancelAnimationFrame(clock);
  const first=!caught.includes(s.name);
  if(first){caught.push(s.name);try{sessionStorage.setItem('nico-bay-guide',JSON.stringify(caught))}catch{}}
  get('result').textContent=first?'Caught '+s.name+'! +100 XP · '+s.keepsake:'Hey, '+s.name+'!';
  if(first)get('result').textContent+=' '+nextRiddle();
  get('throw').textContent=caught.length===3?'Read Juliette’s letter ▸':'Follow the next clue ▸';select(active);
};
let swipeStart=null;
const arena=document.querySelector('.habitat');
arena.addEventListener('pointerdown',event=>{if(finished)return;swipeStart={id:event.pointerId,y:event.clientY};arena.setPointerCapture(event.pointerId)});
arena.addEventListener('pointerup',event=>{if(swipeStart?.id===event.pointerId && swipeStart.y-event.clientY>26 && !finished)get('throw').click();swipeStart=null});
arena.addEventListener('pointercancel',()=>{swipeStart=null});
get('enc').addEventListener('close',()=>cancelAnimationFrame(clock));
get('openLog').onclick=()=>{
  get('entries').replaceChildren();
  stops.forEach((s,i)=>{
    const known=caught.includes(s.name),row=document.createElement('div'),canvas=document.createElement('canvas'),details=document.createElement('div');
    row.className='entry';canvas.width=22;canvas.height=18;canvas.className='specimen'+(known?'':' unknown');drawCreature(canvas,s);
    const title=document.createElement('strong'),where=document.createElement('span');
    title.textContent=known?s.name:'Unknown creature';where.textContent=known?s.keepsake+' — '+s.note:s.place;
    details.append(title,where);row.append(canvas,details);get('entries').append(row);
  });get('log').showModal();
};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
let callTimer;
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
const lines=['Nico! Cosmo ran off with your birthday card. He’ll do anything for a biscuit.','Remember our date at hibachi when I forgot my purse? I still think about that lol.','One date at Mote, one selfie, and now you work there with the manateeeees! Look at you, babe. <3','P.S. A pug lick doesn’t count toward your 30 kisses.'];
let line=0;
get('talk').onclick=()=>{get('speech').textContent=lines[line];line=(line+1)%lines.length;get('conversation').showModal()};
get('conversation').querySelector('.close').onclick=()=>get('conversation').close();
get('reply').onclick=()=>get('conversation').close();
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
