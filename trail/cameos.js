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
     const row=document.createElement('button');row.className='entry';row.setAttribute('aria-label','Replay '+cast.name+'’s comic');row.onclick=()=>openComic(cast);const face=document.createElement('canvas');face.width=face.height=20;face.className='specimen';row.dataset.charm=cast.name;portrait(face,{rows:cast.token});
     const name=document.createElement('strong');name.textContent=cast.charm;row.append(face,name);box.append(row);
   }
 }
 const comics={
   Naruto:{
     place:'Birthday Bay · Lantern ramen stand',art:[0,1],
     alt:['Naruto holds out a steaming bowl at a lantern-lit ramen stand.','Naruto lifts a tangle of noodles with his chopsticks.'],
     intro:'Juliette mentioned the Naruto pajamas. Good choice. What kind of ramen are we making?',
     paths:[
       {name:'Make spicy miso',line:'The broth’s bubbling over! Quick, help me finish the birthday bowl.',moves:['Stir the miso','Lift the noodles','Add chili oil'],effect:'SIZZLE!',end:'Now THAT’S a bowl of ramen! Here, a little one for the road.'},
       {name:'Make shoyu ramen',line:'Two bowls of shoyu coming up! Give me a hand at the counter.',moves:['Pour the broth','Divide the noodles','Top with egg'],effect:'SLURP!',end:'One for you, one for Juliette. And one tiny ramen charm for your bag!'}
     ]
   },
   Frieren:{
     place:'Birthday Bay · Moonflower shore',art:[2,3],
     alt:['Frieren carries her staff along a moonlit shore.','Frieren’s spell lights up a meadow of blue flowers beside the ocean.'],
     intro:'The first show you watched together was mine? Then help me choose a spell worth remembering.',
     paths:[
       {name:'Wake the moonflowers',line:'These flowers only open under moonlight. Let’s give them a little more.',moves:['Gather moonlight','Trace a crescent','Touch the petals'],effect:'BLOOM!',end:'There. They’ll stay open long enough for the two of you to see them together.'},
       {name:'Light the way home',line:'The path disappears when the tide comes in. Shall we leave a light for the walk back?',moves:['Find a star','Trace its light','Raise the staff'],effect:'SHIMMER!',end:'See that light on the water? Follow it home. You can keep the little staff.'}
     ]
   }
 };
 const choices=by('comicChoices'),take=by('takeCharm');
 function buttons(labels,select){
   choices.replaceChildren();
   for(const label of labels){
     const button=document.createElement('button');
     button.textContent=label;button.onclick=()=>select(label,button);choices.append(button);
   }
 }
 function panel(index,effect){
   const comic=comics[who.name];
   by('comicArt').src='comic-'+comic.art[index]+'.webp';
   by('comicArt').alt=comic.alt[index];
   by('comicEffect').textContent=effect;
 }
 function playPath(path){
   panel(1,path.effect);
   let step=0;
   function markNext(){
     for(const button of choices.children){
       const next=button.textContent===path.moves[step];
       button.toggleAttribute('data-next',next);
       if(next)button.focus();
     }
   }
   by('cameoText').textContent=path.line+' First: '+path.moves[0]+'.';
   buttons([path.moves[2],path.moves[0],path.moves[1]],(move,button)=>{
     if(move!==path.moves[step]){
       by('cameoText').textContent='Almost! Next: '+path.moves[step]+'.';return;
     }
     button.disabled=true;step++;
     if(step<path.moves.length){
       by('cameoText').textContent=move+' ✓  Next: '+path.moves[step]+'.';
       markNext();return;
     }
     by('cameoText').textContent=path.end;
     choices.replaceChildren();
     take.hidden=false;
     take.textContent=owned.has(who.name)?'Finish comic':'Take '+who.charm.toLowerCase()+' & unfold note';
     take.focus();
     encounterPrint(by('comicCard'),who.name,true,take);
   });
   markNext();
 }
 function openComic(cast){
   who=cast;dialog.dataset.guest=cast.name;
   const comic=comics[cast.name];
   by('comicPlace').textContent=comic.place;
   by('cameoName').textContent=cast.name;
   by('cameoText').textContent=comic.intro;
   take.hidden=true;panel(0,'');
   buttons(comic.paths.map(path=>path.name),name=>playPath(comic.paths.find(path=>path.name===name)));
   for(const bar of dialog.querySelectorAll('.comicMusic'))bar.hidden=bar.dataset.theme!==cast.name;
   encounterPrint(by('comicCard'),cast.name);
   dialog.showModal();dialog.scrollTop=0;
   window.comicMusic?.[cast.name]?.(true);
 }
 for(const cast of casts){
   const btn=document.createElement('button');btn.className='cameoPin';btn.style.left=cast.x+'%';btn.style.top=cast.y+'%';btn.setAttribute('aria-label','Talk to '+cast.name);btn.title=cast.name;btn.dataset.cameo=cast.name;
   const face=document.createElement('canvas');face.width=face.height=20;portrait(face,cast);btn.append(face);by('cameos').append(btn);
   btn.onclick=()=>{if(!owned.has(cast.name)&&currentNote().key!==cast.name){showQuestHelp();return}openComic(cast)};
 }
 by('takeCharm').onclick=()=>{const first=!owned.has(who.name);owned.add(who.name);try{sessionStorage.setItem('nico-charms',JSON.stringify([...owned]))}catch{}list();dialog.close();surpriseProgress();if(first)showNote()};
 dialog.addEventListener('close',()=>{if(!dialog.open)window.comicMusic?.[who.name]?.(false)});
 list();
})();
