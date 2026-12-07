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
 [...pod.querySelectorAll('canvas'),by('manateePortrait'),by('manateeCalf'),revisit.querySelector('canvas')].forEach(draw);
 let seen=false;
 try{seen=sessionStorage.getItem('nico-manatee')==='seen'}catch{}
 revisit.hidden=!seen;
 function openSighting(fromDex){
   action.textContent=fromDex?'Back to Field Dex':seen?'Back to the bay':'Log sighting';
   if(!dialog.open)dialog.showModal();
 }
 pod.onclick=()=>openSighting(false);
 revisit.onclick=()=>openSighting(true);
 action.onclick=()=>{
   if(!seen){
     seen=true;revisit.hidden=false;
     try{sessionStorage.setItem('nico-manatee','seen')}catch{}
   }
   dialog.close();
 };
})();
