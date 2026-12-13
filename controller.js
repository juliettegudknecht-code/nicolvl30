// Standard Xbox-style mapping. Poll on animation frames because browsers expose button state.
(() => {
 if(!navigator.getGamepads)return;
 const by=id=>document.getElementById(id);
 let lastButtons=[],lastDir=null,connected=false,browsing=false,frameId;
 const onMap=!!by('paths');
 function controls(root){
   return [...root.querySelectorAll('button:not(:disabled),a[href],input[type="radio"]')].filter(el=>el.getClientRects().length);
 }
 function focusStep(root,direction){
   const options=controls(root);if(!options.length)return;
   const i=options.indexOf(document.activeElement);
   options[(i+direction+options.length)%options.length].focus();browsing=true;
 }
 function runButton(index,dlg){
   const welcome=by('bayWelcome');
   if(welcome&&!dlg){
     if(index===4||index===5)focusStep(welcome,index===5?1:-1);
     if(index===0)(welcome.contains(document.activeElement)?document.activeElement:by('enterBay')).click();
     return;
   }
   if(index===1){if(dlg&&!onMap&&['card','cosmoEncounter'].includes(dlg.id))parent.postMessage('nico-return-map',location.origin);else if(dlg)dlg.close();else if(!onMap){if(parent!==window)parent.postMessage('nico-return-map',location.origin);else location.assign('./trail/')}browsing=false;return}
   if(index===4||index===5){focusStep(dlg||document,index===5?1:-1);return}
   if(onMap&&!dlg){
     if(index===2){by('openLog').click();browsing=false;return}
     if(index===3){by('envelope').click();browsing=false;return}
     if(index===9){document.querySelector('.gift').click();return}
   }
   if(index!==0)return;
   if(browsing&&document.activeElement?.matches('button,a,input[type="radio"]')){document.activeElement.click();browsing=false;return}
   if(dlg){const options=controls(dlg);(options.find(b=>b.matches('.primary,.tossBiscuit'))||options[0])?.click();return}
   if(onMap){by('nextClue').click();return}
   controls(document)[0]?.click();
 }
 function poll(){
   frameId=requestAnimationFrame(poll);
   if(document.hidden)return;
   let pads;try{pads=navigator.getGamepads()}catch{return}
   const pad=Array.from(pads).find(p=>p?.connected&&p.mapping==='standard');
   if(!pad){connected=false;lastButtons=[];lastDir=null;return}
   const pressed=pad.buttons.map(b=>b.pressed);
   if(!connected){connected=true;document.documentElement.classList.add('with-controller');lastButtons=pressed;return}
   const dlg=document.activeElement?.closest('dialog[open]') || document.querySelector('dialog[open]');
   if(dlg?.id==='packScene'){lastButtons=pressed;lastDir=null;return}
   const dx=Number(pressed[15])-Number(pressed[14])||pad.axes[0]||0,dy=Number(pressed[13])-Number(pressed[12])||pad.axes[1]||0;
   const dir=Math.max(Math.abs(dx),Math.abs(dy))<.5?null:Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up');
   if(dir&&dir!==lastDir){
     if(by('bayWelcome')&&!dlg)focusStep(by('bayWelcome'),dir==='down'||dir==='right'?1:-1);
     else if(onMap&&!dlg){browsing=false;document.querySelector('[data-walk="'+dir+'"]')?.click()}
     else if(dlg?.id==='paperLetter'&&(dir==='up'||dir==='down'))dlg.scrollBy(0,dir==='down'?160:-160);
     else focusStep(dlg||document,dir==='down'||dir==='right'?1:-1);
   }
   lastDir=dir;
   for(const index of [0,1,2,3,4,5,9])if(pressed[index]&&!lastButtons[index])runButton(index,dlg);
   lastButtons=pressed;
 }
 // Stop polling in a frozen history entry and resume after a browser Back return.
 window.addEventListener('pagehide',()=>cancelAnimationFrame(frameId));window.addEventListener('pageshow',e=>{if(e.persisted)frameId=requestAnimationFrame(poll)});
 frameId=requestAnimationFrame(poll);
})();
