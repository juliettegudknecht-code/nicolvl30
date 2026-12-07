// Serve the original keepsake from the same origin, with the current pack interaction.
(async () => {
  try {
    const response = await fetch('./birthday-template.txt');
    if (!response.ok) throw new Error('Pack unavailable');
    const template = (await response.text()).replaceAll('localStorage','sessionStorage');
    const gate = await fetch('./cosmo-catch.js');
    if (!gate.ok) throw new Error('Encounter unavailable');
    const gateSource = await gate.text();
    const page = template.replace('</html>', () => '<script>' + gateSource + '</script></html>');
    document.open();
    document.write(page);
    document.close();
    const sound=document.createElement('script');sound.src='./pika.js';document.head.append(sound);
  } catch {
    document.getElementById('loading').textContent = 'The birthday pack could not load. Reconnect and try again.';
  }
})();
