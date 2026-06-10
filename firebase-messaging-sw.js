importScripts('https://cdn.jsdelivr.net/npm/firebase@9.23.0/firebase-app-compat.js');
importScripts('https://cdn.jsdelivr.net/npm/firebase@9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({ messagingSenderId: '737823114216' });
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification.title;
  const opts = {
    body: payload.notification.body,
    icon: payload.notification.icon,
    data: payload.notification
  };
  self.registration.showNotification(title, opts);
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = e.notification.data.click_action || '/';
  e.waitUntil(clients.openWindow(url));
});
