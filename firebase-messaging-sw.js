importScripts('https://cdn.jsdelivr.net/npm/firebase@9.23.0/firebase-app-compat.js');
importScripts('https://cdn.jsdelivr.net/npm/firebase@9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDZEyiRnug2-bqL4wgfVjAUPJsn7Pwi0RA",
  authDomain: "m-strux-push.firebaseapp.com",
  projectId: "m-strux-push",
  storageBucket: "m-strux-push.firebasestorage.app",
  messagingSenderId: "737823114216",
  appId: "1:737823114216:web:e3fcc451234dd8644bda5d"
});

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
