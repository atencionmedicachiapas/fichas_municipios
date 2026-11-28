// Service worker mínimo: solo habilita "Instalar app". No guarda nada en caché.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', () => {});
