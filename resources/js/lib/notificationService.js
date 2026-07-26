/**
 * PWA Web System Notification Helper
 * Provides native Android, iOS, & Desktop push notification triggers.
 */

export function getNotificationPermissionStatus() {
  if (!('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestNotificationPermission() {
  if (!('Notification' in window)) {
    return 'unsupported';
  }

  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (error) {
    console.error('Error requesting notification permission:', error);
    return Notification.permission;
  }
}

export function showSystemNotification(title, options = {}) {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return false;
  }

  const defaultOptions = {
    icon: '/build/manifest.webmanifest',
    badge: '/build/manifest.webmanifest',
    vibrate: [200, 100, 200],
    requireInteraction: false,
    tag: 'p3k-order-notification',
    ...options,
  };

  try {
    if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.showNotification(title, defaultOptions);
      });
    } else {
      new Notification(title, defaultOptions);
    }
    return true;
  } catch (err) {
    console.error('Failed to trigger notification:', err);
    return false;
  }
}
