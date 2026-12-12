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
   const installed=matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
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
    'Okay so I was going to frame that picture of us, and somehow you ended up with an entire Pokémon game lol. You only turn 30 once!!',
    'I keep going back to our selfie at Mote. You’ve got your arm around me and the cutest smile. We went there on a date and now you WORK there with the manateeeees?? I’m so proud of you, angel. Be prepared to give daily manatee updates lol.',
    'I still think about us eating noodles at St. Pete Country Fest. Our first little hotel stay together!! Can we do that again sometime? I’ll bring the cheese board hehe.',
    'Nico, you make me so happy. Even on a random Tuesday, hearing about your day is one of my favorite parts of mine. I love being your girl. I want more beach dates at the tiki hut and another hibachi date. Last time I left hibachi without my purse 😂',
    'Cosmo accepted a few treats while I coded this whole thing and somehow we’re sharing credit. Happy 30th, handsome!! You get first pick of our next date. And yes, I owe you all 30 kisses. Come get one <3'
  ];
  const heading=letter.querySelector('h2'),signature=letter.querySelector('.signature'),ps=letter.querySelector('small');
  const notes=paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p});
  letter.replaceChildren(heading,...notes,signature,ps);
}
