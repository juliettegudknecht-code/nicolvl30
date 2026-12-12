// This optional date memory lives alongside the manatee sighting in the Dex.
(() => {
  const dialog = document.getElementById('festival');
  const dex = document.getElementById('festDex');
  const encore = document.getElementById('festEncore');
  const status = document.getElementById('festStatus');
  const pads = document.getElementById('festPads');
  const stage = dialog.querySelector('.festStage');
  const cue = stage.querySelector('span');
  const symbols = {Clap:'👏', Stomp:'🥾', Twirl:'✦'};
  let seen = false, phrase = [], beat = 0;
  try { seen = sessionStorage.getItem('nico-country-fest') === 'seen'; } catch {}
  dex.hidden = !seen;

  function prompt() {
    status.textContent = 'Echo her moves: ' + phrase.join(' → ') + '. Beat ' + (beat+1) + ' of 3.';
    cue.textContent = symbols[phrase[beat]];
  }
  function openFestival() {
    dialog.classList.remove('singing');
    pads.hidden = true;
    encore.hidden = false;
    encore.textContent = seen ? 'Play another encore' : 'Join Jigglypuff onstage';
    status.textContent = '';
    cue.textContent = '♫';
    dialog.showModal();
    window.setFestivalMusic?.(true);
  }
  document.getElementById('festPin').onclick = dex.onclick = openFestival;
  dialog.addEventListener('close', () => { if (!dialog.open) window.setFestivalMusic?.(false); });
  encore.onclick = () => {
    if (dialog.classList.contains('singing')) { dialog.close(); return; }
    phrase = Array.from({length:3}, () => Object.keys(symbols)[Math.floor(Math.random()*3)]);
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
    dialog.classList.add('singing');
    cue.textContent = '♫';
    status.textContent = 'You nailed the encore, angel!! Jigglypuff takes a bow. Sighting saved to your Field Dex.';
    encore.hidden = false;
    encore.textContent = 'Back from the fest';
    encore.focus();
  };
})();
