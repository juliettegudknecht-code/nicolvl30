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

  function prompt() {
    status.textContent = 'Echo her moves: ' + phrase.join(' → ') + '. Beat ' + (beat+1) + ' of 3.';
    cue.textContent = symbols[phrase[beat]];
    stage.dataset.move = phrase[beat];
  }
  function openFestival() {
    stage.dataset.move = 'Two-step';
    dialog.classList.remove('singing');
    pads.hidden = true;
    encore.hidden = false;
    encore.textContent = seen ? 'Play another encore' : 'Join the line dance';
    status.textContent = '';
    cue.textContent = '♫';
    encounterPrint(document.getElementById('festivalCard'),'Jigglypuff');
    dialog.showModal();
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
    pads.firstElementChild.focus();
  };
  pads.onclick = event => {
    const pad = event.target.closest('button');
    if (!pad || pads.hidden) return;
    if (pad.textContent !== phrase[beat]) {
      status.textContent = 'Try '+phrase[beat]+' with Jigglypuff! '+phrase.join(' → ');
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
    encore.textContent = 'Back from the fest';
    encore.focus();
    encounterPrint(document.getElementById('festivalCard'),'Jigglypuff',true);
  };
})();
