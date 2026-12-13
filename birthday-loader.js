// Only the two optional minigames need the original birthday scenes.
function mountBirthdayGame(){
  const page=location.hash==='#party'?'party':'quests';
  showGameScreen(page);
  if(page==='party'){
    const party=document.getElementById('party'),panels=[...party.querySelectorAll('article')];
    const tabs=document.createElement('nav');tabs.className='quest-tabs';tabs.setAttribute('aria-label','Party games');
    ['Cosmo','Birthday wish'].forEach((name,i)=>{
      const button=document.createElement('button');button.type='button';button.className='subtle';button.textContent=name;
      button.onclick=()=>{panels.forEach((panel,n)=>panel.hidden=n!==i);[...tabs.children].forEach((tab,n)=>tab.setAttribute('aria-pressed',String(n===i)))};
      tabs.append(button);
    });
    party.prepend(tabs);tabs.firstElementChild.click();
  }
  document.getElementById('gift').hidden=false;
  const labels=document.createTreeWalker(document.getElementById('gift'),NodeFilter.SHOW_TEXT);
  while(labels.nextNode())labels.currentNode.nodeValue=labels.currentNode.nodeValue.replaceAll(' · ',' / ');
  document.getElementById('partner').textContent='Cosmo & Pikachu';
  for(const id of ['lock','levelScene','album','card']){
    document.getElementById(id)?.remove();
  }
  for(const selector of ['.game-nav','.datepick','body > header','body > footer']){
    document.querySelector(selector)?.remove();
  }
}
(async()=>{
  try{
    const response=await fetch('./birthday-template.txt');
    if(!response.ok)throw Error('Game unavailable');
    const template=(await response.text()).replaceAll('localStorage','sessionStorage')
      .replace('Cosmo caught the biscuit.', 'Cosmo caught the treat.');
    const page=template.replace('id="lock"','id="lock" hidden inert')
      .replace('</style>','</style><link rel="stylesheet" href="./birthday-ui.css?v=100">')
      .replace('</html>',()=>'<script>('+mountBirthdayGame.toString()+')();</script></html>');
    document.open();document.write(page);document.close();
    const pad=document.createElement('script');pad.src='./controller.js?v=115';document.head.append(pad);
  }catch{
    const loading=document.getElementById('loading');if(loading)loading.textContent='Reconnect to open this game.';
  }
})();
