// Draw the island in map coordinates so landmarks and controls scale together.
(() => {
  const ctx = document.querySelector('#map').getContext('2d');
  ctx.scale(2, 2);
  let seed = 30;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  function path(shape, fill, stroke, width=1) {
    const p = new Path2D(shape);
    if (fill) {ctx.fillStyle=fill;ctx.fill(p)}
    if (stroke) {ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke(p)}
  }
  function oval(x,y,rx,ry,color) {
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
  }
  const sea=ctx.createLinearGradient(0,0,400,410);
  sea.addColorStop(0,'#2a5262');sea.addColorStop(.5,'#17384e');sea.addColorStop(1,'#11263c');
  ctx.fillStyle=sea;ctx.fillRect(0,0,460,410);
  for(let i=0;i<350;i++){
    const x=rand()*460,y=rand()*410;
    path('M'+x+' '+y+' q4 2 9 -1',null,'#7edfe449');
  }
  const island='M-25 108 Q33 82 86 91 T187 86 Q232 65 266 84 Q279 100 314 104 Q352 107 354 125 Q344 147 314 149 Q291 151 303 170 Q320 189 309 209 Q296 230 314 242 Q337 258 311 279 Q279 297 254 291 Q218 285 206 307 Q193 336 158 344 Q122 346 106 363 Q79 390 42 386 Q6 383 -25 405 Z';
  ctx.lineJoin='round';
  path(island,'#25494a','#3c929a',22);path(island,'#284d49','#688c77',11);path(island,'#284d49','#426c5f',3);
  ctx.save();ctx.clip(new Path2D(island));
  for(let i=0;i<850;i++)oval(rand()*360,85+rand()*310,1+rand()*1.8,1,'#82aa8244');
  const road='M-10 341 Q42 310 90 320 T173 293 Q194 267 175 245 T171 202 Q198 162 244 172 T297 142 Q304 122 335 124';
  path(road,null,'#42696d',14);path(road,null,'#86a098',11);
  path('M-15 151 Q47 147 84 169 T171 202 M84 169 Q74 220 93 252 T90 320 M175 245 Q226 227 258 250 T315 255',null,'#597b73',6);
  function tree(x,y){
    oval(x+2,y,6,2,'#183a3f');path('M'+x+' '+y+'v-8',null,'#30504b',1.8);
    oval(x,y-9,5.2,7,'#245748');oval(x-1.4,y-11,3.4,4.3,'#387060');
  }
  for(const [cx,cy] of [[25,115],[103,120],[130,241],[39,273],[223,111],[232,275],[47,352],[275,200]]){
    for(let i=0;i<18;i++)tree(cx+(rand()-.5)*40,cy+(rand()-.5)*22);
  }
  function house(x,y,c){
    ctx.save();ctx.translate(x,y);
    path('M0 0l10 -5 10 5v8l-10 5 -10 -5z','#79908a','#344f56');
    path('M-2 0l8 -9 10 -4 7 10 -12 6z',c,'#3c5358');
    path('M12 8v-4l4 -2v4z','#ffd487');ctx.shadowColor='#ffd381';ctx.shadowBlur=5;oval(4,5,1.3,1.4,'#ffdb8b');ctx.shadowBlur=0;ctx.restore();
  }
  for(const [x,y] of [[32,174],[52,183],[14,196],[39,208],[111,276],[132,280],[212,197],[235,202],[254,193],[203,129],[181,137]])house(x,y,rand()>.5?'#a96f68':'#557c89');
  ctx.restore();
  path('M299 145l56 25 8 -9',null,'#4c635e',8);path('M299 144l56 25 8 -9',null,'#a09878',5);
  for(const [x,y] of [[373,212],[347,312],[399,144]]){
    ctx.save();ctx.translate(x,y);path('M-7 0h15l-4 4h-8z','#548189');path('M0 -13v12h-7z','#b0ccbf');ctx.restore();
  }
  for(const [x,y] of [[314,152],[325,157],[336,162],[347,167],[201,157],[105,318],[166,215]]){
    ctx.shadowColor='#ffd387';ctx.shadowBlur=9;oval(x,y,1.5,1.5,'#ffdc98');ctx.shadowBlur=0;
  }
  ctx.save();ctx.translate(363,276);ctx.rotate(-.32);ctx.font='italic 15px Georgia';ctx.fillStyle='#85b9bd';ctx.fillText('Birthday Bay',-35,0);ctx.restore();
})();
