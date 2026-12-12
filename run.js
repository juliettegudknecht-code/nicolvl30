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
    'Hi angel :) I really did mean to just frame that picture for you. Then I thought about how cute Cosmo would look running around with a little birthday present and, well. Here we are lol.',
    'Look at your smile in this picture. That’s why I picked it. I loved going to Mote with you, and now you get to go to work there and come home with manatee stories. I hope you know how proud I am of you, Nico.',
    'Remember the cheese board before St. Pete Country Fest? We got a hotel together for our first little outing and here I am still thinking about those noodles hehe. I’d do that whole date with you again.',
    'I love our nights at the tiki hut, but I’m just as happy sitting with you and hearing how your day went. I’m really glad I get to be your girl. Also I do want another hibachi date. Please ask me where my purse is before we leave 😂',
    'Happy 30th, handsome. I love you. You pick our next date, angel. And come here because I owe you 30 kisses and I’d like to start now <3'
  ];
  const heading=letter.querySelector('h2'),signature=letter.querySelector('.signature'),ps=letter.querySelector('small');
  const notes=paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p});
  letter.replaceChildren(heading,...notes,signature,ps);
}
