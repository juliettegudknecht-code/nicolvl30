function pikaCall(output){
  if(output)output.textContent='Piiiiikaaaa!';
  if(!('speechSynthesis' in window))return;
  const cry=new SpeechSynthesisUtterance('Piiiiikaaaa!');cry.pitch=1.8;cry.rate=.85;cry.volume=.65;
  window.speechSynthesis.cancel();window.speechSynthesis.speak(cry);
}
