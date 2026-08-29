import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { AnnouncementItem } from '../types.js';
import { emitNewAnnouncement } from '../socket/index.js';

export function getAllAnnouncements(req: AuthenticatedRequest, res: Response): void {
  try {
    const { category, search } = req.query;
    const announcements = store.getAllAnnouncements({
      category: category as string,
      search: search as string
    });
    res.status(200).json({ announcements });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({ message: 'Failed to retrieve announcements.' });
  }
}

export function getAnnouncementById(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const announcement = store.getAnnouncementById(id);
    if (!announcement) {
      res.status(404).json({ message: 'Announcement not found.' });
      return;
    }
    res.status(200).json({ announcement });
  } catch (error) {
    console.error('Error fetching announcement by ID:', error);
    res.status(500).json({ message: 'Failed to retrieve announcement.' });
  }
}

export function createAnnouncement(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    const { title, content, category, isPinned } = req.body;

    if (!title || !content) {
      res.status(400).json({ message: 'Title and content are required.' });
      return;
    }

    const newAnnouncement: AnnouncementItem = {
      id: `anc_${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      category: category || 'General',
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role === 'admin' ? 'Alumni Director / Admin' : 'Faculty Advisor',
      isPinned: Boolean(isPinned),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const saved = store.createAnnouncement(newAnnouncement);

    // Broadcast real-time announcement
    emitNewAnnouncement(saved);

    res.status(201).json({ message: 'Announcement published successfully!', announcement: saved });
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({ message: 'Failed to create announcement.' });
  }
}

export function updateAnnouncement(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getAnnouncementById(id);

    if (!existing) {
      res.status(404).json({ message: 'Announcement not found.' });
      return;
    }

    if (existing.authorId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to edit this announcement.' });
      return;
    }

    const updated = store.updateAnnouncement(id, req.body);
    res.status(200).json({ message: 'Announcement updated successfully!', announcement: updated });
  } catch (error) {
    console.error('Error updating announcement:', error);
    res.status(500).json({ message: 'Failed to update announcement.' });
  }
}

export function deleteAnnouncement(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getAnnouncementById(id);

    if (!existing) {
      res.status(404).json({ message: 'Announcement not found.' });
      return;
    }

    if (existing.authorId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to delete this announcement.' });
      return;
    }

    store.deleteAnnouncement(id);
    res.status(200).json({ message: 'Announcement deleted successfully!' });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({ message: 'Failed to delete announcement.' });
  }
}
