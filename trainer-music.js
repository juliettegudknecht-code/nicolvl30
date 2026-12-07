// One audio controller belongs to the map for the whole birthday trail.
(()=>{
  const button=document.getElementById('trainerSound');
  if(!button)return;
  const dock=document.createElement('div');
  dock.className='themeAudio';dock.setAttribute('aria-label','Pokémon Theme soundtrack');
  const mount=document.createElement('div');dock.append(mount);
  document.querySelector('.trailDock').append(dock);
  let controller,ready=false,wanted=true,playing=false,started=false,lastAttempt=-Infinity,loading=false;
  let lastPosition=0,lastDuration=0,loopPending=false;
  function label(){
    button.textContent=playing?'♫ Pause':'♫ Theme';
    button.setAttribute('aria-label',playing?'Pause Pokémon Theme':'Play Pokémon Theme');
    button.setAttribute('aria-pressed',String(playing));
  }
  function start(force=false){
    if(!ready||!wanted||document.hidden||!navigator.onLine||playing)return;
    if(!force&&performance.now()-lastAttempt<650)return;
    lastAttempt=performance.now();if(started)controller.resume();else controller.play();
  }
  function load(){
    if(loading||!navigator.onLine)return;
    loading=true;dock.hidden=false;
    window.onSpotifyIframeApiReady=api=>{
      api.createController(mount,{uri:'spotify:track:3mNH9BXFcNElEFbgKqmq1J',width:'100%',height:80},player=>{
        controller=player;
        player.addListener('ready',()=>{ready=true;start(true)});
        player.addListener('playback_started',()=>{playing=true;started=true;label()});
        player.addListener('playback_update',event=>{
          const data=event.data;
          if(!data)return;
          const ended=data.duration>0 && (data.position>=data.duration || (data.isPaused && data.position===0 && lastDuration===data.duration && lastPosition>=lastDuration-1200));
          lastPosition=data.position;lastDuration=data.duration;
          if(data.position>0 && data.position<data.duration-1500)loopPending=false;
          if(ended && wanted && !document.hidden && !loopPending){
            loopPending=true;controller.restart();return;
          }
          if(playing && data.isPaused && document.activeElement?.closest('.themeAudio') && !ended)wanted=false;
          playing=!data.isPaused&&!data.isBuffering;
          if(playing){started=true;wanted=true}
          label();
        });
      });
    };
    const api=document.createElement('script');api.async=true;api.src='https://open.spotify.com/embed/iframe-api/v1';
    api.onerror=()=>{loading=false;api.remove();dock.hidden=true};
    document.head.append(api);
  }
  // A fresh tap or key can release the autoplay restriction without leaving the game.
  function firstGesture(event){
    if(!event.isTrusted||!wanted||playing||event.target.closest?.('#trainerSound'))return;
    if(event.target.closest?.('#buddy,#trailPika')){
      const cry=document.getElementById('pikaCry');
      if(cry)cry.addEventListener('ended',()=>start(),{once:true});
      return;
    }
    if(!loading)load();
    start(true);
  }
  document.addEventListener('click',firstGesture,true);
  document.addEventListener('keydown',firstGesture,true);
  button.onclick=()=>{
    if(playing){wanted=false;controller.pause();playing=false;label();return}
    wanted=true;
    if(!navigator.onLine){button.textContent='♫ Offline';return}
    if(!loading)load();
    start(true);
    if(!ready)dock.scrollIntoView({block:'nearest'});
  };
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(playing)controller.pause()}
    else if(wanted)start(true);
  });
  window.addEventListener('pagehide',()=>controller?.pause());
  window.addEventListener('online',()=>{load();start(true)});
  dock.hidden=!navigator.onLine;label();load();
})();
