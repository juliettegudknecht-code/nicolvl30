// One inline YouTube embed serves both recordings and stays with the current scene.
(() => {
 const button=document.getElementById('trainerSound');if(!button)return;
 const theme='R4GIyJxvk94',cry='gF1FJRM8Wck';
 const dock=document.createElement('div');dock.className='gameAudio';dock.setAttribute('aria-label','Game soundtrack');
 const frame=document.createElement('iframe');frame.title='Game soundtrack on YouTube';frame.allow='autoplay; encrypted-media';frame.referrerPolicy='strict-origin-when-cross-origin';
 const home=document.querySelector('.atlas')||document.querySelector('main');
 home.append(dock);
 const keys=document.createElement('div');keys.className='radioKeys';
 const themeKey=document.createElement('button'),pikaKey=document.createElement('button');
 themeKey.type=pikaKey.type='button';themeKey.textContent='♫ Theme';pikaKey.textContent='Pika!';
 keys.append(themeKey,pikaKey);dock.append(keys);
 let track='',off=false;try{off=sessionStorage.getItem('nico-sound-off')==='1'}catch{}
 function play(id){
   if(!navigator.onLine)return;
   if(!frame.isConnected)dock.append(frame);
   if(track===id){command('seekTo',[0,true]);command('playVideo');return}
   track=id;
   const args=new URLSearchParams({enablejsapi:'1',origin:location.origin,autoplay:'1',playsinline:'1',rel:'0'});
   if(id===theme){args.set('loop','1');args.set('playlist',id)}
   frame.title=id===cry?'Pikachu’s recorded call':'Pokémon: Indigo League opening theme';
   frame.src='https://www.youtube-nocookie.com/embed/'+id+'?'+args;
 }
 function command(name,args=[]){frame.contentWindow?.postMessage(JSON.stringify({event:'command',func:name,args}),'https://www.youtube-nocookie.com')}
 frame.addEventListener('load',()=>{
   frame.contentWindow?.postMessage(JSON.stringify({event:'listening',id:'nico-soundtrack'}),'https://www.youtube-nocookie.com');
   command('addEventListener',['onStateChange']);
 });
 window.addEventListener('message',event=>{
   if(event.source!==frame.contentWindow || !['https://www.youtube-nocookie.com','https://www.youtube.com'].includes(event.origin))return;
   let data;try{data=typeof event.data==='string'?JSON.parse(event.data):event.data}catch{return}
   if(data?.event==='onStateChange' && data.info===0 && track===cry && !off)play(theme);
 });
 function label(){button.textContent=off?'♫ Theme':'♫ On';button.setAttribute('aria-pressed',String(!off));button.setAttribute('aria-label',off?'Play Pokémon theme':'Mute Pokémon theme')}
 function wake(){if(!off&&navigator.onLine){if(!track)play(theme);else command('playVideo')}}
 window.playPikachuRecording=()=>{
   const scene=document.querySelector('#cosmoEncounter[open]');
   if(scene && dock.parentElement!==scene)scene.append(dock);
   play(cry);
 };
 const catchScene=document.getElementById('cosmoEncounter');
 catchScene?.addEventListener('close',()=>{if(dock.parentElement===catchScene){home.append(dock);if(!off)play(theme);else{frame.remove();track=''}}});
 themeKey.onclick=()=>{off=false;try{sessionStorage.setItem('nico-sound-off','0')}catch{}label();play(theme)};
 pikaKey.onclick=()=>play(cry);
 button.onclick=()=>{off=!off;try{sessionStorage.setItem('nico-sound-off',off?'1':'0')}catch{}label();if(off){command('pauseVideo');frame.remove();track=''}else play(theme)};
 // The original gift has a second radio in its header. Use the same embed there.
 const old=document.getElementById('music');if(old)old.hidden=true;
 document.addEventListener('pointerdown',wake,{once:true});document.addEventListener('keydown',wake,{once:true});
 window.addEventListener('pagehide',()=>command('pauseVideo'));label();if(!off)play(theme);
})();
