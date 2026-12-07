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
  chaseDialog.classList.remove('caught');biscuit.disabled=false;
  get('catchTitle').textContent='Cosmo has your card!';
  chaseText.textContent='He stopped for a biscuit! Throw when the ring around his nose turns gold.';biscuit.textContent='Throw Poké Ball';
  rewardPanel('cosmoEncounter');drawChase(chaseStart);biscuit.focus({preventScroll:true});
}
biscuit.onclick=()=>{
  if(hasPack){openPugCard(false);return}
  if(!inRange(performance.now()) && tries<5){
    tries++;chaseText.textContent=tries===1?'He dodged it! Wait for the gold ring.':'He’s holding still now. Aim for his nose!';return;
  }
  hasPack=true;sessionStorage.setItem('nico-cosmo-caught','yes');surpriseProgress();
  cancelAnimationFrame(chaseFrame);chaseDialog.classList.add('caught');
  get('catchTitle').textContent='Gotcha, Cosmo!';
  chaseText.textContent='My little pug made it into your Dex. Of course it took a biscuit lol.';
  biscuit.textContent='See Cosmo’s card';
};
function openPugCard(dex){
  if(sessionStorage.getItem('nico-cosmo-caught')!=='yes')return;
  renderFieldCard(get('pugCardSlot'),cosmoCard,4);rewardPanel('cosmoFieldCard');
  const next=get('pugNext');next.textContent=dex?'Back to Dex':'Unfold my clue';
  next.onclick=()=>{if(dex){reward.close();get('openLog').click()}else showNote()};
}
chaseDialog.querySelector('.cosmoTarget').onclick=()=>{if(!hasPack)biscuit.click()};
reward.addEventListener('close',()=>cancelAnimationFrame(chaseFrame));
function openBirthdayCard(){
  if(!['card','date','done'].includes(currentNote().key)){showQuestHelp();return}
  const card=get('card');card.querySelector('img').src='../Nico-Lv-30.png';
  sessionStorage.setItem('nico-card-open','yes');surpriseProgress();rewardPanel('card');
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
  get('dateMsg').textContent=message;get('dateNote').hidden=false;surpriseProgress();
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
