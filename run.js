// A visit starts on an external entry or reload. Internal game screens share that visit.
(() => {
 const root=new URL('./',document.currentScript.src);
 const ref=document.referrer ? new URL(document.referrer) : null;
 const internal=ref?.origin===root.origin && ref.pathname.startsWith(root.pathname);
 const nav=performance.getEntriesByType('navigation')[0]?.type;
 try{
   // Preserve cards from older runs before a fresh browser visit resets trail progress.
   if(sessionStorage.getItem('nico-card-open')==='yes' ||
      JSON.parse(localStorage.getItem('birthday-bay-app-save')||'{}')?.['nico-card-open']==='yes'){
     localStorage.setItem('birthday-bay-couple-card','yes');
   }
   const past=JSON.parse(localStorage.getItem('birthday-bay-app-save')||'{}')||{};
   for(const state of [sessionStorage,past]){
     for(const name of JSON.parse(state['nico-charms']||'[]')){
       if(['Naruto','Frieren'].includes(name))localStorage.setItem('birthday-bay-card-'+name,'yes');
     }
     if(state['nico-manatee']==='seen')localStorage.setItem('birthday-bay-card-Manatees','yes');
     if(state['nico-country-fest']==='seen')localStorage.setItem('birthday-bay-card-Jigglypuff','yes');
   }
   const installed=matchMedia('(display-mode: standalone)').matches || navigator.standalone===true || location.protocol==='capacitor:';
   const visit=new URL(location.href);
   const token=visit.searchParams.get('bayRefresh');
   const refreshed=!!token && sessionStorage.getItem('bay-refresh-token')===token;
   sessionStorage.removeItem('bay-refresh-token');
   if(token){
     visit.searchParams.delete('bayRefresh');
     history.replaceState(history.state,'',visit);
   }
   if(installed){
     const key='birthday-bay-app-save';
     if(!sessionStorage.getItem('nico-run')){
       const save=JSON.parse(localStorage.getItem(key)||'{}');
       for(const [name,value] of Object.entries(save)){
         if(name.startsWith('nico-') && typeof value==='string')sessionStorage.setItem(name,value);
       }
       if(!sessionStorage.getItem('nico-run'))sessionStorage.setItem('nico-run',crypto.randomUUID());
     }
     function checkpoint(){
       try{
         const state={};
         for(const name of Object.keys(sessionStorage)){
           if(name.startsWith('nico-'))state[name]=sessionStorage.getItem(name);
         }
         localStorage.setItem(key,JSON.stringify(state));
       }catch{}
     }
     document.addEventListener('visibilitychange',()=>{if(document.hidden)checkpoint()});
     window.addEventListener('pagehide',checkpoint);
     checkpoint();
     return;
   }
   if(!refreshed && (new URLSearchParams(location.search).get('launch')==='map-v25' || !internal || nav==='reload' || !sessionStorage.getItem('nico-run'))){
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
  if(!letter)return;
  const paragraphs=[
    'Hey Nico, I was going to frame our Mote selfie for your birthday. Somewhere along the way Cosmo got involved lol.',
    'I love your smile in this one. We went to Mote for a date and now you actually work there. I’m proud of you, angel.',
    'I still think about that cheese board at the hotel before Country Fest. Our first little trip together and we both got sick from the noodles lmao.',
    'Can we do hibachi again soon? Just ask me if I have my purse when we leave.',
    'Happy 30th. I love you. Dinner’s your pick.'
  ];
  const heading=letter.querySelector('h2'),signature=letter.querySelector('.signature'),ps=letter.querySelector('small');
  const notes=paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p});
  letter.replaceChildren(heading,...notes,signature,ps);
}
