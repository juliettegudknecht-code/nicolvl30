// The official album track and the optional Pikachu clip stay outside the map.
(() => {
 const button=document.getElementById('trainerSound');if(!button)return;
 const legacy=document.getElementById('music');if(legacy)legacy.hidden=true;
 const dock=document.createElement('section');
 dock.className='soundStrip';dock.hidden=true;dock.setAttribute('aria-label','Game audio');
 const close=document.createElement('button');close.type='button';close.textContent='Close sound';
 const frame=document.createElement('iframe');
 frame.allow='autoplay; encrypted-media';frame.referrerPolicy='strict-origin-when-cross-origin';
 const home=document.querySelector('main');home.append(dock);
 let playing='';
 function stop(){
   frame.remove();frame.removeAttribute('src');dock.hidden=true;playing='';
   button.setAttribute('aria-expanded','false');home.append(dock);
 }
 function play(kind){
   const scene=document.querySelector('#cosmoEncounter[open]');
   (scene||home).append(dock);dock.hidden=false;dock.replaceChildren(close);
   if(!navigator.onLine){dock.append('Audio needs an internet connection.');return}
   playing=kind;frame.title=kind==='theme'?'Pokémon Theme · audio track':'Pikachu’s recorded call';
   frame.src=kind==='theme'?'https://open.spotify.com/embed/track/3mNH9BXFcNElEFbgKqmq1J':'https://www.youtube-nocookie.com/embed/gF1FJRM8Wck?autoplay=1&playsinline=1&rel=0';
   frame.height=kind==='theme'?'80':'200';dock.append(frame);
   button.setAttribute('aria-expanded','true');
 }
 close.onclick=stop;button.textContent='♫ Theme';button.setAttribute('aria-label','Pokémon theme audio');button.setAttribute('aria-expanded','false');
 button.onclick=()=>{if(playing==='theme'&&!dock.hidden)stop();else{play('theme');dock.scrollIntoView({block:'nearest'})}};
 window.playPikachuRecording=()=>play('pika');
 document.getElementById('cosmoEncounter')?.addEventListener('close',stop);
 window.addEventListener('pagehide',stop);
})();
