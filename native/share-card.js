// In the bundled iOS game, downloaded prints go to the native share sheet.
document.addEventListener('click', async event => {
  const link = event.target.closest?.('a[download]');
  if (!link) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const files = window.Capacitor.Plugins.Filesystem;
  const share = window.Capacitor.Plugins.Share;
  try {
    const response = await fetch(link.href);
    if (!response.ok) throw new Error('Image unavailable');
    const blob = await response.blob();
    const encoded = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    const file = await files.writeFile({
      path: link.download.replace(/[^a-zA-Z0-9._-]/g, '_'),
      directory: 'CACHE', data: encoded
    });
    await share.share({ files: [file.uri] });
  } catch (error) {
    if (!/cancel|dismiss/i.test(error.message || '')) alert('The card couldn’t be shared. Please try again.');
  }
}, true);
