(() => {
 const rows=[
 '               kkkkkk','          kkkkkllllllkkk','       kkkllllllllllllllkk',
 '     kkllllwwwwwwwwlllllllk','  kkkllllwwwwwwwwwwwwllllllkk',
 ' kllllllwwwwwwwwwwwwwwwlllellk','klllllklllllllllllllllllllllsskk',
 ' klllk kllllllllllllllllllssssssk','  kkk   kkllllllllllllllllssspssk',
 '          kkklllllllkllllllssssk','             kkkllllkllllllkkkk',
 '                kkkllklllk','                   kllklk','                    kllk','                     kk'
 ];
 const colors={k:'#334c5a',l:'#829ca3',w:'#adc2bb',s:'#b3aaa0',e:'#152d39',p:'#697780'};
 function draw(canvas){
   const ctx=canvas.getContext('2d');rows.forEach((row,y)=>Array.from(row).forEach((v,x)=>{
     if(colors[v]){ctx.fillStyle=colors[v];ctx.fillRect(x,y+1,1,1)}
   }));
 }
 const by=id=>document.getElementById(id), pod=by('manatees'),dialog=by('manateeView');
 const revisit=by('revisitManatees'),action=by('logManatee');
 [...pod.querySelectorAll('canvas'),revisit.querySelector('canvas')].forEach(draw);
 let seen=false;
 try{seen=sessionStorage.getItem('nico-manatee')==='seen'}catch{}
 revisit.hidden=!seen;
 const spots=[...dialog.querySelectorAll('[data-animal]')];
 const note=by('manateeNote');
 for(const spot of spots){
   spot.onclick=()=>{
     spot.disabled=true;
     spot.textContent=spot.dataset.animal==='mother'?'Mom spotted ✓':'Calf spotted ✓';
     note.textContent=spot.dataset.animal==='mother'?'Mom glides past the grass. Look at that big paddle tail!':'A little whiskered nose comes up for air right beside mom.';
     const remaining=spots.find(button=>!button.disabled);
     if(remaining)note.textContent+=' Next, tap “'+remaining.textContent+'”.';
     if(spots.every(button=>button.disabled)){
       note.textContent+=' Got both! These are your coworkers now hehe ♡';
       if(!seen){
         seen=true;revisit.hidden=false;
         try{sessionStorage.setItem('nico-manatee','seen')}catch{}
         action.textContent='Back to the bay';
       }
       action.disabled=false;
       encounterPrint(by('sightingCard'),'Manatees',true,action);
     }
   };
 }
 function openSighting(fromDex){
   for(const spot of spots){
     spot.disabled=false;
     spot.textContent=spot.dataset.animal==='mother'?'Spot mom':'Spot calf';
   }
   note.textContent='Tap “Spot mom” and “Spot calf” to log the pair and earn their card.';
   action.disabled=!seen;
   action.textContent=fromDex?'Back to Field Dex':seen?'Back to the bay':'Spot both manatees';
   encounterPrint(by('sightingCard'),'Manatees');
   if(!dialog.open)dialog.showModal();
 }
 pod.onclick=()=>openSighting(false);
 revisit.onclick=()=>openSighting(true);
 action.onclick=()=>dialog.close();
})();
