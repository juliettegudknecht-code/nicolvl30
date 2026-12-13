// Each edge is a walkable lane. Turns take effect at junctions, reversals immediately.
(() => {
 const terrain=document.querySelector('.terrain'), canvas=document.getElementById('paths'), ctx=canvas.getContext('2d');
 const nodes=[[20,81],[33,81],[49,81],[20,65],[33,65],[49,65],[67,65],[33,51],[49,51],[67,51],[79,51],[49,37],[67,37],[79,37],[33,37]];
 const links=[[0,1],[1,2],[0,3],[3,4],[1,4],[4,5],[2,5],[5,6],[4,7],[5,8],[6,9],[7,8],[8,9],[9,10],[8,11],[9,12],[10,13],[11,12],[12,13],[7,14],[14,11]];
 const adj=nodes.map(()=>({})),directions=['left','right','up','down'],reverse={up:'down',down:'up',left:'right',right:'left'};
 const crumbs=[];
 for(const [a,b] of links){
   const [x,y]=nodes[a],[xx,yy]=nodes[b];const dir=xx>x?'right':xx<x?'left':yy>y?'down':'up';
   adj[a][dir]=b;adj[b][reverse[dir]]=a;
   const count=Math.max(1,Math.round(Math.hypot(xx-x,yy-y)/4));
   for(let n=0;n<count;n++){const f=(n+.5)/count;crumbs.push({x:x+(xx-x)*f,y:y+(yy-y)*f,eaten:false})}
 }
 let collected=0,at=8,to=null,t=0,dir=null,queued=null,prev=0,anim=0,x=nodes[at][0],y=nodes[at][1];
 const buddy=document.getElementById('buddy'),count=document.getElementById('biscuits'),pika=document.getElementById('trailPika');
 let heading='right';
 let route=null,requestedStop=null,paused=false;
 const stopNodes=[13,7,3];
 try{
   const saved=JSON.parse(sessionStorage.getItem('nico-biscuits')||'[]');
   if(Array.isArray(saved))for(const index of new Set(saved)){if(crumbs[index]){crumbs[index].eaten=true;collected++}}
 }catch{}

 function paint(){
   const rect=terrain.getBoundingClientRect(),ratio=Math.min(devicePixelRatio||1,2);
   canvas.width=Math.round(rect.width*ratio);canvas.height=Math.round(rect.height*ratio);
   const W=canvas.width/100,H=canvas.height/100;ctx.lineCap='round';ctx.lineJoin='round';
   ctx.beginPath();for(const [a,b] of links){ctx.moveTo(nodes[a][0]*W,nodes[a][1]*H);ctx.lineTo(nodes[b][0]*W,nodes[b][1]*H)}
   ctx.strokeStyle='#142131a6';ctx.lineWidth=8*ratio;ctx.stroke();
   ctx.strokeStyle='#f3d4986b';ctx.lineWidth=ratio;ctx.stroke();
   for(const c of crumbs)if(!c.eaten){ctx.beginPath();ctx.arc(c.x*W,c.y*H,2.2*ratio,0,Math.PI*2);ctx.fillStyle='#ffe3a0';ctx.fill()}
 }
 function position(){
   buddy.style.left=x+'%';buddy.style.top=y+'%';
   pika.style.left='min(calc('+x+'% + 60px), calc(100% - 20px))';
   pika.style.top='calc('+y+'% + 6px)';
   let changed=false;
   for(const c of crumbs)if(!c.eaten&&Math.hypot(c.x-x,c.y-y)<1.65){c.eaten=true;collected++;changed=true}
   if(changed){try{sessionStorage.setItem('nico-biscuits',JSON.stringify(crumbs.flatMap((c,i)=>c.eaten?[i]:[])))}catch{}count.textContent=collected+(collected===1?' treat':' treats');paint()}
 }
 function depart(){
   if(route && !route.length){route=null;dir=null;return false}
   const next=route ? route.shift() : (queued && adj[at][queued]!==undefined ? queued : dir);
   if(!next||adj[at][next]===undefined){dir=null;return false}
   dir=next;if(queued===dir)queued=null;to=adj[at][dir];t=0;
   heading=dir;buddy.classList.toggle('west',heading==='left');return true;
 }
 function frame(now){
   anim=0;
   if(document.hidden||document.querySelector('dialog[open]')){
     paused=true;prev=0;buddy.classList.remove('walking');return;
   }
   paused=false;
   const delta=prev?Math.min((now-prev)/1000,.05):0;prev=now;
   if(to===null&&!depart()){prev=0;buddy.classList.remove('walking');return}
   buddy.classList.add('walking');
   const [ax,ay]=nodes[at],[bx,by]=nodes[to];t=Math.min(1,t+delta*20/Math.hypot(bx-ax,by-ay));
   x=ax+(bx-ax)*t;y=ay+(by-ay)*t;position();
   if(t===1){
     at=to;to=null;
     const stop=stopNodes.indexOf(at);
     if(stop>=0 && (requestedStop===stop || (requestedStop===null && currentNote().key===stops[stop].name))){
       route=null;dir=null;queued=null;requestedStop=null;prev=0;buddy.classList.remove('walking');
       startEncounter(stop);return;
     }
   }
   anim=requestAnimationFrame(frame);
 }
 function walk(input){
   if(!directions.includes(input)||document.querySelector('dialog[open]'))return;
   route=null;requestedStop=null;
   if(!anim)prev=0;
   if(to!==null&&dir===reverse[input]){[at,to]=[to,at];t=1-t;dir=input;heading=input;buddy.classList.toggle('west',heading==='left');queued=null}
   else queued=input;
   if(!anim)anim=requestAnimationFrame(frame);
 }
 // Continue the pending lane or destination after the last overlay closes.
 function resumeWalk(){
   if(paused&&!anim&&!document.hidden&&!document.querySelector('dialog[open]')){
     prev=0;anim=requestAnimationFrame(frame);
   }
 }
 document.addEventListener('close',resumeWalk,true);
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden&&anim){
     cancelAnimationFrame(anim);anim=0;prev=0;paused=true;buddy.classList.remove('walking');
   }else resumeWalk();
 });
 const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
 window.addEventListener('keydown',e=>{if(keys[e.key]&&!terrain.closest('[inert]')&&!document.querySelector('dialog[open]')){e.preventDefault();walk(keys[e.key])}});
 const pad=document.getElementById('pad'),padToggle=document.getElementById('padToggle');
 padToggle.onclick=()=>{pad.hidden=!pad.hidden;padToggle.setAttribute('aria-expanded',String(!pad.hidden))};
 document.querySelectorAll('[data-walk]').forEach(b=>b.onclick=()=>walk(b.dataset.walk));
 function walkTo(clientX,clientY){
   const rect=terrain.getBoundingClientRect();
   const distance=([nx,ny])=>Math.hypot(rect.left+nx*rect.width/100-clientX,rect.top+ny*rect.height/100-clientY);
   const destination=nodes.reduce((best,node,i)=>distance(node)<distance(nodes[best])?i:best,0);
   requestedStop=null;routeTo(destination);
 }
 terrain.addEventListener('walk-to-encounter',event=>{
   requestedStop=event.detail;
   if(to===null && at===stopNodes[requestedStop]){
     const stop=requestedStop;requestedStop=null;startEncounter(stop);return;
   }
   routeTo(stopNodes[requestedStop]);
 });
 function routeTo(destination){
   const start=to===null?at:to;
   const paths=new Map([[start,[]]]),frontier=[start];
   for(const node of frontier){
     if(node===destination)break;
     for(const [turn,neighbor] of Object.entries(adj[node])){
       if(paths.has(neighbor))continue;
       paths.set(neighbor,[...paths.get(node),turn]);frontier.push(neighbor);
     }
   }
   route=paths.get(destination);queued=null;
   if(!anim){prev=0;anim=requestAnimationFrame(frame)}
 }
 let touch=null,swipedButton=null;
 terrain.addEventListener('pointerdown',e=>{
   swipedButton=null;
   const button=e.target.closest('button');
   if(!e.isPrimary || e.button!==0 || (button && button!==buddy && button!==pika))return;
   touch={id:e.pointerId,x:e.clientX,y:e.clientY,button};
   (button||terrain).setPointerCapture(e.pointerId);
 });
 terrain.addEventListener('pointerup',e=>{
   if(!touch || e.pointerId!==touch.id)return;
   const {x,y,button}=touch;touch=null;
   const dx=e.clientX-x,dy=e.clientY-y;
   if(Math.max(Math.abs(dx),Math.abs(dy))>14){
     swipedButton=button;walk(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');
   }else if(!button)walkTo(e.clientX,e.clientY);
 });
 terrain.addEventListener('click',e=>{if(swipedButton?.contains(e.target)){e.stopPropagation();swipedButton=null}},true);
 terrain.addEventListener('pointercancel',()=>{touch=null});
 new ResizeObserver(()=>{paint();position()}).observe(terrain);position();paint();count.textContent=collected+(collected===1?' treat':' treats');
})();
