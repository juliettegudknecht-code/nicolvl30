// A visit starts on an external entry or reload. Internal game screens share that visit.
(() => {
 const root=new URL('./',document.currentScript.src);
 const ref=document.referrer ? new URL(document.referrer) : null;
 const internal=ref?.origin===root.origin && ref.pathname.startsWith(root.pathname);
 const nav=performance.getEntriesByType('navigation')[0]?.type;
 try{
   if(new URLSearchParams(location.search).get('launch')==='map-v22' || !internal || nav==='reload' || !sessionStorage.getItem('nico-run')){
     for(const key of Object.keys(sessionStorage)){
       if(key.startsWith('nico-'))sessionStorage.removeItem(key);
     }
     sessionStorage.setItem('nico-run',crypto.randomUUID());
   }
   const current=sessionStorage.getItem('nico-run');
   addEventListener('pageshow',event=>{
     if(event.persisted && sessionStorage.getItem('nico-run')!==current)location.reload();
   });
 }catch{}
})();

function personalizeBirthdayLetter(letter){
  const memory=Array.from(letter?.querySelectorAll('p')||[]).find(p=>p.textContent.includes('that aquarium selfie'));
  if(!memory)return;
  memory.textContent=memory.textContent.replace('that aquarium selfie','our selfie at Mote').replace('now you’re about to WORK there??','now you WORK there with the manateeeees??').replace('what the coolest thing you saw was after your first day in January','what the manatees did today');
}
