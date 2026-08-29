import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { EventItem } from '../types.js';
import { emitEventRegistered, emitNotification } from '../socket/index.js';

export function getAllEvents(req: AuthenticatedRequest, res: Response): void {
  try {
    const { category, search, status } = req.query;
    const events = store.getAllEvents({
      category: category as string,
      search: search as string,
      status: status as string
    });

    let registeredEventIds: string[] = [];
    if (req.user) {
      registeredEventIds = store.getUserRegisteredEventIds(req.user.id);
    }

    res.status(200).json({ events, registeredEventIds });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ message: 'Failed to retrieve events.' });
  }
}

export function getEventById(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const event = store.getEventById(id);
    if (!event) {
      res.status(404).json({ message: 'Event not found.' });
      return;
    }

    let isRegistered = false;
    if (req.user) {
      const userRegistered = store.getUserRegisteredEventIds(req.user.id);
      isRegistered = userRegistered.includes(id);
    }

    res.status(200).json({ event, isRegistered });
  } catch (error) {
    console.error('Error fetching event by ID:', error);
    res.status(500).json({ message: 'Failed to retrieve event.' });
  }
}

export function createEvent(req: AuthenticatedRequest, res: Response): void {
  try {
    const user = req.user!;
    const {
      title,
      description,
      category,
      date,
      time,
      location,
      capacity,
      image,
      tags
    } = req.body;

    if (!title || !description || !date || !time || !location) {
      res.status(400).json({ message: 'Please provide all required event details.' });
      return;
    }

    const newEvent: EventItem = {
      id: `evt_${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      category: category || 'Networking',
      date,
      time,
      location: location.trim(),
      organizerId: user.id,
      organizerName: user.name,
      capacity: Number(capacity) || 100,
      registeredCount: 0,
      image: image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=500&fit=crop',
      tags: Array.isArray(tags) ? tags : ['Alumni', 'Campus'],
      status: 'upcoming',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      registeredUserIds: []
    };

    const saved = store.createEvent(newEvent);
    res.status(201).json({ message: 'Event created successfully!', event: saved });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ message: 'Failed to create event.' });
  }
}

export function updateEvent(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getEventById(id);

    if (!existing) {
      res.status(404).json({ message: 'Event not found.' });
      return;
    }

    // Only organizer or admin can edit
    if (existing.organizerId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to modify this event.' });
      return;
    }

    const updated = store.updateEvent(id, req.body);
    res.status(200).json({ message: 'Event updated successfully!', event: updated });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ message: 'Failed to update event.' });
  }
}

export function deleteEvent(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;
    const existing = store.getEventById(id);

    if (!existing) {
      res.status(404).json({ message: 'Event not found.' });
      return;
    }

    if (existing.organizerId !== user.id && user.role !== 'admin') {
      res.status(403).json({ message: 'Not authorized to delete this event.' });
      return;
    }

    store.deleteEvent(id);
    res.status(200).json({ message: 'Event deleted successfully!' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ message: 'Failed to delete event.' });
  }
}

export function registerForEvent(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;

    const result = store.registerUserForEvent(id, user.id);
    if (!result.success) {
      res.status(400).json({ message: result.message });
      return;
    }

    // Real-time broadcast
    emitEventRegistered({
      eventId: id,
      registeredCount: result.event?.registeredCount || 0,
      userId: user.id
    });

    // Create notification for event organizer
    if (result.event && result.event.organizerId !== user.id) {
      const notif = store.createNotification({
        id: `notif_${Date.now()}`,
        userId: result.event.organizerId,
        senderId: user.id,
        senderName: user.name,
        senderAvatar: user.profile?.avatar,
        type: 'event_registered',
        title: 'New Event Registration',
        message: `${user.name} registered for "${result.event.title}".`,
        link: `/events`,
        isRead: false,
        createdAt: new Date().toISOString()
      });
      emitNotification(result.event.organizerId, notif);
    }

    res.status(200).json({
      message: result.message,
      event: result.event,
      isRegistered: true
    });
  } catch (error) {
    console.error('Error registering for event:', error);
    res.status(500).json({ message: 'Failed to register for event.' });
  }
}

export function cancelEventRegistration(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const user = req.user!;

    const result = store.unregisterUserFromEvent(id, user.id);
    if (!result.success) {
      res.status(400).json({ message: result.message });
      return;
    }

    emitEventRegistered({
      eventId: id,
      registeredCount: result.event?.registeredCount || 0,
      userId: user.id
    });

    res.status(200).json({
      message: result.message,
      event: result.event,
      isRegistered: false
    });
  } catch (error) {
    console.error('Error cancelling event registration:', error);
    res.status(500).json({ message: 'Failed to cancel registration.' });
  }
}

export function getEventParticipants(req: AuthenticatedRequest, res: Response): void {
  try {
    const { id } = req.params;
    const participants = store.getEventParticipants(id);
    res.status(200).json({ participants });
  } catch (error) {
    console.error('Error fetching event participants:', error);
    res.status(500).json({ message: 'Failed to retrieve participants.' });
  }
}
