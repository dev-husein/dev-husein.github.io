importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyBxqTvx8iLg6yVJ3cM0LwFCA1QRs8cADoo',
  authDomain: 'pharmacy-manager-87a22.firebaseapp.com',
  projectId: 'pharmacy-manager-87a22',
  storageBucket: 'pharmacy-manager-87a22.firebasestorage.app',
  messagingSenderId: '115754280098',
  appId: '1:115754280098:web:102cb25471dcae860ee3fb',
  measurementId: 'G-D0GTS9YNR5',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notification = payload.notification || {};
  const data = payload.data || {};
  const title = notification.title || data.title || 'تنبيهات';
  const options = {
    body: notification.body || data.body || '',
    icon: '/icons/Icon-192.png',
    badge: '/icons/Icon-192.png',
    data: {
      clickAction: data.click_action || data.link || '/',
    },
  };

  self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.clickAction || '/';

  event.waitUntil(
    clients.matchAll({type: 'window', includeUncontrolled: true}).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
      return undefined;
    }),
  );
});
