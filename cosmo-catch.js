// Rewards live on the trail. Closing any of these dialogs leaves Cosmo where he was.
const chaseDialog=get('cosmoEncounter'),biscuit=chaseDialog.querySelector('.tossBiscuit');
const aura=chaseDialog.querySelector('.catchAura'),chaseText=chaseDialog.querySelector('[role=status]');
let chaseFrame=0,chaseStart=0,tries=0,hasPack=false;
const reward=get('rewardScene');
function rewardPanel(id){
  for(const panel of reward.children)panel.hidden=panel.id!==id;
  reward.dataset.panel=id;
  if(!reward.open)reward.showModal();
  reward.scrollTop=0;
  const heading=get(id).querySelector('h2');
  if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
}
function ringSize(now){return (1+Math.cos((now-chaseStart)*Math.PI/1150))/2}
function inRange(now){return ringSize(now)<=Math.min(.86,.4+tries*.12)}
function drawChase(now){
  aura.style.transform='translate(-50%,-50%) scale('+(.58+.42*ringSize(now))+')';
  aura.classList.toggle('gold',inRange(now));
  chaseFrame=requestAnimationFrame(drawChase);
}
function openCosmo(){
  if(currentNote().key!=='cosmo'){showQuestHelp();return}
  hasPack=false;tries=0;chaseStart=performance.now();
  chaseDialog.classList.remove('caught');chaseDialog.querySelector('.cosmoLoot').hidden=true;
  get('catchTitle').textContent='Cosmo has your card!';
  chaseText.textContent='Toss a biscuit when the ring turns gold.';biscuit.textContent='Toss a biscuit';
  rewardPanel('cosmoEncounter');drawChase(chaseStart);biscuit.focus({preventScroll:true});
}
biscuit.onclick=()=>{
  if(hasPack){showNote();return}
  if(!inRange(performance.now()) && tries<5){
    tries++;chaseText.textContent=tries===1?'He dodged it! Wait for the gold ring.':'That got his attention. Try another biscuit.';return;
  }
  hasPack=true;sessionStorage.setItem('nico-cosmo-caught','yes');surpriseProgress();
  cancelAnimationFrame(chaseFrame);chaseDialog.classList.add('caught');chaseDialog.querySelector('.cosmoLoot').hidden=false;
  get('catchTitle').textContent='Cosmo dropped the pack!';
  chaseText.textContent='One biscuit and he gives up my whole surprise lol.';
  biscuit.textContent='Unfold the note on my pack ♡';
  celebrate();buzz([30,40,70]);
};
reward.addEventListener('close',()=>cancelAnimationFrame(chaseFrame));
function openBirthdayCard(){
  if(!['card','date','done'].includes(currentNote().key)){showQuestHelp();return}
  const card=get('card');card.querySelector('img').src='../Nico-Lv-30.png';
  const unwrapped=!sessionStorage.getItem('nico-card-open');
  sessionStorage.setItem('nico-card-open','yes');surpriseProgress();rewardPanel('card');
  if(unwrapped){celebrate();buzz([30,40,70])}
}
get('cardNote').onclick=()=>{showNote()};
get('card').querySelector('.closeCard').onclick=()=>reward.close();
function openDates(){
  if(!['date','done'].includes(currentNote().key)){showQuestHelp();return}
  rewardPanel('dateScene');
}
function chooseDate(choice,message){
  sessionStorage.setItem('nico-date',choice);
  get('dateIdea').hidden=true;
  get('hibachi').setAttribute('aria-pressed',String(choice==='hibachi'));
  get('customDate').setAttribute('aria-pressed',String(choice==='custom'));
  get('dateTitle').textContent='It’s a date ♡';
  get('dateMsg').textContent=message;get('dateNote').hidden=false;surpriseProgress();celebrate();buzz([30,40,30,40,80]);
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
get('dateNote').onclick=()=>{showNote()};
