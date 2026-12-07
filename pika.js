// Keep each tiny clip locally available for taps in the installed game.
const voiceRoot=document.currentScript.src;
function characterVoice(file,volume){
  const url=new URL(file,voiceRoot);
  const audio=new Audio(url.href);
  audio.preload='auto';
  audio.volume=volume;
  let cached;
  fetch(url).then(response=>{
    if(!response.ok)throw Error('Voice unavailable');
    return response.blob();
  }).then(blob=>{cached=URL.createObjectURL(blob)}).catch(()=>{});
  return ()=>{
    if(cached && audio.src!==cached)audio.src=cached;
    audio.currentTime=0;
    return audio.play();
  };
}
const playPika=characterVoice('pika-cry.mp3',.8);
const playWoof=characterVoice('cosmo-woof.mp3?v=57',.62);

const catchVoices={
  Squirtle:characterVoice('squirtle-catch.mp3',.48),
  Charmander:characterVoice('charmander-catch.mp3',.48),
  Rayquaza:characterVoice('rayquaza-catch.mp3',.46),
  Cosmo:playWoof
};
function playCatchVoice(name){
  try{if(localStorage.getItem('birthday-bay-music')==='off')return}catch{}
  catchVoices[name]().catch(()=>{});
}
