// This optional date memory lives alongside the manatee sighting in the Dex.
(() => {
  const dialog = document.getElementById('festival');
  const dex = document.getElementById('festDex');
  const encore = document.getElementById('festEncore');
  const status = document.getElementById('festStatus');
  const viewer = document.getElementById('festPhotoView');
  for (const snapshot of dialog.querySelectorAll('.festSnapshot')) {
    snapshot.onclick = () => {
      const image = viewer.querySelector('img');
      image.src = snapshot.querySelector('img').src;
      image.alt = snapshot.dataset.alt;
      viewer.querySelector('figcaption').textContent = snapshot.querySelector('span').textContent;
      viewer.showModal();
    };
  }
  const pads = document.getElementById('festPads');
  const stage = dialog.querySelector('.festStage');
  const cue = stage.querySelector('span');
  const symbols = {'Two-step':'↔', 'Boot stomp':'🥾', Spin:'⟳'};
  let seen = false, phrase = [], beat = 0;
  try { seen = sessionStorage.getItem('nico-country-fest') === 'seen'; } catch {}
  dex.hidden = !seen;

  function prompt(retry=false) {
    const move=phrase[beat];
    status.textContent=(retry?'Try again. ':'')+'Move '+(beat+1)+' of 3 · Tap “'+move+'”.';
    cue.textContent=symbols[move]+' '+move;
    stage.dataset.move=move;
    for(const button of pads.children){
      const next=button.textContent===move;
      button.toggleAttribute('data-next',next);
      if(next)button.focus({preventScroll:true});
    }
  }
  function openFestival() {
    stage.dataset.move = 'Two-step';
    dialog.classList.remove('singing');
    pads.hidden = true;
    encore.hidden = false;
    encore.textContent = seen ? 'Dance again' : 'Start the dance';
    status.textContent = collected.has('Jigglypuff') ? 'Follow three moves to play the dance again.' : 'Match three moves to earn Jigglypuff’s card. Take your time.';
    cue.textContent = '♫';
    encounterPrint(document.getElementById('festivalCard'),'Jigglypuff');
    dialog.showModal();
    dialog.scrollTop=0;
    window.setFestivalMusic?.(true);
  }
  document.getElementById('festPin').onclick = dex.onclick = openFestival;
  dialog.addEventListener('close', () => { if (!dialog.open) window.setFestivalMusic?.(false); });
  encore.onclick = () => {
    if (dialog.classList.contains('singing')) { dialog.close(); return; }
    phrase = Object.keys(symbols);
    for(let i=phrase.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [phrase[i],phrase[j]]=[phrase[j],phrase[i]];
    }
    beat = 0;
    pads.hidden = false;
    encore.hidden = true;
    prompt();

  };
  pads.onclick = event => {
    const pad = event.target.closest('button');
    if (!pad || pads.hidden) return;
    if (pad.textContent !== phrase[beat]) {
      prompt(true);
      return;
    }
    beat++;
    if (beat < phrase.length) { prompt(); return; }
    seen = true;
    try { sessionStorage.setItem('nico-country-fest', 'seen'); } catch {}
    dex.hidden = false;
    pads.hidden = true;
    stage.dataset.move = 'Two-step';
    dialog.classList.add('singing');
    cue.textContent = '♫';
    status.textContent = 'Nice two-step, Nico! Jigglypuff’s card is in your Field Dex.';
    encore.hidden = false;
    encore.textContent = document.getElementById('log').open ? 'Back to Field Dex' : 'Back to the map';
    encore.focus();
    encounterPrint(document.getElementById('festivalCard'),'Jigglypuff',true,encore);
  };
})();
