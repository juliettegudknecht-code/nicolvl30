function pikaCall(output){
  if(output)output.textContent='Piikkkaaa!';
  if(output && navigator.onLine){
    let player=document.getElementById('pikaPlayer');
    if(!player){
      player=document.createElement('dialog');player.id='pikaPlayer';player.setAttribute('aria-label','Pikachu’s call');
      player.innerHTML='<button class="close" aria-label="Close Pikachu clip">×</button><section><h2>Piikkkaaa!</h2><iframe title="Pikachu sound effect on YouTube" width="320" height="200" allow="autoplay; encrypted-media" referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="https://www.youtube.com/watch?v=gF1FJRM8Wck" target="_blank" rel="noopener noreferrer">Hear it on YouTube ↗</a></section>';
      document.body.append(player);
      player.querySelector('button').onclick=()=>player.close();
      player.addEventListener('close',()=>player.querySelector('iframe').removeAttribute('src'));
    }
    player.showModal();player.querySelector('iframe').src='https://www.youtube-nocookie.com/embed/gF1FJRM8Wck?autoplay=1&playsinline=1';
    return;
  }
  if(!('speechSynthesis' in window))return;
  const cry=new SpeechSynthesisUtterance('Piiiiikaaaa!');cry.pitch=1.8;cry.rate=.85;cry.volume=.65;
  window.speechSynthesis.cancel();window.speechSynthesis.speak(cry);
}
