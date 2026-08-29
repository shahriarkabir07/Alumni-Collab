import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';

export function getNotifications(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    const notifications = store.getNotificationsByUserId(user.id);
    const unreadCount = notifications.filter(n => !n.isRead).length;
    res.status(200).json({ notifications, unreadCount });
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ message: 'Failed to retrieve notifications.' });
  }
}

export function markAsRead(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const notification = store.markNotificationAsRead(id, user.id);
    if (!notification) {
      res.status(404).json({ message: 'Notification not found.' });
      return;
    }
    res.status(200).json({ message: 'Notification marked as read.', notification });
  } catch (error) {
    console.error('Error marking notification as read:', error);
    res.status(500).json({ message: 'Failed to mark notification.' });
  }
}

export function markAllAsRead(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    store.markAllNotificationsAsRead(user.id);
    res.status(200).json({ message: 'All notifications marked as read.' });
  } catch (error) {
    console.error('Error marking all notifications:', error);
    res.status(500).json({ message: 'Failed to update notifications.' });
  }
}

export function deleteNotification(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const deleted = store.deleteNotification(id, user.id);
    if (!deleted) {
      res.status(404).json({ message: 'Notification not found.' });
      return;
    }
    res.status(200).json({ message: 'Notification deleted.' });
  } catch (error) {
    console.error('Error deleting notification:', error);
    res.status(500).json({ message: 'Failed to delete notification.' });
  }
}
