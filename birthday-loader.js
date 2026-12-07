// Serve the original keepsake from the same origin, with the current pack interaction.
(async () => {
  try {
    const response = await fetch('./birthday-template.txt');
    if (!response.ok) throw new Error('Pack unavailable');
    const template = (await response.text()).replaceAll('localStorage','sessionStorage').replace('startSoundtrack();if(recalled', 'if(recalled');
    const gate = await fetch('./cosmo-catch.js?v=23');
    if (!gate.ok) throw new Error('Encounter unavailable');
    const gateSource = await gate.text();
    const letterUpdate='('+personalizeBirthdayLetter.toString()+')(document.querySelector("#birthdayLetter"));';
    const page = template.replace('id="lock"','id="lock" inert').replace('<form id="gate"','<form onsubmit="return false" id="gate"').replace('</style>', '</style><link rel="stylesheet" href="./birthday-ui.css">').replace('</html>', () => '<script>' + letterUpdate + gateSource + '</script></html>');
    document.open();
    document.write(page);
    document.close();
    const sound=document.createElement('script');sound.src='./pika.js';document.head.append(sound);
    const music=document.createElement('script');music.src='./trainer-music.js?v=23';document.head.append(music);
    const pad=document.createElement('script');pad.src='./controller.js?v=23';document.head.append(pad);
  } catch {
    document.getElementById('loading').textContent = 'The birthday pack could not load. Reconnect and try again.';
  }
})();
