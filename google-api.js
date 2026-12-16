// Loads Google's api.js (for Google's file picker) when StediMail needs it. Website only (Paul, 2026-12-16):
// the Chrome Web Store refuses an extension that loads code from the internet ("remotely hosted code",
// 0.1.47 and 0.1.48 rejected), so this file is kept out of the extension and app.js only uses it when present.
window.stediLoadGoogleApi = () => new Promise((resolve, reject) => {
  if (window.gapi) { resolve(); return; }
  const s = document.createElement('script');
  s.src = 'https://apis.google.com/js/api.js';
  s.onload = resolve;
  s.onerror = reject;
  document.head.append(s);
});
