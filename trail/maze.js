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
 const buddy=document.getElementById('buddy'),count=document.getElementById('biscuits'),pika=buddy.querySelector('.mapPika');
 const history=[];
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
   const earlier=history.find(point=>Math.hypot(point.x-x,point.y-y)<3.8)||{x:x-3,y:y+1};
   pika.style.transform='translate('+((earlier.x-x)*terrain.clientWidth/100)+'px,'+((earlier.y-y)*terrain.clientHeight/100)+'px)';
   history.push({x,y});if(history.length>35)history.shift();
   let changed=false;
   for(const c of crumbs)if(!c.eaten&&Math.hypot(c.x-x,c.y-y)<1.65){c.eaten=true;collected++;changed=true}
   if(changed){try{sessionStorage.setItem('nico-biscuits',JSON.stringify(crumbs.flatMap((c,i)=>c.eaten?[i]:[])))}catch{}count.textContent=collected+' / '+crumbs.length+' biscuits';paint()}
 }
 function depart(){
   const next=queued&&adj[at][queued]!==undefined?queued:dir;
   if(!next||adj[at][next]===undefined){dir=null;return false}
   dir=next;if(queued===dir)queued=null;to=adj[at][dir];t=0;
   buddy.classList.toggle('west',dir==='left');return true;
 }
 function frame(now){
   anim=0;
   if(document.hidden||document.querySelector('dialog[open]')){prev=0;return}
   const delta=prev?Math.min((now-prev)/1000,.05):0;prev=now;
   if(to===null&&!depart()){prev=0;buddy.classList.remove('walking');return}
   const [ax,ay]=nodes[at],[bx,by]=nodes[to];t=Math.min(1,t+delta*20/Math.hypot(bx-ax,by-ay));
   x=ax+(bx-ax)*t;y=ay+(by-ay)*t;position();
   if(t===1){at=to;to=null;const stop={0:2,7:1,13:0}[at];if(stop!==undefined)select(stop)}
   anim=requestAnimationFrame(frame);
 }
 function walk(input){
   if(!directions.includes(input)||document.querySelector('dialog[open]'))return;
   if(!anim)prev=0;
   if(to!==null&&dir===reverse[input]){[at,to]=[to,at];t=1-t;dir=input;queued=null}
   else queued=input;
   buddy.classList.add('walking');if(!anim)anim=requestAnimationFrame(frame);
 }
 const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
 window.addEventListener('keydown',e=>{if(keys[e.key]&&!document.querySelector('dialog[open]')){e.preventDefault();walk(keys[e.key])}});
 document.querySelectorAll('[data-walk]').forEach(b=>b.onclick=()=>walk(b.dataset.walk));
 let touch;
 terrain.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;touch=[e.clientX,e.clientY];terrain.setPointerCapture(e.pointerId)});
 terrain.addEventListener('pointerup',e=>{if(!touch)return;const dx=e.clientX-touch[0],dy=e.clientY-touch[1];touch=null;if(Math.max(Math.abs(dx),Math.abs(dy))>14)walk(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up')});
 terrain.addEventListener('pointercancel',()=>touch=null);
 new ResizeObserver(paint).observe(terrain);position();paint();count.textContent=collected+' / '+crumbs.length+' biscuits';
})();
