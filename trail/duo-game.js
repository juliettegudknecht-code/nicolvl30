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
function updateDuoLabels(){
  get('duoFromReward').textContent=duoLabel();
  const launcher=get('binderSlot').querySelector('.duoLaunch');
  if(launcher)launcher.textContent=duoLabel();
  if(duoWon)get('coupleFeature').querySelector('img').src='cards/nico-juliette-shiny-duo.png';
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
          twirlShinyCard(prize.querySelector('.shinySpread'));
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
