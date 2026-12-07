// A local audio element keeps the cry inside the tap gesture on standalone Safari.
const pikaCry=document.createElement('audio');
const cryUrl=new URL('./pika-cry.mp3',document.currentScript.src);
pikaCry.id='pikaCry';pikaCry.preload='auto';pikaCry.src=cryUrl.href;
document.body.append(pikaCry);
// A complete, tiny MP3 also works when offline players request byte ranges.
let localCry;
fetch(cryUrl).then(response=>{
  if(!response.ok)throw Error('Cry unavailable');
  return response.blob();
}).then(blob=>{
  localCry=URL.createObjectURL(blob);
  if(pikaCry.paused){pikaCry.src=localCry;pikaCry.load()}
}).catch(()=>{});
function pikaCall(output){
  output.textContent='Piiiiikaaaa!';
  if(localCry && pikaCry.src!==localCry)pikaCry.src=localCry;
  if(pikaCry.currentTime>0)pikaCry.currentTime=0;
  pikaCry.play().catch(()=>{output.textContent='Tap Pikachu again for sound.'});
}
