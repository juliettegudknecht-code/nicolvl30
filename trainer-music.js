// The map owns one player. Encounter screens only change what Nico sees.
(() => {
  const button = document.getElementById('trainerSound');
  if (!button) return;
  const dock = document.createElement('div');
  dock.className = 'themeAudio';
  dock.setAttribute('aria-label', 'Pokémon Theme soundtrack');
  const mount = document.createElement('div');
  dock.append(mount);
  document.querySelector('.trailDock').append(dock);

  let controller, ready = false, loading = false;
  let wanted = true, active = false, started = false;
  let resumeOnReturn = false, loopArmed = false, previousPosition = 0;

  try { wanted = localStorage.getItem('birthday-bay-music') !== 'off' } catch {}
  function remember(value) {
    wanted = value;
    try { localStorage.setItem('birthday-bay-music', value ? 'on' : 'off') } catch {}
  }

  function label() {
    button.textContent = !navigator.onLine ? '♫ Offline' : active ? '♫ Pause' : '♫ Play theme';
    button.setAttribute('aria-label', active ? 'Pause Pokémon Theme' : 'Play Pokémon Theme');
    button.setAttribute('aria-pressed', String(active));
  }

  let tune = null, interruptedTune = false;
  function playTune() {
    if (tune && wanted && navigator.onLine && !document.hidden) tune.play().catch(() => {});
  }
  function connectEncounter(audioId, buttonId, name) {
    const audio = document.getElementById(audioId);
    const control = document.getElementById(buttonId);
    if (!audio || !control) return;
    function sync() {
      control.disabled = !navigator.onLine && audio.paused;
      control.textContent = control.disabled ? '♫ Music offline' : audio.paused ? '♫ Play '+name : 'Ⅱ Pause '+name;
      control.setAttribute('aria-pressed', String(!audio.paused));
    }
    audio.onplay = audio.onpause = audio.onended = sync;
    window.addEventListener('online',sync);
    window.addEventListener('offline',sync);
    sync();
    control.onclick = () => {
      remember(audio.paused);
      if (wanted) playTune(); else audio.pause();
    };
    return enabled => {
      if (enabled && tune !== audio) {
        tune?.pause();
        tune = audio;
        if (ready) controller.pause();
        active = false;
        label();
        playTune();
      } else if (!enabled && tune === audio) {
        tune = null;
        interruptedTune = false;
        audio.pause();
        audio.currentTime = 0;
        resume();
      }
    };
  }
  window.setCosmoMusic = connectEncounter('cosmoTune','cosmoMusic','Cosmo’s tune');
  window.setFestivalMusic = connectEncounter('festTune','festMusic','Worst Way');

  window.setGiftMusic = connectEncounter('giftTune','giftMusic','Birthday');
  window.comicMusic = {
    Naruto: connectEncounter('narutoTune','narutoMusic','GO!!!'),
    Frieren: connectEncounter('frierenTune','frierenMusic','Yuusha')
  };

  function resume() {
    if (tune) return;
    if (ready && wanted && !active && !document.hidden && navigator.onLine) {
      if (started) controller.resume();
      else controller.play();
    }
  }

  function onPlayback({data}) {
    if (!data || tune) return;
    const {isPaused, isBuffering, position, duration} = data;
    // Buffering and duplicate end notifications are common during a Spotify preview.
    if (isBuffering) return;
    const finished = duration > 0 && (position >= duration ||
      (isPaused && position === 0 && previousPosition >= duration - 1200));
    previousPosition = position;
    if (finished) {
      if (loopArmed && wanted && !document.hidden) {
        loopArmed = false;
        controller.restart();
      }
      return;
    }
    if (!isPaused && position > 0 && position < duration - 1200) loopArmed = true;
    if (active && isPaused && !document.hidden && document.activeElement?.closest('.themeAudio')) remember(false);
    // A direct play from the embedded player also sets the preference.
    if (!isPaused && document.activeElement?.closest('.themeAudio') && !wanted) remember(true);
    active = wanted && !document.hidden && !isPaused;
    if (active) started = true;
    label();
  }

  function load() {
    if (loading || !navigator.onLine) return;
    loading = true;
    dock.hidden = false;
    window.onSpotifyIframeApiReady = api => {
      api.createController(mount, {
        uri: 'spotify:track:3mNH9BXFcNElEFbgKqmq1J', width: '100%', height: 80
      }, player => {
        controller = player;
        player.addListener('ready', () => {
          if (ready) return;
          ready = true;
          resume();
        });
        player.addListener('playback_started', () => {
          if (tune) { controller.pause(); return; }
          started = true;
          active = wanted && !document.hidden;
          label();
        });
        player.addListener('playback_update', onPlayback);
      });
    };
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://open.spotify.com/embed/iframe-api/v1';
    script.onerror = () => { loading = false; script.remove(); dock.hidden = true };
    document.head.append(script);
  }

  // A returning trainer may skip the opening scene entirely.
  document.addEventListener('click', event => {
    if (!event.isTrusted || started || !wanted || event.target.closest('#trainerSound,.themeAudio')) return;
    if (!loading) load();
    resume();
  }, true);
  button.onclick = () => {
    if (active) {
      remember(false);
      active = false;
      resumeOnReturn = false;
      loopArmed = false;
      controller.pause();
      label();
    } else {
      remember(true);
      if (!loading) load();
      resume();
      label();
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (tune) {
      if (document.hidden) { interruptedTune = !tune.paused; tune.pause(); }
      else if (interruptedTune) { interruptedTune = false; playTune(); }
      return;
    }
    if (document.hidden) {
      resumeOnReturn = wanted && active;
      if (resumeOnReturn) { active = false; controller.pause(); label() }
    } else if (resumeOnReturn || !started) {
      resumeOnReturn = false;
      resume();
    }
  });
  window.addEventListener('online', () => { if (ready) resume(); else load(); label() });
  window.addEventListener('offline', label);
  dock.hidden = !navigator.onLine;
  label();
  load();
})();
