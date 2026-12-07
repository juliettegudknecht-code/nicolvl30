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
 pod.querySelectorAll('canvas').forEach(draw);draw(by('manateePortrait'));
 let seen=false;try{seen=sessionStorage.getItem('nico-manatee')==='seen'}catch{}
 function update(){by('logManatee').textContent=seen?'Back to the bay':'Log sighting';if(seen)by('sightings').textContent='Mote · Nico’s manatee coworkers, mom and calf'}
 pod.onclick=()=>{update();dialog.showModal()};
 by('logManatee').onclick=()=>{seen=true;try{sessionStorage.setItem('nico-manatee','seen')}catch{}update();dialog.close()};update();
})();
