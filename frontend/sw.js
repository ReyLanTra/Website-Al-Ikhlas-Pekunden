self.addEventListener("push", event => {
  const data = event.data.json();

  self.registration.showNotification(data.title, {
    body: data.body,
    icon: "/logo.png",
    requireInteraction: true,
    data
  });
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then(clients => {
      if (clients.length) {
        clients[0].postMessage(event.notification.data);
      }
    })
  );
});