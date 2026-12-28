// Installatie als webapp. De website en de spelengine blijven ongewijzigd.
if ('serviceWorker' in navigator && window.top === window.self) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/pwa-sw.js', {scope: '/'}).catch(() => {
      // De reguliere website blijft werken wanneer registratie niet mogelijk is.
    });
  });
}
