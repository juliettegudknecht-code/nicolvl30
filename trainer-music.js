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
  let wanted = true, active = false, started = false, introAttempted = false;
  let resumeOnReturn = false, loopArmed = false, previousPosition = 0;

  function label() {
    button.textContent = !navigator.onLine ? '♫ Offline' : active ? '♫ Pause' : '♫ Theme';
    button.setAttribute('aria-label', active ? 'Pause Pokémon Theme' : 'Play Pokémon Theme');
    button.setAttribute('aria-pressed', String(active));
  }

  function resume() {
    if (ready && wanted && !active && !document.hidden && navigator.onLine) controller.resume();
  }

  function onPlayback({data}) {
    if (!data) return;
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
    if (active && isPaused && !document.hidden && document.activeElement?.closest('.themeAudio')) wanted = false;
    // A direct play from the embedded player also sets the preference.
    if (!isPaused && document.activeElement?.closest('.themeAudio')) wanted = true;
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

  // The opening buttons provide a real gesture on browsers that block autoplay.
  // Once the scene ends, a catch, a throw or a clue can never send a play command.
  const opening = document.getElementById('opening');
  opening?.addEventListener('click', event => {
    if (!event.isTrusted || !event.target.closest('button') || introAttempted || started || !wanted) return;
    if (!loading) load();
    if (ready) { introAttempted = true; resume() }
  });
  button.onclick = () => {
    if (active) {
      wanted = false;
      active = false;
      resumeOnReturn = false;
      loopArmed = false;
      controller.pause();
      label();
    } else {
      wanted = true;
      if (!loading) load();
      resume();
      label();
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      resumeOnReturn = wanted && active;
      if (resumeOnReturn) { active = false; controller.pause(); label() }
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      resume();
    }
  });
  window.addEventListener('online', () => { load(); label() });
  window.addEventListener('offline', label);
  dock.hidden = !navigator.onLine;
  label();
  load();
})();
