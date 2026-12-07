// Little flourishes on the map: tap hearts, Cosmo's paw prints and a shooting star.
(() => {
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const terrain=document.querySelector('.terrain'),buddy=document.getElementById('buddy');
 const busy=()=>document.hidden||!!document.querySelector('dialog[open]')||document.querySelector('main').inert;
 function drop(className,text,left,top){
   const bit=document.createElement('i');
   bit.className='cutesy '+className;bit.textContent=text;bit.setAttribute('aria-hidden','true');
   bit.style.left=left;bit.style.top=top;
   bit.addEventListener('animationend',()=>bit.remove());
   terrain.append(bit);return bit;
 }
 function burst(target,marks){
   const box=terrain.getBoundingClientRect(),from=target.getBoundingClientRect();
   marks.forEach((mark,n)=>{
     const bit=drop('tapHeart',mark,(from.left+from.width/2-box.left)+'px',(from.top+from.height*.25-box.top)+'px');
     bit.style.setProperty('--drift',(n-(marks.length-1)/2)*20+'px');
     bit.style.animationDelay=n*90+'ms';
   });
   const art=target.querySelector('img');
   if(art){art.classList.remove('tapHop');void art.offsetWidth;art.classList.add('tapHop')}
 }
 const taps=[['buddy',['♥','♥','♥']],['trailPika',['✦','♥','✦']],['talk',['♡','♥','♡']]];
 for(const [id,marks] of taps)document.getElementById(id).addEventListener('click',event=>burst(event.currentTarget,marks));

 let side=1;
 setInterval(()=>{
   if(busy()||!buddy.classList.contains('walking'))return;
   side=-side;
   drop('pawPrint','🐾',buddy.style.left,buddy.style.top).style.setProperty('--side',side*5+'px');
 },280);

 function shootingStar(){
   if(!busy()){
     const star=drop('shootingStar','',76+Math.random()*16+'%',1+Math.random()*5+'%');
     star.style.setProperty('--tilt',14+Math.random()*10+'deg');
   }
   setTimeout(shootingStar,14000+Math.random()*14000);
 }
 setTimeout(shootingStar,6000);
})();
