// This optional date memory lives alongside the manatee sighting in the Dex.
(() => {
  const dialog = document.getElementById('festival');
  const dex = document.getElementById('festDex');
  const encore = document.getElementById('festEncore');
  const status = document.getElementById('festStatus');
  let seen = false;
  try { seen = sessionStorage.getItem('nico-country-fest') === 'seen'; } catch {}
  dex.hidden = !seen;
  function openFestival() {
    dialog.classList.remove('singing');
    encore.textContent = seen ? 'Hear the encore again' : 'Cheer for Jigglypuff';
    status.textContent = '';
    dialog.showModal();
  }
  document.getElementById('festPin').onclick = dex.onclick = openFestival;
  encore.onclick = () => {
    if (dialog.classList.contains('singing')) {
      dialog.close();
      return;
    }
    seen = true;
    try { sessionStorage.setItem('nico-country-fest', 'seen'); } catch {}
    dex.hidden = false;
    dialog.classList.add('singing');
    status.textContent = 'Jigglypuff sings one more chorus! Sighting saved to your Field Dex.';
    encore.textContent = 'Back from the fest';
  };
})();
