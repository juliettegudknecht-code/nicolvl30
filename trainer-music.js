// Original looping trainer march. The first gesture unlocks audio on mobile browsers.
(() => {
 const button=document.getElementById('trainerSound');if(!button)return;
 const Context=window.AudioContext||window.webkitAudioContext;if(!Context){button.hidden=true;return}
 let ac,master,timer,beat=0,next=0,muted=false;
 try{muted=sessionStorage.getItem('nico-sound-off')==='1'}catch{}
 const melody=[76,0,79,81,83,81,79,76,74,0,78,79,81,78,74,71,72,76,79,84,83,79,76,72,74,78,81,86,83,81,78,74];
 const bass=[48,43,45,47];
 function note(midi,time,len,type,volume){
   const osc=ac.createOscillator(),gain=ac.createGain();osc.type=type;osc.frequency.value=440*2**((midi-69)/12);
   gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(volume,time+.012);gain.gain.exponentialRampToValueAtTime(.0001,time+len);
   osc.connect(gain);gain.connect(master);osc.start(time);osc.stop(time+len+.01);
 }
 function schedule(){
   if(!ac||ac.state!=='running'||muted||document.hidden)return;
   while(next<ac.currentTime+.18){
     const m=melody[beat%32];if(m)note(m,next,.14,'square',.095);
     if(beat%2===0)note(bass[Math.floor(beat/8)%4]+(beat%4===2?7:0),next,.21,'triangle',.32);
     next+=.188;beat++;
   }
 }
 function label(){button.textContent=muted?'♫ Off':'♫ On';button.setAttribute('aria-pressed',String(!muted));button.setAttribute('aria-label',muted?'Play trainer music':'Mute trainer music')}
 async function start(){
   if(muted||document.hidden)return;
   try{
     if(!ac){ac=new Context();master=ac.createGain();master.gain.value=.16;master.connect(ac.destination)}
     await ac.resume();if(ac.state!=='running'||muted||document.hidden)return;
     if(!timer){next=ac.currentTime+.025;schedule();timer=setInterval(schedule,90)}
   }catch{}
 }
 function pause(){clearInterval(timer);timer=null;if(ac?.state==='running')ac.suspend().catch(()=>{})}
 button.onclick=()=>{muted=!muted;try{sessionStorage.setItem('nico-sound-off',muted?'1':'0')}catch{}label();if(muted)pause();else start()};
 document.addEventListener('pointerdown',start);document.addEventListener('keydown',start);
 document.addEventListener('visibilitychange',()=>document.hidden?pause():start());window.addEventListener('pagehide',pause);
 label();start();
})();
