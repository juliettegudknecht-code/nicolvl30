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
    'Hey Nico, happy birthday. The plan was to frame our Mote picture. Then I got the idea to put Cosmo in a Pokémon game. You know how that went.',
    'Look at your smile in this picture. That’s why I picked it. I loved going to Mote with you, and now you get to go to work there and come home with manatee stories. I hope you know how proud I am of you, Nico.',
    'Remember the cheese board before St. Pete Country Fest? Our first little hotel stay together. I’d go back to the festival with you. We’re skipping the noodles this time though lol.',
    'I love our nights at the tiki hut, but I’m just as happy sitting with you and hearing how your day went. I’d like another hibachi date, too. Please ask me where my purse is before we leave 😂',
    'Happy 30th, Nico. I’m glad we get to spend it together. Love you, angel. You pick dinner this time.'
  ];
  const heading=letter.querySelector('h2'),signature=letter.querySelector('.signature'),ps=letter.querySelector('small');
  const notes=paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p});
  letter.replaceChildren(heading,...notes,signature,ps);
}
