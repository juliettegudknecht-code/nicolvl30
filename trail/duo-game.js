// The couple's foil is a permanent keepsake, earned separately from the trail catches.
const duoKey='birthday-bay-shiny-duo';
const duoPairs=[
  {name:'Our aquarium selfie',src:'mote-selfie.jpg'},
  {name:'Cosmo',src:'../cosmo.webp'},
  {name:'Pikachu',src:'../pika.png'}
];
let duoWon=false;
try{duoWon=localStorage.getItem(duoKey)==='yes'}catch{}
const shinyCardNote='Look at us, Nico!! I was going to frame our Mote selfie and now we’re a shiny Pokémon card lol. ♡ Juliette';
function duoLabel(){return duoWon?'✦ Open our shiny card':'✦ Unlock our shiny card'}
// Render one keepsake at print resolution and share it between the prize and download.
let coupleFoilReady;
async function finishCoupleFoil(){
  const prize=get('duoPrize'),print=prize.querySelector('img'),save=prize.querySelector('a');
  const art=new Image();art.src=save.href;
  await art.decode();
  const canvas=document.createElement('canvas');
  canvas.width=art.naturalWidth;canvas.height=art.naturalHeight;
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  ctx.drawImage(art,0,0);
  let seed=301224;
  const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  // Trace the gilded perimeter, leaving the portraits and inscriptions clear.
  for(let i=0;i<380;i++){
    const vertical=random()<.62,edge=random()<.5,depth=3+random()**2*16;
    const x=vertical?(edge?depth:w-depth):random()*w;
    const y=vertical?random()*h:(edge?depth:h-depth);
    const size=.6+random()*2.5;
    ctx.fillStyle=i%3?'#ffe19a':'#fff8da';
    ctx.shadowColor='#ffb72f';ctx.shadowBlur=size*2.4;
    ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();
  }
  for(const [x,y,r] of [[.047,.17,17],[.96,.24,12],[.075,.58,10],[.956,.66,14],[.05,.87,9],[.95,.96,12]]){
    ctx.save();ctx.translate(x*w,y*h);ctx.fillStyle='#fff9c9';ctx.shadowBlur=12;
    ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*.17,-r*.18);ctx.lineTo(r*.76,0);
    ctx.lineTo(r*.17,r*.18);ctx.lineTo(0,r);ctx.lineTo(-r*.17,r*.18);
    ctx.lineTo(-r*.76,0);ctx.lineTo(-r*.17,-r*.18);ctx.closePath();ctx.fill();ctx.restore();
  }
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(!blob)return;
  const foil=URL.createObjectURL(blob);
  print.src=foil;save.href=foil;save.download='Nico-and-Juliette-Gold-Dust.png';
  get('coupleFeature').querySelector('img').src=foil;
}
function updateDuoLabels(){
  get('duoFromReward').textContent=duoLabel();
  const launcher=get('binderSlot').querySelector('.duoLaunch');
  if(launcher)launcher.textContent=duoLabel();
  if(duoWon && !coupleFoilReady)coupleFoilReady=finishCoupleFoil().catch(()=>{coupleFoilReady=null});
  if(duoWon)get('coupleFeature').querySelector('small').textContent='Special illustration rare · Shiny unlocked ✦';
}
let mismatchTimer;
function openDuoGame(){
  if(!(sessionStorage.getItem('nico-card-open')==='yes'||localStorage.getItem('birthday-bay-couple-card')==='yes'))return;
  const board=get('duoBoard'),prize=get('duoPrize'),status=get('duoStatus'),dialog=get('duoGame');
  clearTimeout(mismatchTimer);board.replaceChildren();board.hidden=duoWon;prize.hidden=!duoWon;
  get('duoTitle').textContent=duoWon?'Our shiny birthday card':'Christmas Pair Match';
  status.textContent=duoWon?shinyCardNote:'Flip two cards at a time. Find all three pairs to unlock our shiny card!';
  dialog.showModal();
  if(duoWon)return;
  const deck=[...duoPairs,...duoPairs];
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  let first=null,busy=false,matches=0;
  deck.forEach((pair,index)=>{
    const tile=document.createElement('button');tile.type='button';tile.className='duoTile';
    const pic=new Image();pic.src=pair.src;pic.alt='';
    const cover=document.createElement('span');cover.textContent='✦';
    tile.append(pic,cover);
    function reveal(button,open,label){
      button.classList.toggle('faceUp',open);
      button.setAttribute('aria-label',open?label:'Flip card '+(Array.from(board.children).indexOf(button)+1));
    }
    tile.setAttribute('aria-label','Flip card '+(index+1));
    tile.onclick=()=>{
      if(busy || tile===first?.tile || tile.disabled)return;
      reveal(tile,true,pair.name);
      if(!first){first={tile,pair};return}
      const other=first;first=null;
      if(other.pair===pair){
        tile.disabled=other.tile.disabled=true;matches++;
        status.textContent=pair.name+'! '+matches+' of 3 pairs found.';
        if(matches===3){
          duoWon=true;try{localStorage.setItem(duoKey,'yes')}catch{}
          board.hidden=true;prize.hidden=false;get('duoTitle').textContent='Our shiny birthday card';
          status.textContent=shinyCardNote;
          updateDuoLabels();prize.querySelector('a').focus({preventScroll:true});
        }
      }else{
        busy=true;status.textContent='Try another pair. '+matches+' of 3 found.';
        mismatchTimer=setTimeout(()=>{reveal(other.tile,false);reveal(tile,false);busy=false},850);
      }
    };
    board.append(tile);
  });
}
get('duoGame').addEventListener('close',()=>clearTimeout(mismatchTimer));
get('duoFromReward').onclick=openDuoGame;
updateDuoLabels();
