type NotificationType = 'success' | 'error' | 'info' | 'warning';

interface NotificationOptions {
  type: NotificationType;
  message: string;
  duration?: number;
}

class NotificationService {
  private notifications: NotificationOptions[] = [];
  private listeners: ((notifications: NotificationOptions[]) => void)[] = [];

  show(options: NotificationOptions) {
    const notification = {
      ...options,
      duration: options.duration || 3000,
    };

    this.notifications.push(notification);
    this.notifyListeners();

    setTimeout(() => {
      this.remove(notification);
    }, notification.duration);
  }

  success(message: string, duration?: number) {
    this.show({ type: 'success', message, duration });
  }

  error(message: string, duration?: number) {
    this.show({ type: 'error', message, duration });
  }

  info(message: string, duration?: number) {
    this.show({ type: 'info', message, duration });
  }

  warning(message: string, duration?: number) {
    this.show({ type: 'warning', message, duration });
  }

  private remove(notification: NotificationOptions) {
    this.notifications = this.notifications.filter((n) => n !== notification);
    this.notifyListeners();
  }

  subscribe(listener: (notifications: NotificationOptions[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => listener([...this.notifications]));
  }
}

export const notificationService = new NotificationService();

