// Original tiny portraits drawn on the same pixel grid as the starter party.
(() => {
 const casts=[
   {name:'Naruto',x:18,y:43,charm:'Ramen charm',token:['          mm','         mm m','     w  mm mm','    w  mm mm','      mm mm','   yyyyffyy','  kfyyofyffyk',' kwwwwwwwwwwwk','  kmmmssmmmmk','   kwwwwwwwk','     kmmmk','    kkkkkkk'],line:'A ramen charm for the guy with the best pajamas. Juliette picked those out for you, huh?',rows:[
    '      y  y   y','    yyyyyyyyyyy','   yyyyyyyyyyyyy','   yyyyyyyyyyyy','   kkkkkkkkkkkkk','   kkmmmmmmmkkkk','   kkmmssmmmkkkk','    fffffffffff','   ffkiffffikfff','    fffffffffff','    sfsfffsfsff','     fffssffff','      fffffff','     kkoookkkk','    ookokkoooo','    oookkkoooo','    oookkkoooo','     kkkkkkkk']},
   {name:'Frieren',x:44,y:73,charm:'Staff charm',token:['        yyyy','       yy  yy','       y rr y','       yrrrry','       yyrryy','        yyyy','       yy','      ys','     ys','    ys','   ys','  ys',' ys','ss'],line:'So mine was the first story you two watched together? Here. I found this charm on the way to the shore.',rows:[
    '    hhhhhh','   hhwwwwhhhh','  hhwwwwwwwwhhh','  hwwwwwwwwwwwh',' hwwwwwffwwwwwhh',' hwfffffffwwwwwh','pfwfgffffgfwwwwfp',' pffffffffffwwfp','  phffffffffwhp','  rhhffssffwhhr','   hhhffffwhhh','  hwhhffffhhwh',' hwwhkmmmmkhwwh',' hwwhwmmmmwhwwh','  hwkwmwwmwkwh','    wwmwwmww','   wwwmwwmwww','    mmmmmmmm']}
 ];
 const palette={y:'#ffd650',k:'#262b40',m:'#bcc5cc',s:'#825951',f:'#ffce9b',i:'#6bc2ee',o:'#f18a3d',h:'#aaaab9',w:'#f0ebe1',p:'#f5c6a8',r:'#c63a51',g:'#469981'};
 const owned=charms;
 const by=id=>document.getElementById(id),dialog=by('cameo');let who;
 function portrait(canvas,cast){
   const ctx=canvas.getContext('2d');ctx.clearRect(0,0,20,20);
   cast.rows.forEach((row,y)=>Array.from(row).forEach((cell,x)=>{if(palette[cell]){ctx.fillStyle=palette[cell];ctx.fillRect(x+1,y+1,1,1)}}));
 }
 function list(){
   const box=by('charms');box.replaceChildren();
   for(const cast of casts.filter(c=>owned.has(c.name))){
     const row=document.createElement('div');row.className='entry';const face=document.createElement('canvas');face.width=face.height=20;face.className='specimen';row.dataset.charm=cast.name;portrait(face,{rows:cast.token});
     const name=document.createElement('strong');name.textContent=cast.charm;row.append(face,name);box.append(row);
   }
 }
 for(const cast of casts){
   const btn=document.createElement('button');btn.className='cameoPin';btn.style.left=cast.x+'%';btn.style.top=cast.y+'%';btn.setAttribute('aria-label','Talk to '+cast.name);btn.title=cast.name;btn.dataset.cameo=cast.name;
   const face=document.createElement('canvas');face.width=face.height=20;portrait(face,cast);btn.append(face);by('cameos').append(btn);
   btn.onclick=()=>{if(!owned.has(cast.name)&&currentNote().key!==cast.name){showQuestHelp();return}who=cast;dialog.dataset.guest=cast.name;portrait(by('charmPreview'),{rows:cast.token});portrait(by('cameoFace'),cast);by('cameoName').textContent=cast.name;by('cameoText').textContent=cast.line;by('takeCharm').textContent=owned.has(cast.name)?'Back to the trail':'Take '+cast.charm.toLowerCase()+' & unfold note';dialog.showModal()};
 }
 by('takeCharm').onclick=()=>{const first=!owned.has(who.name);owned.add(who.name);try{sessionStorage.setItem('nico-charms',JSON.stringify([...owned]))}catch{}list();dialog.close();surpriseProgress();if(first)showNote()};
 list();
})();
