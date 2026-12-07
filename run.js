// A visit starts on an external entry or reload. Internal game screens share that visit.
(() => {
 const root=new URL('./',document.currentScript.src);
 const ref=document.referrer ? new URL(document.referrer) : null;
 const internal=ref?.origin===root.origin && ref.pathname.startsWith(root.pathname);
 const nav=performance.getEntriesByType('navigation')[0]?.type;
 try{
   if(new URLSearchParams(location.search).get('launch')==='map-v23' || !internal || nav==='reload' || !sessionStorage.getItem('nico-run')){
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
    'I keep going back to our selfie at Mote. You’ve got your arm around me and the cutest smile. We went there on a date and now you WORK there with the manateeeees?? I’m so proud of you, Nico. Please be ready to tell me what they did today because I want all the details.',
    'I’m really happy I get to be your girl for this one. I want more beach dates at the tiki hut, more random Tuesdays hearing about your day, and another hibachi date. Last time I left hibachi without my purse 😂',
    'Cosmo accepted a few treats while I coded this whole thing and somehow we’re sharing credit. Happy 30th, handsome!! You get first pick of our next date. And yes, I owe you all 30 kisses. Come get one <3'
  ];
  const heading=letter.querySelector('h2'),signature=letter.querySelector('.signature'),ps=letter.querySelector('small');
  const notes=paragraphs.map(text=>{const p=document.createElement('p');p.textContent=text;return p});
  letter.replaceChildren(heading,...notes,signature,ps);
}
