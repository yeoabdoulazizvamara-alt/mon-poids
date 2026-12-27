self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('message', e => {
  if (e.data.type === 'RAPPEL') {
    self.registration.showNotification('Mon Poids', {
      body: "C'est l'heure de ta pesée !",
      icon: 'file_0000000064a491f4acad34de3e47cf5e.png',
      vibrate: [300, 100, 300, 100, 300],
      tag: 'rappel-pesee'
    });
  }
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./sauvegarde.html'));
});
